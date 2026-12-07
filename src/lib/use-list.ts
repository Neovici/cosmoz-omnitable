import { useCallback, useEffect, useMemo, useRef } from '@pionjs/pion';
import type {
	RenderGroupParams as GroupedListGroupParams,
	RenderItemParams as GroupedListRowParams,
} from '../grouped-list/use-cosmoz-grouped-list';
import type { GroupItem } from '../grouped-list/utils';
import { renderGroup as defaultRenderGroup } from './render-group';
import { renderItem as defaultRenderItem } from './render-item';
import type {
	Column,
	HostRenderGroup,
	HostRenderItem,
	IndexedGroup,
	IndexedItem,
	Item,
} from './types';
import { useColumnSetPropagation } from './use-column-sets';
import { useRowMenu, type RowMenu } from './use-row-menu';
import { getItemIndex, type TSelection } from './utils';
import { onItemChange as _onItemChange } from './utils-data';

export type { IndexedGroup, IndexedItem } from './types';

interface GroupedListEl extends HTMLElement {
	toggleSelectTo(item: Item, selected: boolean): void;
	selectOnly(item: Item): void;
	toggleSelect(item: Item, selected: boolean): void;
}

interface CheckboxElement extends HTMLInputElement {
	dataItem: Item;
}

interface RowElement extends HTMLElement {
	dataItem: Item;
	dataIndex: number;
	/** The `.rev` invalidation token (A5.1); a fresh identity re-renders. */
	rev?: unknown;
}

const isCheckbox = (el: EventTarget | null): el is CheckboxElement =>
	el instanceof HTMLInputElement;

const isRow = (el: EventTarget | null): el is RowElement =>
	el instanceof HTMLElement;

interface UseListHost extends HTMLElement {
	loading?: boolean;
	displayEmptyGroups?: boolean;
	compareItemsFn?: <T>(a: T, b: T) => boolean;
	renderItem?: HostRenderItem;
	renderGroup?: HostRenderGroup;
	rowMenu?: RowMenu;
	/** A8 override of the responsive patch settle (tests drive the storm). */
	resizeSettleMs?: number;
}

interface UseListParams {
	host: UseListHost;
	error?: { message: string } | null;
	dataIsValid: boolean;
	processedItems: (Item | GroupItem<Item>)[];
	columns: Column[];
	collapsedColumns: Column[];
	miniColumns: Column[];
	sortAndGroupOptions: { groupOnColumn?: Column; [key: string]: unknown };
	rowPartFn?: (item: Item, index: number) => string | undefined;
	selectedItems: TSelection<Item>;
	[key: string]: unknown;
}

export const useList = ({
	host,
	error,
	dataIsValid,
	processedItems,
	columns,
	collapsedColumns,
	miniColumns,
	sortAndGroupOptions,
	rowPartFn,
	selectedItems,
	...rest
}: UseListParams) => {
	const { loading = false, displayEmptyGroups = false, compareItemsFn } = host,
		// the effective renderers — the host prop when set, the internal
		// default otherwise (`??`, not destructuring defaults: `null`
		// must exit an override)
		renderItem = host.renderItem ?? defaultRenderItem,
		renderGroup = host.renderGroup ?? defaultRenderGroup,
		keyState = useRef({ shiftKey: false, ctrlKey: false }),
		onCheckboxChange = useCallback((event: Event) => {
			if (!isCheckbox(event.target)) {
				return;
			}
			const target = event.target,
				item = target.dataItem,
				selected = target.checked,
				groupedList =
					host.shadowRoot!.querySelector<GroupedListEl>('#groupedList')!;
			if (keyState.current!.shiftKey) {
				groupedList.toggleSelectTo(item, selected);
			} else if (keyState.current!.ctrlKey) {
				target.checked = true;
				groupedList.selectOnly(item);
			} else {
				groupedList.toggleSelect(item, selected);
			}

			event.preventDefault();
			event.stopPropagation();
		}, []);

	// The click that toggles a checkbox carries the modifiers. Tracking them from
	// keydown/keyup instead left Shift "held" when its keyup went elsewhere, e.g.
	// to a screenshot shortcut, so plain clicks went on selecting ranges.
	useEffect(() => {
		const handler = ({ shiftKey, ctrlKey }: MouseEvent) => {
			keyState.current = { shiftKey, ctrlKey };
		};
		host.addEventListener('click', handler, true);
		return () => host.removeEventListener('click', handler, true);
	}, []);

	const onItemClick = useCallback((e: Event) => {
		if (!isRow(e.currentTarget)) {
			return;
		}
		const current = e.currentTarget,
			composedPath = e.composedPath(),
			path = composedPath.slice(0, composedPath.indexOf(current));

		if (
			path.some(
				(el) => el instanceof Element && el.matches('a, .checkbox, .expand'),
			)
		) {
			return;
		}

		host.dispatchEvent(
			new window.CustomEvent('omnitable-item-click', {
				bubbles: true,
				composed: true,
				detail: {
					item: current.dataItem,
					// read at call time: `dataIndex` froze the index at render; the
					// fallback covers custom rows outside the processed pipeline
					index: getItemIndex(current.dataItem) ?? current.dataIndex,
				},
			}),
		);
	}, []);

	const { onRowMenu, onRowContextMenu, renderRowMenu } = useRowMenu(
		host,
		selectedItems,
		processedItems,
	);

	const { groupOnColumn } = sortAndGroupOptions,
		onItemChange = useCallback(
			(column: Column, item: Item) => (value: unknown) =>
				_onItemChange(host, column, item, value),
			[],
		),
		// A5: everything but the host renderers is read from here at render
		// time, so the wrappers keep one identity across column sets, derived
		// state and handler churn. State still needs a channel — for the
		// column sets it is the imperative propagation below (A4), for derived
		// state the targeted `.rev`.
		render = useRef({
			columns,
			collapsedColumns,
			miniColumns,
			groupOnColumn,
			dataIsValid,
			rowPartFn,
			onItemClick,
			onCheckboxChange,
			onItemChange,
			onRowMenu,
			onRowContextMenu,
		}).current!;
	Object.assign(render, {
		columns,
		collapsedColumns,
		miniColumns,
		groupOnColumn,
		dataIsValid,
		rowPartFn,
		onItemClick,
		onCheckboxChange,
		onItemChange,
		onRowMenu,
		onRowContextMenu,
	});

	// A4: the imperative channel — one pass per column-set change.
	useColumnSetPropagation(host, { columns, collapsedColumns, miniColumns });

	return {
		...rest,
		selectedItems,
		renderRowMenu,
		processedItems,
		dataIsValid,
		filterIsTooStrict: dataIsValid && processedItems.length < 1,
		loading,
		compareItemsFn,
		displayEmptyGroups,
		error,

		// keep last among the hooks, in this order
		renderItem: useMemo(
			() =>
				(item: IndexedItem, flatIndex: number, params: GroupedListRowParams) =>
					renderItem(item, getItemIndex(item) ?? flatIndex, {
						...params,
						columns: render.columns,
						collapsedColumns: render.collapsedColumns,
						miniColumns: render.miniColumns,
						onItemClick: render.onItemClick,
						onCheckboxChange: render.onCheckboxChange,
						onItemChange: render.onItemChange,
						rowPartFn: render.rowPartFn,
						groupOnColumn: render.groupOnColumn,
						dataIsValid: render.dataIsValid,
						onRowMenu: render.onRowMenu,
						onRowContextMenu: render.onRowContextMenu,
					}),
			// A4/A5: identity = the real render inputs (the host renderer, and
			// `rowPartFn` — it stamps the row's `part` string and has no other
			// invalidation channel); everything else reads live from `render`.
			[renderItem, rowPartFn],
		),
		renderGroup: useMemo(
			() =>
				(
					group: IndexedGroup,
					flatIndex: number,
					params: GroupedListGroupParams,
				) =>
					renderGroup(group, getItemIndex(group) ?? flatIndex, {
						...params,
						columns: render.columns,
						onCheckboxChange: render.onCheckboxChange,
						groupOnColumn: render.groupOnColumn,
						dataIsValid: render.dataIsValid,
					}),
			[renderGroup],
		),
	};
};
