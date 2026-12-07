/**
 * Row metrics for the recycled row pool: variable-height indexing and a
 * measured-height cache. Pure logic — no DOM.
 */

/** Minimal prefix-sum view; a `Fenwick` qualifies. */
export interface PrefixSource {
	prefix: (index: number) => number;
}

export interface HeightCacheOptions<Item> {
	/**
	 * Logical identity of an item. Keying measurements on this survives
	 * immutable refreshes (new object refs, same ids); keying on object ref
	 * loses every measurement at refresh and keying on position attributes
	 * measurements to whatever item lands there next (spec H1).
	 */
	keyOf: (item: Item) => PropertyKey;
	/** Height assumed for items without a measurement, per item type. */
	estimateOf: (item: Item) => number;
}

/* eslint-disable no-bitwise -- Fenwick tree arithmetic is bitwise by nature */
/**
 * Fenwick (binary indexed) tree over row heights.
 *
 * `prefix(i)` sums the first `i` heights — the top edge of row `i`; row `i`
 * spans the half-open pixels `[prefix(i), prefix(i + 1))`. Heights must be
 * non-negative for `indexAt` to resolve.
 *
 * Row indexes are integers; a fractional index is floored (`Math.floor`)
 * before use, so `prefix(2.5) === prefix(2)` and `set(2.5, h)` writes row 2.
 */
export class Fenwick {
	private readonly heights: number[];
	private readonly tree: number[];
	private readonly count: number;

	/**
	 * Builds in O(n) from `heights`. The tree is assembled from leaf sums,
	 * never by adding into an already populated array — that doubles the
	 * stored heights and corrupts every later `set()`.
	 */
	constructor(heights: ArrayLike<number>) {
		this.count = heights.length;
		this.heights = Array.from(heights);
		this.tree = new Array<number>(this.count + 1).fill(0);
		for (let i = 1; i <= this.count; i += 1) {
			this.tree[i] = this.heights[i - 1];
		}
		for (let i = 1; i <= this.count; i += 1) {
			const next = i + (i & -i);
			if (next <= this.count) {
				this.tree[next] += this.tree[i];
			}
		}
	}

	/** Number of indexed rows. */
	get size(): number {
		return this.count;
	}

	/** Sum of all heights — the scroll extent. */
	get total(): number {
		return this.prefix(this.count);
	}

	/**
	 * Sum of the first `i` heights (top edge of row `i`); clamped to [0, size].
	 * A fractional index floors — see the integer-index contract on the class.
	 */
	prefix(index: number): number {
		let sum = 0;
		for (
			let i = Math.min(Math.max(Math.floor(index), 0), this.count);
			i > 0;
			i -= i & -i
		) {
			sum += this.tree[i];
		}
		return sum;
	}

	/**
	 * Replaces one height in O(log n). Out-of-range indexes are ignored. A
	 * fractional index floors — see the integer-index contract on the class.
	 */
	set(index: number, height: number): void {
		const row = Math.floor(index);
		if (row < 0 || row >= this.count) {
			return;
		}
		const delta = height - this.heights[row];
		if (delta === 0) {
			return;
		}
		this.heights[row] = height;
		for (let i = row + 1; i <= this.count; i += i & -i) {
			this.tree[i] += delta;
		}
	}

	/**
	 * Index of the row spanning pixel `offset` in O(log n): the unique `i`
	 * with `prefix(i) <= offset < prefix(i + 1)`. An offset sitting exactly
	 * on an edge belongs to the row below it (that is the row a `scrollTop`
	 * of `offset` shows at the top). Returns `size` when `offset` reaches
	 * `total` (nothing there) and `0` for negative offsets.
	 */
	indexAt(offset: number): number {
		let pos = 0,
			remaining = offset;
		for (let step = this.maxStep(); step > 0; step = Math.floor(step / 2)) {
			const next = pos + step;
			if (next <= this.count && this.tree[next] <= remaining) {
				pos = next;
				remaining -= this.tree[next];
			}
		}
		return pos;
	}

	private maxStep(): number {
		let step = 1;
		while (step * 2 <= this.count) {
			step *= 2;
		}
		return step;
	}
}
/* eslint-enable no-bitwise */

/**
 * Measured row heights keyed on `keyOf(item)`, with a per-type estimate at
 * miss. Shared across immutable refreshes: an item that keeps its key keeps
 * its measurement even when its object ref changes.
 */
export class HeightCache<Item> {
	private readonly keyOf: (item: Item) => PropertyKey;
	private readonly estimateOf: (item: Item) => number;
	private readonly measured: Map<PropertyKey, number>;

	constructor(options: HeightCacheOptions<Item>) {
		this.keyOf = options.keyOf;
		this.estimateOf = options.estimateOf;
		this.measured = new Map();
	}

	/** Measured height when the key is known, `estimateOf` otherwise. */
	get(item: Item): number {
		const height = this.measured.get(this.keyOf(item));
		return height === undefined ? this.estimateOf(item) : height;
	}

	/** Records a measured height, replacing any previous one. */
	set(item: Item, height: number): void {
		this.measured.set(this.keyOf(item), height);
	}

	/** Drops all measurements; every item falls back to its estimate. */
	invalidate(): void {
		this.measured.clear();
	}

	/**
	 * Re-keys to the item set of a new (immutable) model: measurements whose
	 * keys survive are kept, keys gone from `items` are pruned. Call after the
	 * last height-model change of an update (spec H2).
	 */
	rebuild(items: Iterable<Item>): void {
		const keep = new Set<PropertyKey>();
		for (const item of items) {
			keep.add(this.keyOf(item));
		}
		for (const key of this.measured.keys()) {
			if (!keep.has(key)) {
				this.measured.delete(key);
			}
		}
	}
}

/**
 * Scroll-anchor compensation (spec H2): the `scrollTop` delta that keeps
 * `anchorIndex` in place when the height model is rebuilt under it.
 */
export const reanchorDelta = (
	oldPrefix: PrefixSource,
	newPrefix: PrefixSource,
	anchorIndex: number,
): number => newPrefix.prefix(anchorIndex) - oldPrefix.prefix(anchorIndex);
