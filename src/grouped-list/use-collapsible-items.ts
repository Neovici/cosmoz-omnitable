import { useCallback, useState } from '@pionjs/pion';
import type { Item } from '../lib/types';
import { DerivedStateStore, type StateChange } from './derived-state';
import { isGroup, type GroupItem } from './utils';

export const useCollapsibleItems = (
	items: readonly (Item | GroupItem<Item>)[] | undefined,
) => {
	const [store] = useState(() => new DerivedStateStore()),
		[stateChange, setStateChange] = useState<StateChange | undefined>();

	// The liveKeys gate must see the current data before any commit (A9.3).
	store.setItems(items);

	const toggleFold = useCallback(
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
		);

	return {
		toggleFold,
		toggleCollapse,
		isExpanded,
		isFolded,
		// Recompute signal: a fresh identity per committed change, none otherwise.
		stateChange,
	};
};
