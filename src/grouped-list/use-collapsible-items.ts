import { useCallback, useState } from '@pionjs/pion';
import type { Item } from '../lib/types';
import {
	DerivedStateStore,
	type ItemKey,
	type StateChange,
} from './derived-state';
import { isGroup, type GroupItem } from './utils';

export const useCollapsibleItems = (
	items: readonly (Item | GroupItem<Item>)[] | undefined,
) => {
	const [store] = useState(() => new DerivedStateStore()),
		[stateChange, setStateChange] = useState<StateChange | undefined>();

	// The liveKeys gate must see the current data before any commit (A9.3).
	// Contract: the gate refresh is render-bound — a toggle in the same tick as
	// a data change can be abandoned against the stale gate; wire `setItems` at
	// data-change time in PR 5.
	store.setItems(items);

	const toggleFold = useCallback(
			/**
			 * Returns the commit diff, or `undefined` for an abandoned commit
			 * (dead key or non-group item) or a no-op (state already matches).
			 */
			(item: Item, folded?: boolean): StateChange | undefined => {
				if (!isGroup(item)) {
					return undefined;
				}
				const change = store.toggle(store.keyOf(item), 'folded', folded);
				if (change !== undefined) {
					setStateChange(change);
				}
				return change;
			},
			[],
		),
		toggleCollapse = useCallback(
			/**
			 * Returns the commit diff, or `undefined` for an abandoned commit
			 * (dead key or group item) or a no-op (state already matches).
			 */
			(item: Item, collapsed?: boolean): StateChange | undefined => {
				if (isGroup(item)) {
					return undefined;
				}
				const change = store.toggle(
					store.keyOf(item),
					'expanded',
					collapsed !== undefined ? !collapsed : undefined,
				);
				if (change !== undefined) {
					setStateChange(change);
				}
				return change;
			},
			[],
		),
		isExpanded = useCallback(
			(item: Item | GroupItem<Item>): boolean => store.isExpanded(item),
			[],
		),
		isFolded = useCallback(
			(group: Item | GroupItem<Item>): boolean => store.isFolded(group),
			[],
		),
		// The store's identity extractor; the selection diff keys rows with it.
		keyOf = useCallback(
			(item: Item | GroupItem<Item>): ItemKey => store.keyOf(item),
			[],
		);

	return {
		toggleFold,
		toggleCollapse,
		isExpanded,
		isFolded,
		keyOf,
		// Recompute signal: a fresh identity per committed change, none otherwise.
		stateChange,
	};
};
