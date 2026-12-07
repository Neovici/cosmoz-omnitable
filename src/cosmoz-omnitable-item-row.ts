import { component, html, useState } from '@pionjs/pion';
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
	onItemChange: (column: Column, item: Item) => (value: unknown) => void,
) =>
	column.editable
		? column.renderEditCell!(column, data, onItemChange(column, data.item))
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
		current = edited?.base === item ? edited.current : item,
		changeItem =
			(column: Column, changed: Item) =>
			(value: unknown): void => {
				const newItem = onItemChange(column, changed)(value);
				if (newItem !== changed) {
					setEdited({ base: item, current: newItem });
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
