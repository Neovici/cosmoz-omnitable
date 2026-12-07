import { component } from '@pionjs/pion';
import { nothing } from 'lit-html';
import type { Item } from '../lib/types';

interface GroupedListRowHost extends HTMLElement {
	item?: Item;
	index?: number;
	renderFn?: (item: Item, index: number) => unknown;
}

const GroupedListRow = (host: GroupedListRowHost) => {
	const { item, index, renderFn } = host;

	if (item == null || index == null || renderFn == null) {
		return nothing;
	}

	return renderFn(item, index);
};

// Defining this callback is what makes parent.moveBefore() free of
// disconnected+connected churn; without it the move falls back to both.
class CosmozGroupedListRow extends component(GroupedListRow, {
	useShadowDOM: false,
}) {
	// Presence is the contract; the move has no state to re-arm.
	// eslint-disable-next-line no-empty-function
	connectedMoveCallback() {}
}

customElements.define('cosmoz-grouped-list-row', CosmozGroupedListRow);
