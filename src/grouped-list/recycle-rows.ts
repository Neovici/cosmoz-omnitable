/**
 * `recycleRows` — a fixed DOM row pool with recycling (spec §2–§3), the
 * `virtualize` replacement. Row elements are allocated on demand up to pool
 * capacity and never created or destroyed while scrolling; a scroll only
 * rebinds `(item, index, renderFn, renderCtx)` tuples and leaves placement to
 * `transform: translate3d`. The pool is installed before the part's start
 * marker, so lit clears and inner template switches never touch it (R1.i).
 */
import { noChange } from 'lit-html';
import { AsyncDirective } from 'lit-html/async-directive.js';
import {
	directive,
	PartType,
	type ChildPart,
	type PartInfo,
} from 'lit-html/directive.js';
import {
	cacheKey,
	kindOf,
	MIN_ROW_HEIGHT,
	VisibilityChangedEvent,
	type Flat,
	type PoolMetrics,
	type PoolRow,
	type RecycleRowsParams,
	type RenderRowFn,
	type SlotBinding,
} from './recycle-rows-model';
import { Fenwick, HeightCache, reanchorDelta } from './row-metrics';

import './cosmoz-grouped-list-row';

export type { PoolMetrics, RecycleRowsParams } from './recycle-rows-model';

/**
 * A collected measurement, carrying the `(item, index)` link it was delivered
 * for — the flush only applies it while the slot still holds that link (H4).
 */
interface PendingMeasure {
	slot: number;
	item: Flat;
	index: number;
	height: number;
}

/** The mutable counters behind the frozen `PoolMetrics` view. */
interface MeasureTally {
	collected: number;
	applied: number;
	staleMeasuresDropped: number;
	measured: Set<number>;
	binds: number;
}

/**
 * The view handed to consumers: frozen, live counters, and a cloned
 * `measuredIndexes` per read — a consumer can watch the pipeline but never
 * corrupt it.
 */
const metricsView = (tally: MeasureTally): PoolMetrics =>
	Object.freeze({
		get collected(): number {
			return tally.collected;
		},
		get applied(): number {
			return tally.applied;
		},
		get staleMeasuresDropped(): number {
			return tally.staleMeasuresDropped;
		},
		get measuredIndexes(): ReadonlySet<number> {
			return new Set(tally.measured);
		},
		get binds(): number {
			return tally.binds;
		},
	});

/** Host carrying the published `PoolMetrics` (the test/debug surface). */
interface MetricsHost extends HTMLElement {
	recycleRowsMetrics?: PoolMetrics;
}

/**
 * A per-kind average must move this many px before unmeasured rows are
 * re-priced; sub-pixel drift is invisible and not worth an O(items) refit.
 */
const REFIT_MIN_DELTA = 0.5;

/**
 * Microtasks to drain before the H5 forced measurement: pion commits each
 * render through its own read→write→write chain (~3 hops per nested render).
 */
const SYNC_MEASURE_MICROTASKS = 6;

/**
 * The H2 anchor: the `HeightCache` identity of the row under the window
 * threshold plus its content-coordinate top. Identity, not index — a fold
 * above the window remaps index→position and an index anchor would chase
 * another row (measured: a 320px slide); not ref either, or an immutable
 * refresh would drop the anchor exactly when the model shifts under it.
 */
interface Anchor {
	key: PropertyKey;
	index: number;
	top: number;
}

/**
 * Flags the longest strictly increasing run of `seq` — the rows already in
 * place. Only the rest moves, so a ring slide (a rotation) costs one move.
 */
const longestRun = (seq: number[]): boolean[] => {
	const keep = seq.map(() => false),
		prev = seq.map(() => -1),
		stretch = seq.map(() => 1);
	let best = -1;
	for (let i = 0; i < seq.length; i += 1) {
		for (let j = 0; j < i; j += 1) {
			if (seq[j] < seq[i] && stretch[j] + 1 > stretch[i]) {
				stretch[i] = stretch[j] + 1;
				prev[i] = j;
			}
		}
		if (best < 0 || stretch[i] > stretch[best]) {
			best = i;
		}
	}
	for (let i = best; i >= 0; i = prev[i]) {
		keep[i] = true;
	}
	return keep;
};

class RecycleRowsDirective extends AsyncDirective {
	private items: readonly Flat[] = [];
	private renderRow!: RenderRowFn;
	private overscan = 5;
	private estimatedRowHeight = 48;

	private host: Node | undefined;
	private anchor: Node | null = null;
	private paramsScroller: HTMLElement | undefined;
	private spacer: HTMLElement | undefined;
	private rows: PoolRow[] = [];
	private bindings: (SlotBinding | undefined)[] = [];
	private placed: number[] = [];
	/** High-water pool budget (spec §2.2/§9) — only ever grows. */
	private budget = 0;

	private cache!: HeightCache<Flat>;
	private metrics!: Fenwick;
	private heights: number[] = [];
	/** Running measured average per item kind — the estimate at cache miss. */
	private averages = new Map<string, { sum: number; count: number }>();
	private counted = new Map<
		PropertyKey,
		{ kind: string; height: number; frame: number }
	>();
	/** The frame whose flush is under way — the calibration stamp's clock. */
	private frameSeq = 0;

	private scroller: HTMLElement | undefined;
	private windowScroll = false;
	private ready = false;
	private firstIndex = 0;
	private lastIndex = -1;
	private frameHandle = 0;
	/** The row holding `document.activeElement` (R2.c); -1 when none. */
	private pinnedSlot = -1;

	private measureMode: 'ro' | 'sync' = 'ro';
	private ro: ResizeObserver | undefined;
	private pendingMeasures: PendingMeasure[] = [];
	private syncMeasureQueued = false;
	/** Set when a per-kind average moves enough to re-price unmeasured rows. */
	private estimatesMoved = false;
	/** The mutable counters behind the frozen public view. */
	private readonly tally: MeasureTally = {
		collected: 0,
		applied: 0,
		staleMeasuresDropped: 0,
		measured: new Set<number>(),
		binds: 0,
	};
	private readonly poolMetrics: PoolMetrics = metricsView(this.tally);

	constructor(partInfo: PartInfo) {
		super(partInfo);
		if (partInfo.type !== PartType.CHILD) {
			throw new Error('recycleRows can only be used in child expressions');
		}
	}

	// Signature-only: lit derives the directive's call shape from `render`.
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	render(_params: RecycleRowsParams): unknown {
		return noChange;
	}

	/**
	 * The only content-commit path (F3): a new `items`/`renderRow` is applied
	 * synchronously here, in the directive's own update, never deferred to the
	 * scroll rAF. `noChange` forever keeps lit from owning — and clearing — the
	 * part's range.
	 */
	update(part: ChildPart, [params]: [RecycleRowsParams]): unknown {
		if (this.host === undefined) {
			this.paramsScroller = params.scroller;
			this.install(part);
		}
		this.renderRow = params.renderRow;
		this.measureMode = params.measure ?? 'ro';
		// R2.e: at least one row of runway on both sides — without the top one
		// Shift+Tab escapes at the first visible row (measured).
		this.overscan = Math.max(1, params.overscan ?? 5);
		const estimatedRowHeight = params.estimatedRowHeight ?? 48;
		if (estimatedRowHeight !== this.estimatedRowHeight) {
			// A new default re-prices every unmeasured row.
			this.estimatesMoved = true;
		}
		this.estimatedRowHeight = estimatedRowHeight;

		const items = params.items ?? [];
		if (items !== this.items) {
			// H2: the anchor identity keeps its viewport position across a
			// model rebuild. Captured before the swap, re-applied after the
			// last height-model change of this update.
			const anchor = this.anchorAt();
			this.items = items;
			this.cache.rebuild(items);
			this.pruneCounts(items);
			this.rebuildModel();
			this.applyReanchor(anchor);
		}
		if (!this.ensureReady()) {
			this.scheduleFrame();
			return noChange;
		}
		this.resizePool();
		this.sync();
		if (this.measureMode === 'sync') {
			this.queueSyncMeasure();
		}
		this.scheduleFrame();
		return noChange;
	}

	disconnected(): void {
		this.teardownListeners();
		if (this.frameHandle !== 0) {
			cancelAnimationFrame(this.frameHandle);
			this.frameHandle = 0;
		}
	}

	reconnected(): void {
		this.setupListeners();
		this.scheduleFrame();
	}

	private install(part: ChildPart): void {
		this.host = part.parentNode;
		// R1.i: before the start marker — the only place lit never clears.
		this.anchor = part.startNode;
		this.cache = new HeightCache<Flat>({
			keyOf: cacheKey,
			estimateOf: (item) => {
				const stat = this.averages.get(kindOf(item));
				return stat !== undefined && stat.count > 0
					? stat.sum / stat.count
					: this.estimatedRowHeight;
			},
		});
		this.metrics = new Fenwick([]);
		if (this.host instanceof HTMLElement) {
			const metricsHost: MetricsHost = this.host;
			metricsHost.recycleRowsMetrics = this.poolMetrics;
		}
	}

	private findScroller(): void {
		if (this.paramsScroller !== undefined) {
			this.scroller = this.paramsScroller;
			return;
		}
		let node: Node | null = this.host ?? null;
		while (node !== null) {
			if (node instanceof Element) {
				const style = getComputedStyle(node),
					// An unrendered subtree reports '' — never a clip (detached
					// template fragment during the first commit).
					overflow = style.overflow || style.overflowY;
				if (overflow !== '' && overflow !== 'visible') {
					this.windowScroll = !(node instanceof HTMLElement);
					this.scroller = node instanceof HTMLElement ? node : undefined;
					return;
				}
			}
			node = node instanceof ShadowRoot ? node.host : (node.parentNode ?? null);
		}
		this.windowScroll = true;
	}

	/**
	 * Scroller detection and pool sizing need laid-out geometry, unavailable
	 * while the first commit still runs on a detached fragment — deferred to
	 * the first connected pass.
	 */
	private ensureReady(): boolean {
		if (this.ready) {
			return true;
		}
		if (!(this.anchor?.isConnected ?? false)) {
			return false;
		}
		this.ready = true;
		this.findScroller();
		this.setupListeners();
		return true;
	}

	private setupListeners(): void {
		(this.scroller ?? window).addEventListener('scroll', this.onScroll, {
			passive: true,
		});
		window.addEventListener('resize', this.onResize);
		this.host?.addEventListener('focusout', this.onFocusOut);
		this.ro = new ResizeObserver(this.onResizeEntries);
		for (const row of this.rows) {
			this.ro.observe(row);
		}
	}

	private teardownListeners(): void {
		(this.scroller ?? window).removeEventListener('scroll', this.onScroll);
		window.removeEventListener('resize', this.onResize);
		this.host?.removeEventListener('focusout', this.onFocusOut);
		this.ro?.disconnect();
		this.ro = undefined;
		this.pendingMeasures = [];
	}

	private readonly onScroll = (): void => {
		this.scheduleFrame();
	};

	private readonly onResize = (): void => {
		this.scheduleFrame();
	};

	/**
	 * The frozen row unfreezes the moment focus leaves it — in this same
	 * update, never on a later data pass (F7). Focus moves dispatch several
	 * events before settling, so the check waits for the microtask where
	 * `:focus-within` is final (a row-internal move must not unfreeze).
	 */
	private readonly onFocusOut = (): void => {
		queueMicrotask(() => {
			if (
				this.rows.findIndex((row) => row.matches(':focus-within')) ===
				this.pinnedSlot
			) {
				return;
			}
			this.sync();
		});
	};

	/**
	 * One pass per frame: the collected measurements flush first (every write
	 * of the measurement pipeline lands here, A2), then place. Scrolling itself
	 * only rebinds — rows live in content coordinates and scroll for free.
	 */
	private scheduleFrame(): void {
		if (this.frameHandle !== 0) {
			return;
		}
		this.frameHandle = requestAnimationFrame(() => {
			this.frameHandle = 0;
			if (!this.ensureReady()) {
				return;
			}
			// Every flush is its own frame for the calibration stamp below.
			this.frameSeq += 1;
			this.flushMeasures();
			// Captured AFTER the flush: N6 self-compensation already held the
			// on-screen rows, and an anchor kept over its deltas moved the
			// scroll 2× (800 px for a 400 px change, −400 px of anchor drift).
			// What is left to hold here is the estimate re-pricing.
			const anchor = this.anchorAt();
			this.refitEstimates();
			// H2 first-calibration exemption, checked on the anchor CURRENT at
			// apply time: an N6 setScroll can carry the window threshold into
			// another row mid-flush, and holding an anchor that has never been
			// measured — or one measured in this very flush — moves the scroll
			// under provisional geometry where an external scroll must stay
			// pixel-true (review #1276's identity-change edge).
			if (anchor !== undefined && this.measuredEarlier(anchor.key)) {
				this.applyReanchor(anchor);
			}
			this.resizePool();
			this.sync();
		});
	}

	/**
	 * A key counts as calibrated only when its measurement predates the frame
	 * under way — a row measured in this very flush does not lift the
	 * exemption, and neither does one the threshold landed on mid-flush.
	 */
	private measuredEarlier(key: PropertyKey): boolean {
		const seen = this.counted.get(key);
		return seen !== undefined && seen.frame < this.frameSeq;
	}

	/**
	 * The anchor of the current model: the identity under the window
	 * threshold, `undefined` past the end (nothing there to hold).
	 */
	private anchorAt(): Anchor | undefined {
		const index = this.metrics.indexAt(this.scrollPos());
		if (index >= this.items.length) {
			return undefined;
		}
		const item = this.items[index];
		return {
			key: cacheKey(item),
			index,
			top: this.metrics.prefix(index),
		};
	}

	/**
	 * H2: hold the anchor row's viewport position across a height-model
	 * rebuild — the update path and the H5 sync pass. Measurement corrections
	 * self-compensate per N6 in the flush; estimate re-pricing never moves the
	 * scroll: when it re-prices the rows under an external scroll (first
	 * calibration), pixels stay the source of truth. No anchor, no
	 * compensation.
	 */
	private applyReanchor(anchor: Anchor | undefined): void {
		if (anchor === undefined || !this.isBound(anchor)) {
			return;
		}
		const index = this.indexOfAnchor(anchor);
		if (index < 0) {
			// The anchor left the model — nothing left to hold on to.
			return;
		}
		const delta = reanchorDelta(
			{ prefix: () => anchor.top },
			this.metrics,
			index,
		);
		if (delta !== 0) {
			this.setScroll(this.scrollPos() + delta);
		}
	}

	/**
	 * The anchor's index in the current model — resolved per model, never
	 * carried over: only a slot still holding the anchor's key is its slot.
	 */
	private indexOfAnchor(anchor: Anchor): number {
		if (
			anchor.index < this.items.length &&
			cacheKey(this.items[anchor.index]) === anchor.key
		) {
			return anchor.index;
		}
		return this.items.findIndex((item) => cacheKey(item) === anchor.key);
	}

	private isBound(anchor: Anchor): boolean {
		return this.bindings.some(
			(binding) =>
				binding !== undefined && cacheKey(binding.item) === anchor.key,
		);
	}

	/**
	 * A2/H4: collection only — a layout write inside the RO callback is the
	 * "ResizeObserver loop…" generator (25–26 errors measured vs 0 here), so
	 * each entry is recorded with the `(item, index)` link it was delivered
	 * for and nothing is written until the rAF flush.
	 */
	private readonly onResizeEntries = (entries: ResizeObserverEntry[]): void => {
		for (const entry of entries) {
			const slot = this.rows.findIndex((row) => row === entry.target);
			if (slot < 0) {
				continue;
			}
			const binding = this.bindings[slot];
			if (binding === undefined) {
				continue;
			}
			const size = entry.borderBoxSize,
				height = size.length > 0 ? size[0].blockSize : entry.contentRect.height;
			if (height <= 0) {
				continue;
			}
			this.pendingMeasures.push({
				slot,
				item: binding.item,
				index: binding.index,
				height,
			});
			this.tally.collected += 1;
		}
		this.scheduleFrame();
	};

	/**
	 * H4: a measurement lands only while the slot still holds the link it was
	 * delivered for — the measure↔rebind race would otherwise attribute one
	 * row's height to another index. Drops are counted, never silent. Each
	 * landed change self-compensates per N6 (Q3f `edge`): the content below
	 * `changeStart` moves by `delta`, so when that region reaches under the
	 * window threshold the rows on screen jump unless `scrollTop` follows.
	 */
	private flushMeasures(): void {
		if (this.pendingMeasures.length === 0) {
			return;
		}
		const pending = this.pendingMeasures;
		this.pendingMeasures = [];
		for (const measure of pending) {
			const current = this.bindings[measure.slot];
			if (
				current === undefined ||
				current.item !== measure.item ||
				current.index !== measure.index ||
				measure.index >= this.items.length
			) {
				this.tally.staleMeasuresDropped += 1;
				continue;
			}
			const old = this.heights[measure.index],
				delta = measure.height - old,
				changeStart =
					this.metrics.prefix(measure.index) + Math.min(old, measure.height);
			this.applyMeasure(measure.item, measure.index, measure.height);
			if (delta !== 0 && changeStart < this.scrollPos()) {
				this.setScroll(this.scrollPos() + delta);
			}
		}
	}

	private applyMeasure(item: Flat, index: number, height: number): void {
		this.cache.set(item, height);
		this.countMeasurement(item, height);
		this.heights[index] = height;
		this.metrics.set(index, height);
		this.tally.applied += 1;
		this.tally.measured.add(index);
	}

	/**
	 * H5 `measure="sync"`: the forced pass runs in the microtask drain right
	 * after the commit — past pion's read→write→write chain, where the rows
	 * have rendered their new bindings but nothing has painted (0 px transient
	 * at a height change).
	 */
	private queueSyncMeasure(): void {
		if (this.syncMeasureQueued) {
			return;
		}
		this.syncMeasureQueued = true;
		let hops = SYNC_MEASURE_MICROTASKS;
		const drain = (): void => {
			if (hops > 0) {
				hops -= 1;
				queueMicrotask(drain);
				return;
			}
			this.syncMeasureQueued = false;
			if (!this.ready || this.measureMode !== 'sync') {
				return;
			}
			const anchor = this.anchorAt();
			this.measureActive();
			this.refitEstimates();
			// H2: re-applied after the LAST model change — compensating only
			// before the forced measure still leaves the anchor adrift (52 px).
			this.applyReanchor(anchor);
			this.sync();
		};
		queueMicrotask(drain);
	}

	/** Forced synchronous measurement of the bound rows (reads batched first). */
	private measureActive(): void {
		const measures: {
			item: Flat;
			index: number;
			height: number;
		}[] = [];
		for (let slot = 0; slot < this.rows.length; slot += 1) {
			const binding = this.bindings[slot];
			if (binding === undefined) {
				continue;
			}
			const height = this.rows[slot].offsetHeight;
			if (height <= 0) {
				continue;
			}
			measures.push({ item: binding.item, index: binding.index, height });
		}
		for (const measure of measures) {
			this.applyMeasure(measure.item, measure.index, measure.height);
		}
	}

	private countMeasurement(item: Flat, height: number): void {
		const key = cacheKey(item),
			kind = kindOf(item),
			seen = this.counted.get(key),
			stat = this.averages.get(kind) ?? { sum: 0, count: 0 },
			before = stat.count > 0 ? stat.sum / stat.count : this.estimatedRowHeight;
		if (seen === undefined) {
			stat.sum += height;
			stat.count += 1;
		} else {
			stat.sum += height - seen.height;
		}
		this.counted.set(key, { kind, height, frame: this.frameSeq });
		this.averages.set(kind, stat);
		if (Math.abs(stat.sum / stat.count - before) >= REFIT_MIN_DELTA) {
			this.estimatesMoved = true;
		}
	}

	/**
	 * A moved per-kind average re-prices every unmeasured row (H2 re-anchors).
	 * Amortized off the per-frame path: the frame only checks a flag, the
	 * O(items) rebuild runs when an average actually moved (review #1273
	 * problem 6).
	 */
	private refitEstimates(): void {
		if (!this.estimatesMoved) {
			return;
		}
		this.estimatesMoved = false;
		this.rebuildModel();
	}

	private pruneCounts(items: readonly Flat[]): void {
		const live = new Set<PropertyKey>();
		for (const item of items) {
			live.add(cacheKey(item));
		}
		for (const [key, seen] of this.counted) {
			if (live.has(key)) {
				continue;
			}
			const stat = this.averages.get(seen.kind);
			if (stat !== undefined) {
				stat.sum -= seen.height;
				stat.count -= 1;
			}
			this.counted.delete(key);
		}
	}

	private rebuildModel(): void {
		this.heights = this.items.map((item) => this.cache.get(item));
		this.metrics = new Fenwick(this.heights);
	}

	/**
	 * Pool size = visible rows (worst-case `MIN_ROW_HEIGHT`) + 2×overscan + one
	 * reserve; never grown or shrunk while scrolling. The budget is a
	 * high-water mark (spec §2.2/§9) — a viewport shrink-back keeps the rows
	 * and their cached pairings — while the fill stays `min(budget, items)`:
	 * row count still tracks a shrinking dataset.
	 */
	private resizePool(): void {
		this.budget = Math.max(this.budget, this.capacity());
		const target = Math.min(this.budget, this.items.length),
			into = this.insertTarget();
		if (target > 0 && this.spacer === undefined) {
			const spacer = document.createElement('div');
			spacer.className = 'row-pool-spacer';
			spacer.style.cssText = 'flex:none';
			into.insertBefore(spacer, this.anchor);
			this.spacer = spacer;
		}
		while (this.rows.length < target) {
			const row = document.createElement('cosmoz-grouped-list-row');
			row.style.cssText =
				'position:absolute;top:0;left:0;right:0;will-change:transform';
			into.insertBefore(row, this.anchor);
			this.rows.push(row);
			this.bindings.push(undefined);
			this.placed.push(Number.NaN);
			this.ro?.observe(row);
		}
		while (this.rows.length > target) {
			this.dropRow();
		}
	}

	/**
	 * Drops the last expendable slot; the focus-pinned row is never dropped —
	 * removing it would blur the user's edit onto `body` (R2.c).
	 */
	private dropRow(): void {
		const last = this.rows.length - 1;
		let slot = last;
		if (slot === this.pinnedSlot) {
			slot = this.rows.findIndex((_row, index) => index !== this.pinnedSlot);
		}
		if (slot < 0) {
			return;
		}
		this.ro?.unobserve(this.rows[slot]);
		this.rows[slot].remove();
		this.rows.splice(slot, 1);
		this.bindings.splice(slot, 1);
		this.placed.splice(slot, 1);
		if (this.pinnedSlot > slot) {
			this.pinnedSlot -= 1;
		}
	}

	/**
	 * The marker's actual parent: during the first commit the marker still
	 * lives in the detached template fragment while `part.parentNode` names the
	 * render container, and an insertion against a foreign parent throws.
	 */
	private insertTarget(): Node {
		return this.anchor?.parentNode ?? this.host!;
	}

	private capacity(): number {
		return (
			Math.ceil(this.viewportHeight() / MIN_ROW_HEIGHT) + 2 * this.overscan + 1
		);
	}

	private viewportHeight(): number {
		return this.windowScroll
			? window.innerHeight
			: (this.scroller?.clientHeight ?? window.innerHeight);
	}

	private scrollPos(): number {
		return this.windowScroll
			? window.scrollY
			: (this.scroller?.scrollTop ?? window.scrollY);
	}

	private setScroll(value: number): void {
		if (this.windowScroll) {
			window.scrollTo(window.scrollX, value);
			return;
		}
		this.scroller!.scrollTop = value;
	}

	/**
	 * Binds the sliding window and re-validates the parked pairings. The
	 * window is geometric (R2.e): the visible rows plus `overscan` rows above
	 * and below — never an estimate-times-viewport count, which would park rows
	 * the user can see as soon as `estimatedRowHeight` drifts. Slot assignment
	 * stays ring (`slot i -> pool[i % rows]`), so a slot keeps its cached
	 * pairing across scrolls (Q1e); the only deviations live around the
	 * focus-pinned row (R2.c).
	 */
	private sync(): void {
		const { items, rows, bindings } = this,
			count = items.length,
			pool = rows.length;
		if (pool === 0) {
			this.emitVisibility(0, -1);
			return;
		}
		this.refreshPin();
		const pinned = this.pinnedSlot,
			visibleFirst = Math.min(
				this.metrics.indexAt(this.scrollPos()),
				Math.max(0, count - 1),
			),
			visibleLast = Math.min(
				this.metrics.indexAt(this.scrollPos() + this.viewportHeight() - 1),
				count - 1,
			),
			size = Math.min(
				Math.max(0, visibleLast - visibleFirst + 1) + 2 * this.overscan,
				count,
				pool,
			),
			first = Math.min(
				Math.max(0, visibleFirst - this.overscan),
				Math.max(0, count - size),
			),
			windowEnd = Math.min(first + size, count),
			spanEnd = Math.min(first + pool, count),
			ghost = this.ghostIndex(first, windowEnd),
			claimed = new Set<number>(),
			ring = new Set<number>();

		for (let i = first; i < windowEnd; i += 1) {
			if (i !== ghost) {
				ring.add(i % pool);
			}
		}
		for (let i = first; i < windowEnd; i += 1) {
			if (i === ghost) {
				// F7: the frozen row stands in for its index — one stale row,
				// never a second row stacked on the same offset.
				continue;
			}
			let slot = i % pool;
			if (slot === pinned || claimed.has(slot)) {
				slot = this.escapeSlot(ring, claimed);
				if (slot < 0) {
					continue;
				}
			}
			claimed.add(slot);
			this.bindSlot(slot, items[i], i);
		}
		if (pinned >= 0) {
			claimed.add(pinned);
		}
		const natural = new Map<number, number>();
		for (let i = windowEnd; i < spanEnd; i += 1) {
			natural.set(i % pool, i);
		}
		for (let slot = 0; slot < pool; slot += 1) {
			if (claimed.has(slot)) {
				continue;
			}
			const binding = bindings[slot];
			if (binding !== undefined && this.isLive(binding)) {
				// Parked pairing survives; re-applied so renderFn/ctx churn
				// still reaches the row.
				this.bindSlot(slot, binding.item, binding.index);
				continue;
			}
			const at = natural.get(slot);
			this.bindSlot(slot, at === undefined ? undefined : items[at], at ?? -1);
		}
		for (let slot = 0; slot < pool; slot += 1) {
			this.applyPark(slot, first, windowEnd);
			this.place(slot);
		}
		this.orderRows(first, windowEnd);
		this.spacer!.style.height = `${this.metrics.total}px`;
		this.emitVisibility(first, windowEnd - 1);
	}

	/** A parked pairing survives while its item sits at its index, ring-consistent. */
	private isLive(binding: SlotBinding): boolean {
		return (
			binding.index >= 0 &&
			binding.index < this.items.length &&
			this.items[binding.index] === binding.item &&
			binding.index % this.rows.length === this.bindings.indexOf(binding)
		);
	}

	/**
	 * The slot for a window item whose ring slot is taken by the pinned row.
	 * Only slots outside the window's ring set qualify, so ring pairings keep
	 * their homes and the borrowing stays a one-slot excursion (R2.c's "+1").
	 */
	private escapeSlot(
		ring: ReadonlySet<number>,
		claimed: ReadonlySet<number>,
	): number {
		const pool = this.rows.length;
		for (let slot = 0; slot < pool; slot += 1) {
			if (
				slot !== this.pinnedSlot &&
				!claimed.has(slot) &&
				!ring.has(slot) &&
				this.bindings[slot] === undefined
			) {
				return slot;
			}
		}
		for (let slot = 0; slot < pool; slot += 1) {
			if (slot !== this.pinnedSlot && !claimed.has(slot) && !ring.has(slot)) {
				return slot;
			}
		}
		return -1;
	}

	/**
	 * R2.c/F7: the row under focus is never recycled, parked or moved with
	 * `insertBefore`. When its binding stops being current (dead item, or a new
	 * ref for the same key) it freezes on the old item and wears
	 * `data-stale-item` — the one conscious stale row, only while focused.
	 */
	private refreshPin(): void {
		const pinned = this.rows.findIndex((row) => row.matches(':focus-within'));
		if (pinned === this.pinnedSlot) {
			this.markStale(pinned);
			return;
		}
		const released = this.pinnedSlot;
		this.pinnedSlot = pinned;
		if (released >= 0) {
			this.releaseRow(released);
		}
		this.markStale(pinned);
	}

	/** F7 at `focusout`: rebind to the matching item or park (P3). */
	private releaseRow(slot: number): void {
		const frozen = this.bindings[slot];
		this.setStale(this.rows[slot], false);
		if (frozen === undefined) {
			return;
		}
		const key = cacheKey(frozen.item),
			index = this.items.findIndex((item) => cacheKey(item) === key);
		this.bindSlot(slot, index < 0 ? undefined : this.items[index], index);
	}

	private markStale(slot: number): void {
		if (slot < 0) {
			return;
		}
		const binding = this.bindings[slot];
		this.setStale(
			this.rows[slot],
			binding !== undefined && !this.isCurrent(binding),
		);
	}

	private setStale(row: PoolRow, stale: boolean): void {
		if (row.hasAttribute('data-stale-item') !== stale) {
			row.toggleAttribute('data-stale-item', stale);
		}
	}

	private isCurrent(binding: SlotBinding): boolean {
		return this.items[binding.index] === binding.item;
	}

	/**
	 * The pinned row stands in for its own index — current or frozen — so the
	 * window never stacks a second row on the same offset.
	 */
	private ghostIndex(first: number, windowEnd: number): number {
		const pinned = this.pinnedSlot;
		if (pinned < 0) {
			return -1;
		}
		const binding = this.bindings[pinned];
		if (binding === undefined) {
			return -1;
		}
		return binding.index >= first && binding.index < windowEnd
			? binding.index
			: -1;
	}

	/**
	 * R2.d/P2: parked rows are `inert` AND `visibility: hidden` — `inert` alone
	 * still paints stale transforms into the viewport after a swap +
	 * re-anchor (1 stale row measured), and `aria-hidden` alone excludes
	 * nothing (7/7 focusables still tabbable — do not use it by itself).
	 */
	private isParked(slot: number, first: number, windowEnd: number): boolean {
		if (slot === this.pinnedSlot) {
			return false;
		}
		const binding = this.bindings[slot];
		if (binding === undefined) {
			return true;
		}
		if (binding.index < first || binding.index >= windowEnd) {
			return true;
		}
		// P2/R2.g: a transform outside the scroll extent is parked too.
		const y = this.metrics.prefix(binding.index);
		return y < 0 || y >= this.metrics.total;
	}

	private applyPark(slot: number, first: number, windowEnd: number): void {
		const parked = this.isParked(slot, first, windowEnd),
			row = this.rows[slot];
		// Attributes only: a property set on a pion row schedules a re-render,
		// and parking must never re-render (R1.o).
		if (row.hasAttribute('inert') !== parked) {
			row.toggleAttribute('inert', parked);
		}
		const visibility = parked ? 'hidden' : '';
		if (row.style.visibility !== visibility) {
			row.style.visibility = visibility;
		}
		// `aria-hidden` rides on EVERY parked row — defense-in-depth for older
		// ATs on top of `inert` + `visibility` (Q2f), never by itself. Not
		// optional here; the spec prose saying "optional" is the stale side.
		if (row.hasAttribute('aria-hidden') !== parked) {
			row.toggleAttribute('aria-hidden', parked);
		}
	}

	/**
	 * R2.a: pool children in visual order — active rows by index, parked rows
	 * at the tail. Tab follows DOM order, so this is what makes Tab follow the
	 * eye. Only rows outside the longest ordered run move (a ring slide is a
	 * rotation = one move, not one per row): `moveBefore` keeps focus and
	 * re-renders nothing (R1.g, `connectedMoveCallback`), while the
	 * `insertBefore` fallback only ever touches an unfocused row and shares the
	 * rebind tick, so its forced re-render coalesces (R1.f/R2.b).
	 */
	private rowOrder(first: number, windowEnd: number): PoolRow[] {
		const active: number[] = [],
			tail: number[] = [];
		for (let slot = 0; slot < this.rows.length; slot += 1) {
			(this.isParked(slot, first, windowEnd) ? tail : active).push(slot);
		}
		active.sort((a, b) => this.bindings[a]!.index - this.bindings[b]!.index);
		return [...active, ...tail].map((slot) => this.rows[slot]);
	}

	private orderRows(first: number, windowEnd: number): void {
		const order = this.rowOrder(first, windowEnd),
			parent = this.rows[0].parentNode;
		if (parent === null) {
			return;
		}
		const seen = new Map<PoolRow, number>();
		let position = 0;
		for (const child of Array.from(parent.childNodes)) {
			const row = this.rows.find((candidate) => candidate === child);
			if (row !== undefined) {
				seen.set(row, position);
				position += 1;
			}
		}
		const keep = longestRun(order.map((row) => seen.get(row) ?? -1));
		let ref: Node = this.anchor!;
		for (let i = order.length - 1; i >= 0; i -= 1) {
			const row = order[i];
			if (keep[i]) {
				ref = row;
				continue;
			}
			this.moveRowBefore(row, ref, parent);
			ref = row;
		}
	}

	private moveRowBefore(row: PoolRow, ref: Node, parent: ParentNode): void {
		if (ref === row || row.parentNode !== parent || ref.parentNode !== parent) {
			return;
		}
		if (typeof parent.moveBefore === 'function') {
			parent.moveBefore(row, ref);
			return;
		}
		if (row.matches(':focus-within')) {
			// R2.b: `insertBefore` on a focused row emits blur + focusout and
			// drops the edit on `body` (measured). Leave the row in place.
			return;
		}
		parent.insertBefore(row, ref);
	}

	/** One row per item ref, always — the pinned row excepted (R2.c). */
	private releaseItem(item: Flat, slot: number): void {
		for (let other = 0; other < this.bindings.length; other += 1) {
			if (
				other !== slot &&
				other !== this.pinnedSlot &&
				this.bindings[other]?.item === item
			) {
				this.bindSlot(other, undefined, -1);
			}
		}
	}

	private bindSlot(slot: number, item: Flat | undefined, index: number): void {
		const row = this.rows[slot],
			current = this.bindings[slot],
			renderCtx = index > 0 ? this.items[index - 1] : null;
		if (item === undefined) {
			if (current === undefined) {
				return;
			}
			this.bindings[slot] = undefined;
			row.item = undefined;
			row.index = undefined;
			return;
		}
		this.releaseItem(item, slot);
		if (
			current !== undefined &&
			current.item === item &&
			current.index === index &&
			current.renderFn === this.renderRow &&
			current.renderCtx === renderCtx
		) {
			return;
		}
		this.bindings[slot] = { item, index, renderFn: this.renderRow, renderCtx };
		this.tally.binds += 1;
		// Batched property sets: exactly one row re-render (R1.o).
		row.item = item;
		row.index = index;
		row.renderFn = this.renderRow;
		row.renderCtx = renderCtx;
		// H3: re-arm the measurement. ResizeObserver reports size CHANGES
		// only, so a recycled row whose size is unchanged would never measure
		// its new index (3/15 indexes ever measured without this, 32 px
		// permanent overlap). The re-armed initial observation always delivers.
		this.ro?.unobserve(row);
		this.ro?.observe(row);
	}

	private place(slot: number): void {
		const binding = this.bindings[slot];
		if (binding === undefined) {
			return;
		}
		const y = this.metrics.prefix(binding.index);
		if (y === this.placed[slot]) {
			return;
		}
		this.placed[slot] = y;
		this.rows[slot].style.transform = `translate3d(0, ${y}px, 0)`;
	}

	private emitVisibility(first: number, last: number): void {
		if (first === this.firstIndex && last === this.lastIndex) {
			return;
		}
		this.firstIndex = first;
		this.lastIndex = last;
		this.host!.dispatchEvent(new VisibilityChangedEvent(first, last));
	}
}

export const recycleRows = directive(RecycleRowsDirective);
