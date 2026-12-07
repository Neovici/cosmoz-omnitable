import { virtualize } from '@lit-labs/virtualizer/virtualize.js';
import { useImperativeApi } from '@neovici/cosmoz-utils/hooks/use-imperative-api';
import { useCallback, useLayoutEffect, useMemo } from '@pionjs/pion';
import { html } from 'lit-html';
import type { DirectiveResult } from 'lit/directive.js';
import type { Item } from '../lib/types';
import './cosmoz-grouped-list-row';
import type { ItemKeyFn, StateChange } from './derived-state';
import { useCollapsibleItems } from './use-collapsible-items';
import { useSelectedItems } from './use-selected-items';
import {
	byReference,
	getItemGroup,
	GroupItem,
	isGroup,
	prepareData,
} from './utils';

export interface RenderItemParams {
	selected: boolean;
	expanded: boolean;
	toggleSelect: (selected?: boolean) => void;
	toggleCollapse: () => void;
}

export interface RenderGroupParams {
	selected: boolean;
	folded: boolean;
	toggleSelect: (selected?: boolean) => void;
	toggleFold: () => void;
}

export interface UseCosmozGroupedListHost extends HTMLElement {
	data: (Item | GroupItem<Item>)[];
	renderItem: (item: Item, index: number, params: RenderItemParams) => unknown;
	renderGroup: (
		item: GroupItem<Item>,
		index: number,
		params: RenderGroupParams,
	) => unknown;
	displayEmptyGroups: boolean;
	compareItemsFn?: <T>(a: T, b: T) => boolean;
	style: CSSStyleDeclaration;
}

interface RevRow extends HTMLElement {
	item?: Item | GroupItem<Item>;
	rev?: unknown;
}

const styles: Record<string, Partial<CSSStyleDeclaration>> = {
	host: { position: 'relative', display: 'flex', flexDirection: 'column' },
};

/**
 * A9.2 targeting: the diff's keys, the children of a group in the diff (fold),
 * and the group holding a changed key (its `selected` derives from its children).
 */
const changeTargets = (
	item: Item | GroupItem<Item>,
	keyOf: ItemKeyFn,
	change: StateChange,
): boolean => {
	if (change.allItems || change.all.has(keyOf(item))) {
		return true;
	}
	if (isGroup(item)) {
		return (item.items ?? []).some((child) => change.all.has(keyOf(child)));
	}
	const group = getItemGroup(item);
	return group !== undefined && change.all.has(keyOf(group));
};

const useCosmozGroupedList = (host: UseCosmozGroupedListHost) => {
	const {
			data,
			renderItem,
			renderGroup,
			displayEmptyGroups,
			compareItemsFn = byReference,
		} = host,
		{
			toggleFold: commitFold,
			toggleCollapse: commitCollapse,
			isExpanded,
			isFolded,
			keyOf,
			stateChange,
		} = useCollapsibleItems(data),
		// TODO: state changes trigger recalculation, which is slow (200ms with 10k items)
		// it only makes sense to do it when a group is folded
		// suggested fix: separate signal for item collapse and group fold
		flatData = useMemo(
			() => prepareData(data, displayEmptyGroups, isFolded),
			// stateChange: new identity per committed state change — the recompute signal
			[data, displayEmptyGroups, stateChange],
		),
		// `.rev` bumps hit only the rows a change touches (A5.1); re-setting the
		// same change identity renders nothing (pion's `===` guard on any prop).
		invalidate = useCallback(
			(change: StateChange) => {
				for (const row of host.querySelectorAll<RevRow>(
					'cosmoz-grouped-list-row',
				)) {
					// a nested list renders its rows in this light DOM (gotcha #2) —
					// only rows of THIS list may bump
					if (
						row.closest<UseCosmozGroupedListHost>('cosmoz-grouped-list') !==
						host
					) {
						continue;
					}
					const item = row.item;
					if (item != null && changeTargets(item, keyOf, change)) {
						row.rev = change;
					}
				}
			},
			[keyOf],
		),
		toggleFold = useCallback(
			(item: Item, folded?: boolean) => {
				const change = commitFold(item, folded);
				if (change !== undefined) {
					invalidate(change);
				}
				return change;
			},
			[commitFold, invalidate],
		),
		toggleCollapse = useCallback(
			(item: Item, collapsed?: boolean) => {
				const change = commitCollapse(item, collapsed);
				if (change !== undefined) {
					invalidate(change);
				}
				return change;
			},
			[commitCollapse, invalidate],
		),
		{
			selectionChange,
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
		} = useSelectedItems({ compareItemsFn, data, flatData, keyOf });

	// Selection diffs also cover external `selectedItems` writes; each diff
	// bumps its rows once, after the commit that carried it.
	useLayoutEffect(() => {
		if (selectionChange !== undefined) {
			invalidate(selectionChange);
		}
	}, [selectionChange, invalidate]);

	const renderRow = useCallback(
		(item: Item | GroupItem<Item>, index: number) =>
			isGroup(item)
				? renderGroup(item, index, {
						selected: isGroupSelected(item),
						folded: isFolded(item),
						toggleSelect: (selected?: boolean) =>
							toggleSelect(
								item,
								typeof selected === 'boolean' ? selected : undefined,
							),
						toggleFold: () => toggleFold(item),
					})
				: renderItem(item, index, {
						selected: isItemSelected(item),
						expanded: isExpanded(item),
						toggleSelect: (selected?: boolean) =>
							toggleSelect(
								item,
								typeof selected === 'boolean' ? selected : undefined,
							),
						toggleCollapse: () => toggleCollapse(item),
					}),
		// Only the host renderers are render inputs (A5): state and handlers are
		// read live and rows refresh through `.rev` instead of callback churn.
		[renderItem, renderGroup],
	);

	useLayoutEffect(() => {
		Object.assign(host.style, styles.host);
	}, []);

	const api = {
		toggleFold,
		toggleCollapse,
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

	useImperativeApi(api, Object.values(api));

	return { renderRow, flatData };
};

const renderCosmozGroupedList = ({
	renderRow,
	flatData,
}: {
	renderRow: (item: Item | GroupItem<Item>, index: number) => unknown;
	flatData: (Item | GroupItem<Item>)[] | undefined;
}): DirectiveResult => {
	return virtualize({
		items: flatData,
		renderItem: (item: Item, index: number) =>
			html`<cosmoz-grouped-list-row
				.item=${item}
				.index=${index}
				.renderFn=${renderRow}
			></cosmoz-grouped-list-row>`,
	});
};

export { renderCosmozGroupedList, useCosmozGroupedList };
