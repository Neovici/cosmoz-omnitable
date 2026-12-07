import { component } from '@pionjs/pion';
import { renderMinis } from './lib/render-mini';
import type { Column, Item } from './lib/types';

type ItemMinisProps = {
	columns: Column[];
	item: Item;
	index: number;
};

/**
 * The mini strip as a column-set target (A4): `miniColumns` reaches mounted
 * rows as a property update on this element, never as a row re-render.
 */
const ItemMinis = ({ columns, item, index }: ItemMinisProps) =>
	renderMinis({ item, index })(columns);

customElements.define(
	'cosmoz-omnitable-item-minis',
	component(ItemMinis, {
		useShadowDOM: false,
	}),
);
