import { useCallback, useEffect, useMemo, useProperty } from '@pionjs/pion';
import type { Item } from '../lib/types';
import { All, type TSelection } from '../lib/utils';
import {
	flipAllChange,
	itemKey,
	type ItemKey,
	type ItemKeyFn,
	type StateChange,
} from './derived-state';
import { isGroup, type GroupItem } from './utils';

export interface UseSelectedItemsParams {
	compareItemsFn: <T>(a: T, b: T) => boolean;
	data: (Item | GroupItem<Item>)[];
	flatData: (Item | GroupItem<Item>)[] | undefined;
	/** The row-state store's identity extractor; defaults to `itemKey`. */
	keyOf?: ItemKeyFn;
	/** Live data read at commit time (A5.2); falls back to `data`. */
	dataOf?: () => (Item | GroupItem<Item>)[];
}

export interface UseSelectedItemsResult {
	selectedItems: TSelection<Item>;
	/**
	 * Fresh identity per committed change (A5.1): the key diff driving
	 * targeted `.rev` invalidation.
	 */
	selectionChange: StateChange | undefined;
	isItemSelected: (item: Item) => boolean;
	isGroupSelected: (group: GroupItem<Item>) => boolean;
	isSelected: (item: Item | GroupItem<Item>) => boolean;
	select: (item: Item | GroupItem<Item>) => void;
	deselect: (item: Item | GroupItem<Item>) => void;
	selectOnly: (item: Item | GroupItem<Item>) => void;
	selectAll: () => void;
	deselectAll: () => void;
	toggleSelect: (item: Item | GroupItem<Item>, selected?: boolean) => void;
	toggleSelectTo: (item: Item | GroupItem<Item>, selected?: boolean) => void;
}

interface SelectionLive {
	selectedItems: TSelection<Item>;
	data: (Item | GroupItem<Item>)[];
	flatData: (Item | GroupItem<Item>)[] | undefined;
	compareItemsFn: <T>(a: T, b: T) => boolean;
	keyOf: ItemKeyFn;
	dataOf: (() => (Item | GroupItem<Item>)[]) | undefined;
	lastSelection: Item | GroupItem<Item> | undefined;
	/** The tick's commit changes (A5.1); each carries only the keys it moved. */
	pending: StateChange[];
	/** Fresh identity per committed selection change (A5.1). */
	change: StateChange | undefined;
	/** Live refs and `keyOf` → ref over the data, built on demand (A5.2/A9.3). */
	liveRefs: Set<Item | GroupItem<Item>> | undefined;
	liveByKey: Map<ItemKey, Item | GroupItem<Item>> | undefined;
	/** The data identity `liveByKey` was built for. */
	liveFor: (Item | GroupItem<Item>)[] | undefined;
	/** A data universe has been seen — distinguishes "not yet" from "empty". */
	seenData: boolean;
}

/** The items a selection op on `item` moves: its children for a group. */
const membersOf = (item: Item | GroupItem<Item>): Item[] =>
	isGroup(item) && item.items ? item.items : [item];

/**
 * The live universe (A9.3's — data entries and group children, folded or
 * not) as a ref set plus `keyOf` → ref. Membership is per ref (equal-key
 * duplicates each keep their own); the key map, first occurrence wins, only
 * resolves a dead ref to the item that carries its key now.
 */
const liveKeyMap = (
	live: SelectionLive,
	data: (Item | GroupItem<Item>)[],
): [Set<Item | GroupItem<Item>>, Map<ItemKey, Item | GroupItem<Item>>] => {
	const refs = new Set<Item | GroupItem<Item>>(),
		byKey = new Map<ItemKey, Item | GroupItem<Item>>(),
		add = (entry: Item | GroupItem<Item>): void => {
			refs.add(entry);
			const key = live.keyOf(entry);
			if (!byKey.has(key)) {
				byKey.set(key, entry);
			}
		};
	for (const entry of data) {
		add(entry);
		for (const child of isGroup(entry) ? (entry.items ?? []) : []) {
			if (typeof child === 'object' && child !== null) {
				add(child);
			}
		}
	}
	return [refs, byKey];
};

/**
 * A5.2/A9.3: the live ref for an item, resolved at call time. A commit
 * originating from a frozen row carries a dead ref (`render` captured it) and
 * must land on the item the data holds now — the S4.c counterexample is one
 * orphan in `selectedItems` per click. A key that left the data returns
 * `undefined` and the commit is abandoned (`liveKeys` gate). Built per data
 * identity, on demand.
 */
const liveRefOf = (
	live: SelectionLive,
	item: Item | GroupItem<Item>,
): Item | GroupItem<Item> | undefined => {
	const data = live.dataOf ? live.dataOf() : live.data;
	// A commit issued before the first `data` render sees no universe (the
	// render carrying it is still queued) — with nothing to gate against, the
	// captured ref is the best guess and the flatData pass drops any orphan
	// later. Once a universe has been seen, an empty `data` is a REAL empty
	// universe: the commit is gated like any other and abandoned — the
	// fallback must not mint dead keys over it.
	if (!Array.isArray(data) || (data.length === 0 && !live.seenData)) {
		return item;
	}
	live.seenData = true;
	if (live.liveByKey === undefined || live.liveFor !== data) {
		const [refs, byKey] = liveKeyMap(live, data);
		live.liveRefs = refs;
		live.liveByKey = byKey;
		live.liveFor = data;
	}
	if (live.liveRefs!.has(item)) {
		return item;
	}
	return live.liveByKey.get(live.keyOf(item));
};

/**
 * One commit's change (A9.2), keyed by the members it moves — O(delta), never
 * a scan of the selection.
 */
const membersChange = (
	keyOf: ItemKeyFn,
	added: Item[],
	removed: Item[],
): StateChange => {
	const addedKeys = added.map(keyOf),
		removedKeys = removed.map(keyOf);
	return {
		flag: 'selected',
		added: addedKeys,
		removed: removedKeys,
		all: new Set<ItemKey>([...addedKeys, ...removedKeys]),
	};
};

/**
 * Key diff of a write no commit handler owns (A9.2): the `selectedItems`
 * setter and the pruning pass. `All` on either side stays an O(1) flip.
 * Membership moves are counted per ref (rows read `selected` per ref), keyed
 * for targeting: an equal-key ref swap is a change even when the key sets
 * agree, or refreshed rows keep rendering the dead ref's state.
 */
const selectionChangeOf = (
	prev: TSelection<Item>,
	next: TSelection<Item>,
	keyOf: ItemKeyFn,
): StateChange | undefined => {
	if (prev === next) {
		return undefined;
	}
	if (prev === All || next === All) {
		return flipAllChange('selected');
	}
	const before = new Set<Item | GroupItem<Item>>(prev),
		after = new Set<Item | GroupItem<Item>>(next),
		added = next.filter((item) => !before.has(item)),
		removed = prev.filter((item) => !after.has(item));
	if (added.length === 0 && removed.length === 0) {
		return undefined;
	}
	const addedKeys = added.map(keyOf),
		removedKeys = removed.map(keyOf);
	return {
		flag: 'selected',
		added: addedKeys,
		removed: removedKeys,
		all: new Set<ItemKey>([...addedKeys, ...removedKeys]),
	};
};

/**
 * The change of one committed transition (A5.1): the tick's commit keys
 * coalesce into one change. A jump the keys cannot account for is a foreign
 * write folded into the tick — the array diff then covers the transition whole.
 */
const commitChangeOf = (
	live: SelectionLive,
	next: TSelection<Item>,
	keyOf: ItemKeyFn,
): StateChange | undefined => {
	const { pending, selectedItems: prev } = live;
	if (pending.length === 0) {
		return selectionChangeOf(prev, next, keyOf);
	}
	const added: ItemKey[] = [],
		removed: ItemKey[] = [],
		all = new Set<ItemKey>();
	for (const change of pending) {
		if (change.allItems) {
			// a block commit covers any coalesced write — O(1), no keys
			return change;
		}
		for (const key of change.added) {
			added.push(key);
			all.add(key);
		}
		for (const key of change.removed) {
			removed.push(key);
			all.add(key);
		}
	}
	return Array.isArray(prev) &&
		Array.isArray(next) &&
		added.length - removed.length === next.length - prev.length
		? { flag: 'selected', added, removed, all }
		: selectionChangeOf(prev, next, keyOf);
};

export const useSelectedItems = ({
	compareItemsFn,
	data,
	flatData,
	keyOf = itemKey,
	dataOf,
}: UseSelectedItemsParams): UseSelectedItemsResult => {
	const [selectedItems, setSelectedItems] = useProperty<TSelection<Item>>(
			'selectedItems',
			() => [],
		),
		// Handlers read state here at call time (A5.2): a closure over
		// `selectedItems`/`flatData` goes stale as soon as rows keep their identity.
		live = useMemo<SelectionLive>(
			() => ({
				selectedItems,
				data,
				flatData,
				compareItemsFn,
				keyOf,
				dataOf,
				lastSelection: undefined,
				pending: [],
				change: undefined,
				liveRefs: undefined,
				liveByKey: undefined,
				liveFor: undefined,
				seenData: false,
			}),
			[],
		);

	// Render-bound: commits land before the render, so several writes in one
	// tick coalesce into one change over the committed values.
	if (live.selectedItems !== selectedItems) {
		live.change = commitChangeOf(live, selectedItems, keyOf);
		live.pending = [];
	}
	live.selectedItems = selectedItems;
	live.data = data;
	// `data` is unset before the host's first `.data` set — the param type's
	// promise breaks there and only `Array.isArray` narrows it back.
	live.seenData = live.seenData || (Array.isArray(data) && data.length > 0);
	live.flatData = flatData;
	live.compareItemsFn = compareItemsFn;
	live.keyOf = keyOf;
	live.dataOf = dataOf;

	/**
	 * Check if item is selected.
	 */
	const isItemSelected = useCallback((item: Item): boolean => {
			const selection = live.selectedItems;
			return selection === All || selection.includes(item);
		}, []),
		/**
		 * Check if group is selected.
		 */
		isGroupSelected = useCallback(
			(group: GroupItem<Item>): boolean =>
				live.selectedItems === All ||
				(group.items?.every(isItemSelected) ?? false),
			[isItemSelected],
		),
		/**
		 * Check if item.group is selected.
		 */
		isSelected = useCallback(
			(item: Item | GroupItem<Item>): boolean =>
				isItemSelected(item) || (isGroup(item) && isGroupSelected(item)),
			[isItemSelected, isGroupSelected],
		),
		/**
		 * Add an item/group to the list of selected items.
		 */
		select = useCallback((item: Item | GroupItem<Item>) => {
			// Key → ref at call (A5.2/A9.3): the commit lands on the live item;
			// a key that left the data abandons it (S4.c — no orphans).
			const target = liveRefOf(live, item);
			if (target === undefined) {
				return;
			}
			const items = membersOf(target),
				selection = live.selectedItems;
			if (selection !== All) {
				const fresh = items.filter((i: Item) => !selection.includes(i));
				if (fresh.length > 0) {
					live.pending.push(membersChange(live.keyOf, fresh, []));
				}
			}
			setSelectedItems((selection) => {
				if (selection === All) {
					return selection;
				}
				return [
					...selection,
					...items.filter((i: Item) => !selection.includes(i)),
				];
			});
			live.lastSelection = item;
		}, []),
		/**
		 * Removes an item/group from the list of selected items.
		 */
		deselect = useCallback((item: Item | GroupItem<Item>) => {
			// Key → ref at call (A5.2/A9.3), same resolution as `select`: a
			// commit from the frozen row lands on the live item — a dead ref
			// must not silently no-op on it — and a dead key is abandoned.
			const target = liveRefOf(live, item);
			if (target === undefined) {
				return;
			}
			const items = membersOf(target),
				selection = live.selectedItems;
			if (selection === All) {
				live.pending.push(flipAllChange('selected'));
			} else {
				const dropped = items.filter((i: Item) => selection.includes(i));
				if (dropped.length > 0) {
					live.pending.push(membersChange(live.keyOf, [], dropped));
				}
			}
			setSelectedItems((selection) => {
				if (selection === All) {
					return (live.flatData ?? [])
						.filter((selectedItem) => !isGroup(selectedItem))
						.filter((selectedItem) => !items.includes(selectedItem));
				}
				return selection.filter((i) => !items.includes(i));
			});
			live.lastSelection = item;
		}, []),
		selectOnly = useCallback((item: Item | GroupItem<Item>) => {
			const target = liveRefOf(live, item);
			if (target === undefined) {
				return;
			}
			// the drop is O(previous selection) — the flip, never a key diff (V2)
			live.pending.push(flipAllChange('selected'));
			setSelectedItems(membersOf(target).slice());
			live.lastSelection = item;
		}, []),
		/**
		 * Select all items.
		 */
		selectAll = useCallback(() => {
			live.pending.push(flipAllChange('selected'));
			setSelectedItems(live.data.flatMap((item) => membersOf(item)));
			live.lastSelection = undefined;
		}, []),
		/**
		 * Deselect all selected items.
		 */
		deselectAll = useCallback(() => {
			const selection = live.selectedItems;
			if (selection === All || selection.length > 0) {
				live.pending.push(flipAllChange('selected'));
			}
			setSelectedItems([]);
			live.lastSelection = undefined;
		}, []),
		/**
		 * Toggles the selection of an item/group.
		 */
		toggleSelect = useCallback(
			(item: Item | GroupItem<Item>, selected = !isSelected(item)) =>
				selected ? select(item) : deselect(item),
			[isSelected, select, deselect],
		),
		toggleSelectTo = useCallback(
			(item: Item | GroupItem<Item>, selected?: boolean) => {
				const { flatData, compareItemsFn, lastSelection } = live;
				if (!flatData) return;

				// Key → ref at call (A5.2/A9.3), like `select`/`deselect`: the
				// range endpoint resolves to the live item — `flatData.indexOf`
				// on a dead ref collapses the span to a no-op — and a key that
				// left the data abandons the range.
				const target = liveRefOf(live, item);
				if (target === undefined) {
					return;
				}
				const last = lastSelection
					? flatData.findIndex((i) => compareItemsFn(i, lastSelection))
					: -1;
				if (last < 0) {
					return toggleSelect(target, selected);
				}
				const [from, to] = [last, flatData.indexOf(target)].sort(
					(a, b) => a - b,
				);
				flatData.slice(from, to + 1).forEach((entry, i, items) => {
					if (i > 0 && i < items.length - 1 && isGroup(entry)) {
						return;
					}
					toggleSelect(entry, selected);
				});
				live.lastSelection = target;
			},
			[toggleSelect],
		);

	// keep selected items across data updates
	useEffect(
		() =>
			setSelectedItems((selectedItems) =>
				selectedItems !== All && selectedItems.length > 0 && flatData
					? flatData.filter((i) =>
							selectedItems.find((item) => compareItemsFn(i, item)),
						)
					: selectedItems,
			),
		[flatData],
	);

	return {
		selectedItems,
		selectionChange: live.change,
		isItemSelected,
		isGroupSelected,
		isSelected,
		select,
		deselect,
		selectOnly,
		selectAll,
		deselectAll,
		toggleSelect,
		toggleSelectTo,
	};
};
