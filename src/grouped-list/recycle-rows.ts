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
	type PoolRow,
	type RecycleRowsParams,
	type RenderRowFn,
	type SlotBinding,
} from './recycle-rows-model';
import { Fenwick, HeightCache, reanchorDelta } from './row-metrics';

import './cosmoz-grouped-list-row';

export type { RecycleRowsParams } from './recycle-rows-model';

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
	private counted = new Map<PropertyKey, { kind: string; height: number }>();

	private scroller: HTMLElement | undefined;
	private windowScroll = false;
	private ready = false;
	private firstIndex = 0;
	private lastIndex = -1;
	private frameHandle = 0;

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
		this.overscan = params.overscan ?? 5;
		this.estimatedRowHeight = params.estimatedRowHeight ?? 48;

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
		this.sync(true);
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
	}

	private teardownListeners(): void {
		(this.scroller ?? window).removeEventListener('scroll', this.onScroll);
		window.removeEventListener('resize', this.onResize);
	}

	private readonly onScroll = (): void => {
		this.scheduleFrame();
	};

	private readonly onResize = (): void => {
		this.scheduleFrame();
	};

	/**
	 * One pass per frame: measure first (the previous rebinds have committed by
	 * now), then place. Scrolling itself only rebinds — rows live in content
	 * coordinates and scroll for free.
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
			const anchor = this.anchorAt();
			this.measureActive();
			this.refitEstimates();
			this.applyReanchor(anchor);
			this.resizePool();
			this.sync(true);
		});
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
	 * change. No anchor, no compensation: when the change re-prices the rows
	 * under an external scroll (first calibration), pixels stay the source of
	 * truth.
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
	 * Post-commit measurement of the bound rows (H1/H5): cache on `itemKey`,
	 * Fenwick per changed index. The full RO pipeline is PR 7.
	 */
	private measureActive(): void {
		for (let slot = 0; slot < this.rows.length; slot += 1) {
			const binding = this.bindings[slot];
			if (binding === undefined) {
				continue;
			}
			const height = this.rows[slot].offsetHeight;
			if (height <= 0 || height === this.heights[binding.index]) {
				continue;
			}
			this.cache.set(binding.item, height);
			this.countMeasurement(binding.item, height);
			this.heights[binding.index] = height;
			this.metrics.set(binding.index, height);
		}
	}

	private countMeasurement(item: Flat, height: number): void {
		const key = cacheKey(item),
			kind = kindOf(item),
			seen = this.counted.get(key),
			stat = this.averages.get(kind) ?? { sum: 0, count: 0 };
		if (seen === undefined) {
			stat.sum += height;
			stat.count += 1;
		} else {
			stat.sum += height - seen.height;
		}
		this.counted.set(key, { kind, height });
		this.averages.set(kind, stat);
	}

	/**
	 * A moved per-kind average re-prices every unmeasured row (H2 re-anchors).
	 */
	private refitEstimates(): void {
		for (let i = 0; i < this.items.length; i += 1) {
			if (this.cache.get(this.items[i]) !== this.heights[i]) {
				this.rebuildModel();
				return;
			}
		}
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
		}
		while (this.rows.length > target) {
			this.rows.pop()!.remove();
			this.bindings.pop();
			this.placed.pop();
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

	/** Actively bound rows; the rest of the pool keeps cached pairings. */
	private windowSize(): number {
		return Math.min(
			this.capacity() - 1,
			Math.ceil(this.viewportHeight() / this.estimatedRowHeight) +
				2 * this.overscan,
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
	 * Binds the sliding window by ring (`slot i -> pool[i % rows]`) and, on a
	 * `full` pass (data change), re-validates the parked pairings. A slot keeps
	 * its cached pairing across scrolls: a round trip within the cached span
	 * rebinds nothing (Q1e).
	 */
	private sync(full: boolean): void {
		const { items, rows, bindings } = this,
			count = items.length,
			pool = rows.length;
		if (pool === 0) {
			this.emitVisibility(0, -1);
			return;
		}
		const size = Math.min(this.windowSize(), count, pool),
			at = this.metrics.indexAt(this.scrollPos()),
			first = Math.min(
				Math.max(0, at - this.overscan),
				Math.max(0, count - size),
			),
			windowEnd = Math.min(first + size, count),
			spanEnd = Math.min(first + pool, count);

		for (let i = first; i < windowEnd; i += 1) {
			this.bindSlot(i % pool, items[i], i);
		}
		if (full) {
			const natural = new Map<number, number>();
			for (let i = windowEnd; i < spanEnd; i += 1) {
				natural.set(i % pool, i);
			}
			for (let slot = 0; slot < pool; slot += 1) {
				const binding = bindings[slot];
				if (
					binding !== undefined &&
					binding.index >= first &&
					binding.index < windowEnd
				) {
					continue;
				}
				if (binding !== undefined && this.isLive(binding, slot, pool)) {
					// Parked pairing survives; re-applied so renderFn/ctx churn
					// still reaches the row.
					this.bindSlot(slot, binding.item, binding.index);
					continue;
				}
				const at = natural.get(slot);
				this.bindSlot(slot, at === undefined ? undefined : items[at], at ?? -1);
			}
		}
		for (let slot = 0; slot < pool; slot += 1) {
			this.place(slot);
		}
		this.spacer!.style.height = `${this.metrics.total}px`;
		this.emitVisibility(first, windowEnd - 1);
	}

	/** A parked pairing survives while its item sits at its index, ring-consistent. */
	private isLive(binding: SlotBinding, slot: number, pool: number): boolean {
		return (
			binding.index >= 0 &&
			binding.index < this.items.length &&
			this.items[binding.index] === binding.item &&
			binding.index % pool === slot
		);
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
		// Batched property sets: exactly one row re-render (R1.o).
		row.item = item;
		row.index = index;
		row.renderFn = this.renderRow;
		row.renderCtx = renderCtx;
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
