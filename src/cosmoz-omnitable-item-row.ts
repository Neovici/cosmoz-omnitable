import { component, html, useRef, useState } from '@pionjs/pion';
import { repeat } from 'lit-html/directives/repeat.js';
import type { Column, Item, ItemRenderData } from './lib/types';

type ItemRowProps = {
	columns: Column[];
	groupOnColumn?: Column;
	item: Item;
	index: number;
	selected: boolean;
	expanded: boolean;
	onItemChange: (column: Column, item: Item) => (value: unknown) => Item;
};

const renderCell = (
	column: Column,
	data: ItemRenderData,
	onItemChange: (column: Column) => (value: unknown) => void,
) =>
	column.editable
		? column.renderEditCell!(column, data, onItemChange(column))
		: column.renderCell!(column, data);

const ItemRow = ({
	columns,
	groupOnColumn,
	item,
	index,
	selected,
	expanded,
	onItemChange,
}: ItemRowProps) => {
	// An edit commits to a new item; the row rebinds to it so the sibling cells
	// re-render. Keyed on the incoming `item`: a data refresh replaces the binding.
	const [edited, setEdited] = useState<
			{ base: Item; current: Item } | undefined
		>(undefined),
		// The change handler reads the holder at call time: two `change` events in
		// the same task must chain off each other, not both off the render-time item.
		editedRef = useRef<{ base: Item; current: Item } | undefined>(undefined),
		current = edited?.base === item ? edited.current : item,
		changeItem =
			(column: Column) =>
			(value: unknown): void => {
				const holder = editedRef.current,
					changed =
						holder !== undefined && holder.base === item
							? holder.current
							: item,
					newItem = onItemChange(column, changed)(value);
				if (newItem !== changed) {
					editedRef.current = { base: item, current: newItem };
					setEdited(editedRef.current);
				}
			};

	return repeat(
		columns,
		(column) => column.name,
		(column) => {
			return html`<div
				class="cell itemRow-cell ${column.cellClass ?? ''}"
				align="${column.align ?? 'left'}"
				part="cell itemRow-cell cell-${column.name} itemRow-cell-${column.name}"
				?hidden="${column === groupOnColumn}"
				?editable="${column.editable}"
				title="${column.cellTitleFn!(column, current)}"
				name="${column.name}"
			>
				${renderCell(
					column,
					{ item: current, index, selected, expanded },
					changeItem,
				)}
			</div>`;
		},
	);
};

customElements.define(
	'cosmoz-omnitable-item-row',
	component(ItemRow, { useShadowDOM: false }),
);
