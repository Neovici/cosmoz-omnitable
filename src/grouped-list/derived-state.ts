/**
 * Derived row state (`expanded`/`folded`) as immutable sparse key arrays —
 * the replacement for the write-on-read WeakMap + `signal` tuple (spec A9–A9.4).
 * Every commit yields a diff that is the targeted-invalidation channel.
 * Pure logic — no DOM, no hooks.
 */

import type { Item } from '../lib/types';
import { isGroup, type GroupItem } from './utils';

/**
 * Stable identity of an item. Ids are `PropertyKey`; the no-`id` fallback is
 * the item ref itself, hence the `object` widening (spec shape stays
 * cast-free).
 */
export type ItemKey = PropertyKey | object;

/** Extracts the stable identity of an item. */
export type ItemKeyFn = (item: Item | GroupItem<Item>) => ItemKey;

/** Sparse flags held in `DerivedState` (only "true" values are stored). */
export type StateFlag = 'expanded' | 'folded';

/** Flags that can change; `selected` rides the same diff channel (A9.2). */
export type StateChangeFlag = 'selected' | StateFlag;

export interface DerivedState {
	readonly expandedItems: readonly ItemKey[];
	readonly foldedGroups: readonly ItemKey[];
}

/**
 * Produced on every commit — the targeted-invalidation channel (A9.2):
 * `all` is the symmetric difference and targets `.rev`; `allItems` marks an
 * `All` flip or block change (invalidate every mounted row).
 */
export interface StateChange {
	readonly flag: StateChangeFlag;
	readonly added: readonly ItemKey[];
	readonly removed: readonly ItemKey[];
	readonly all: ReadonlySet<ItemKey>;
	readonly allItems?: boolean;
}

const isItemKey = (value: unknown): value is ItemKey =>
	typeof value === 'string' ||
	typeof value === 'number' ||
	typeof value === 'symbol' ||
	(typeof value === 'object' && value !== null);

/**
 * Default identity: `item.id` when present, the item ref otherwise (no `id` ⇒
 * per-reference persistence, the pre-keying behavior). The coherence rule
 * `itemKey(a) === itemKey(b) ⇔ compareItemsFn(a, b)` is required only of
 * custom extractor/comparator pairs; the default pair carries the reserved
 * duplicate-id case: two refs sharing an `id` get equal keys but `byReference`
 * compares them unequal, so duplicates share one state entry (same identity =
 * shared state — selection still matches per ref). `compareItemsFn` stays for
 * item↔item matching only, never for state lookups (comparator scans measured
 * >50× slower than Set lookups).
 */
export const itemKey: ItemKeyFn = (item) => {
	if ('id' in item && isItemKey(item.id)) {
		return item.id;
	}
	return item;
};

/**
 * The change an `All`-sentinel flip emits (A9.4 — `All` stays on
 * `selectedItems`): O(1) and marked `allItems`, never a key diff (diffing a
 * 10k-key array measured 3.94 ms vs ~0.02 for the flip).
 */
export const flipAllChange = (flag: StateChangeFlag): StateChange => ({
	flag,
	added: [],
	removed: [],
	all: new Set<ItemKey>(),
	allItems: true,
});

/** `Set` memoized on key-array identity: rebuilt only for a new array (V3). */
class KeySetMemo {
	private keys: readonly ItemKey[] | undefined;
	private set: ReadonlySet<ItemKey> = new Set<ItemKey>();

	of(keys: readonly ItemKey[]): ReadonlySet<ItemKey> {
		if (this.keys !== keys) {
			this.keys = keys;
			this.set = new Set<ItemKey>(keys);
		}
		return this.set;
	}
}

export interface DerivedStateStoreOptions {
	itemKey?: ItemKeyFn;
}

export class DerivedStateStore {
	private readonly keyFn: ItemKeyFn;
	private readonly expandedMemo = new KeySetMemo();
	private readonly foldedMemo = new KeySetMemo();
	private state: DerivedState = { expandedItems: [], foldedGroups: [] };
	private liveKeys: ReadonlySet<ItemKey> = new Set<ItemKey>();
	private items: readonly (Item | GroupItem<Item>)[] | undefined;

	constructor(options: DerivedStateStoreOptions = {}) {
		this.keyFn = options.itemKey ?? itemKey;
	}

	/** Identity key of an item, resolved at call time (A9). */
	keyOf(item: Item | GroupItem<Item>): ItemKey {
		return this.keyFn(item);
	}

	/**
	 * Rebuilds the `liveKeys` gate from the current data (A9.3), group
	 * children included. No-op for the same items identity. The gate only
	 * abandons commits for absent keys — entries whose keys leave the data
	 * stay in memory (bounded by interactions), unlike selection pruning.
	 */
	setItems(items: readonly (Item | GroupItem<Item>)[] | undefined): void {
		if (items === this.items) {
			return;
		}
		this.items = items;
		const liveKeys = new Set<ItemKey>();
		for (const entry of items ?? []) {
			liveKeys.add(this.keyOf(entry));
			if (isGroup(entry)) {
				for (const child of entry.items ?? []) {
					if (typeof child === 'object' && child !== null) {
						liveKeys.add(this.keyOf(child));
					}
				}
			}
		}
		this.liveKeys = liveKeys;
	}

	/** Immutable snapshot; the key arrays are replaced, never mutated. */
	getState(): DerivedState {
		return this.state;
	}

	/** Memoized lookup set — same identity until the key array changes (V3). */
	keysOf(flag: StateFlag): ReadonlySet<ItemKey> {
		const keys =
			flag === 'expanded' ? this.state.expandedItems : this.state.foldedGroups;
		return (flag === 'expanded' ? this.expandedMemo : this.foldedMemo).of(keys);
	}

	isExpanded(item: Item | GroupItem<Item>): boolean {
		return this.keysOf('expanded').has(this.keyOf(item));
	}

	isFolded(group: Item | GroupItem<Item>): boolean {
		return this.keysOf('folded').has(this.keyOf(group));
	}

	/**
	 * Commits one flag for one key; `forced` sets the value instead of
	 * flipping. Returns the diff, or `undefined` when the commit is abandoned
	 * (A9.3: key absent from the data) or the state already matches — no
	 * change, no `StateChange`.
	 */
	toggle(
		key: ItemKey,
		flag: StateFlag,
		forced?: boolean,
	): StateChange | undefined {
		if (!this.liveKeys.has(key)) {
			return undefined;
		}
		const keys =
				flag === 'expanded'
					? this.state.expandedItems
					: this.state.foldedGroups,
			current = this.keysOf(flag).has(key),
			next = forced === undefined ? !current : forced;
		if (next === current) {
			return undefined;
		}
		const nextKeys = next
			? [...keys, key]
			: keys.filter((other) => other !== key);
		this.state =
			flag === 'expanded'
				? { expandedItems: nextKeys, foldedGroups: this.state.foldedGroups }
				: { expandedItems: this.state.expandedItems, foldedGroups: nextKeys };
		return {
			flag,
			added: next ? [key] : [],
			removed: next ? [] : [key],
			all: new Set<ItemKey>([key]),
		};
	}
}
