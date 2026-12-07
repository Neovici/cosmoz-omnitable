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
	lastSelection: Item | GroupItem<Item> | undefined;
	/** Marks selectAll/deselectAll commits so their diff stays O(1). */
	block: boolean;
	/** Fresh identity per committed selection change (A5.1). */
	change: StateChange | undefined;
}

/** The items a selection op on `item` moves: its children for a group. */
const membersOf = (item: Item | GroupItem<Item>): Item[] =>
	isGroup(item) && item.items ? item.items : [item];

/**
 * Key diff of a committed selection change (A9.2). `All` on either side and the
 * block ops stay O(1) flips; identity churn without semantic change (the pruning
 * pass) produces no change.
 */
const selectionChangeOf = (
	prev: TSelection<Item>,
	next: TSelection<Item>,
	keyOf: ItemKeyFn,
	block: boolean,
): StateChange | undefined => {
	if (prev === next) {
		return undefined;
	}
	if (prev === All || next === All) {
		return flipAllChange('selected');
	}
	const before = new Set<ItemKey>(prev.map(keyOf)),
		after = new Set<ItemKey>(next.map(keyOf)),
		added = [...after].filter((key) => !before.has(key)),
		removed = [...before].filter((key) => !after.has(key));
	if (added.length === 0 && removed.length === 0) {
		return undefined;
	}
	if (block) {
		return flipAllChange('selected');
	}
	return {
		flag: 'selected',
		added,
		removed,
		all: new Set<ItemKey>([...added, ...removed]),
	};
};

export const useSelectedItems = ({
	compareItemsFn,
	data,
	flatData,
	keyOf = itemKey,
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
				lastSelection: undefined,
				block: false,
				change: undefined,
			}),
			[],
		);

	// Render-bound diff: commits land before the render, so several writes in
	// one tick coalesce into one change over the committed values.
	if (live.selectedItems !== selectedItems) {
		live.change = selectionChangeOf(
			live.selectedItems,
			selectedItems,
			keyOf,
			live.block,
		);
		live.block = false;
	}
	live.selectedItems = selectedItems;
	live.data = data;
	live.flatData = flatData;
	live.compareItemsFn = compareItemsFn;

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
			const items = membersOf(item);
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
			const items = membersOf(item);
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
			setSelectedItems(membersOf(item).slice());
			live.lastSelection = item;
		}, []),
		/**
		 * Select all items.
		 */
		selectAll = useCallback(() => {
			live.block = true;
			setSelectedItems(live.data.flatMap((item) => membersOf(item)));
			live.lastSelection = undefined;
		}, []),
		/**
		 * Deselect all selected items.
		 */
		deselectAll = useCallback(() => {
			live.block = true;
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

				const last = lastSelection
					? flatData.findIndex((i) => compareItemsFn(i, lastSelection))
					: -1;
				if (last < 0) {
					return toggleSelect(item, selected);
				}
				const [from, to] = [last, flatData.indexOf(item)].sort((a, b) => a - b);
				flatData.slice(from, to + 1).forEach((entry, i, items) => {
					if (i > 0 && i < items.length - 1 && isGroup(entry)) {
						return;
					}
					toggleSelect(entry, selected);
				});
				live.lastSelection = item;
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
