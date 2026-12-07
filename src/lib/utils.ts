import type { Item } from './types';

const itemIndexes = new WeakMap<Item, number>();

/**
 * The item's position in the visible data. Kept in a side table, never written
 * on the item; read at call time. Items dropped from the visible data (filtered
 * out, folded away) keep their last index — the answer is stale, never absent.
 */
const getItemIndex = (item: Item): number | undefined => itemIndexes.get(item),
	setItemIndex = (item: Item, index: number): void => {
		itemIndexes.set(item, index);
	};

export { getItemIndex, setItemIndex };

/**
 * Sentinel symbol representing the bulk selection feature.
 * Set as `selectedItems` when user clicks the footer "Select all items" button.
 * The total count is provided via the `allItemsCount` property.
 */
export const All = Symbol('All');
export type TAll = typeof All;
export type TSelection<T = unknown> = T[] | TAll;

export const findLastIndex = (
	array: (number | undefined)[],
	predicate: (
		prop: number | undefined,
		index?: number,
		array?: (number | undefined)[],
	) => boolean,
) => {
	if (typeof array.findLastIndex === 'function') {
		return array.findLastIndex(predicate);
	}

	for (let i = array.length - 1; i >= 0; i--) {
		if (predicate(array[i], i, array)) {
			return i;
		}
	}

	return -1;
};
