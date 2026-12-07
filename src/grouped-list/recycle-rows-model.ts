/**
 * Types and small helpers shared by the `recycleRows` directive: the row
 * contract, the rebind guard quadruple, and the height-cache identity rule.
 */
import type { Item } from '../lib/types';
import { itemKey } from './derived-state';
import { isGroup, type GroupItem } from './utils';

export type Flat = Item | GroupItem<Item>;
export type RenderRowFn = (item: Flat, index: number) => unknown;

/** Row contract of `cosmoz-grouped-list-row` plus the F4 context channel. */
export interface PoolRow extends HTMLElement {
	item?: Flat;
	index?: number;
	renderFn?: RenderRowFn;
	renderCtx?: unknown;
}

/**
 * The rebind guard quadruple. `renderCtx` is the F4 channel: whatever a row's
 * rendering depends on beyond `(item, index)` must arrive here and as a
 * changing row property — pion's `===` guard silently skips the re-render
 * otherwise. Here it is the position's previous item (group-neighbor context).
 */
export interface SlotBinding {
	item: Flat;
	index: number;
	renderFn: RenderRowFn;
	renderCtx: Flat | null;
}

export interface RecycleRowsParams {
	items?: readonly Flat[];
	renderRow: RenderRowFn;
	/** Clipping ancestor that scrolls; defaults to the first one found. */
	scroller?: HTMLElement;
	/** Rows kept bound above and below the visible ones. */
	overscan?: number;
	estimatedRowHeight?: number;
	/**
	 * H5 transition strategy. `'ro'` (default): estimates refined by
	 * ResizeObserver measurements flushed in one rAF — a transient at a height
	 * change that lasts until those corrections land (pinned tolerantly in
	 * `test/heights-live.test.ts`). `'sync'`: additionally force-measures the
	 * bound rows in the post-commit microtask — 0 px transient at a height
	 * change, at the cost of one synchronous read pass over the bound rows.
	 */
	measure?: 'ro' | 'sync';
}

/**
 * Live measurement-pipeline counters, published on the host element as
 * `recycleRowsMetrics` — the observable behind the H3/H4 contracts (which
 * indexes ever measured, and which deliveries died in the measure↔rebind
 * race). The published view is frozen and its fields are read-only;
 * `measuredIndexes` is cloned per read, so a consumer watches the pipeline
 * without ever mutating it.
 */
export interface PoolMetrics {
	/** ResizeObserver entries collected at delivery (write-free callback). */
	readonly collected: number;
	/** Measurements validated and written into the height model. */
	readonly applied: number;
	/** H4: dropped — the binding changed between delivery and flush. */
	readonly staleMeasuresDropped: number;
	/** Indexes whose height-model entry received a measurement, ever. */
	readonly measuredIndexes: ReadonlySet<number>;
	/** Rebind commits (the guard quadruple moved) — one row render each. */
	readonly binds: number;
}

/**
 * Capacity floor: rows may render shorter than the estimate and the pool must
 * still cover a viewport, so visible-row counting divides by this, never by
 * `estimatedRowHeight`.
 */
export const MIN_ROW_HEIGHT = 20;

export const kindOf = (item: Flat): string =>
	isGroup(item) ? 'group' : 'item';

// HeightCache keys are PropertyKey; item refs fall back to a stable symbol.
const refKeys = new WeakMap<object, symbol>();

export const cacheKey = (item: Flat): PropertyKey => {
	const key = itemKey(item);
	if (typeof key === 'object' && key !== null) {
		let ref = refKeys.get(key);
		if (ref === undefined) {
			ref = Symbol();
			refKeys.set(key, ref);
		}
		return ref;
	}
	return key;
};

/** Mirrors the `visibilityChanged` shape `virtualize` emitted (non-bubbling). */
export class VisibilityChangedEvent extends Event {
	readonly first: number;
	readonly last: number;

	constructor(first: number, last: number) {
		super('visibilityChanged', { bubbles: false });
		this.first = first;
		this.last = last;
	}
}
