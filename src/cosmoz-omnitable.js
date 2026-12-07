import '@neovici/cosmoz-bottom-bar';

import './cosmoz-omnitable-column';
import './cosmoz-omnitable-columns';
import './cosmoz-omnitable-group-row';
import './cosmoz-omnitable-header-row';
import './cosmoz-omnitable-item-expand';
import './cosmoz-omnitable-item-row';

import { component } from '@pionjs/pion';
import { html as polymerHtml } from '@polymer/polymer/lib/utils/html-tag';
import { html } from 'lit-html';
import { classMap } from 'lit-html/directives/class-map.js';
import { guard } from 'lit-html/directives/guard.js';

import styles from './cosmoz-omnitable-styles';
import { renderFooter } from './lib/render-footer';
import { renderHeader } from './lib/render-header';
import { renderList } from './lib/render-list';
import { useOmnitable } from './lib/use-omnitable';
import { All } from './lib/utils';

import './grouped-list/index';

const shimCSS = (s) => window.ShadyCSS?.ApplyShim?.transformCssText?.(s) || s;

const Omnitable = (host) => {
	const { header, list, footer } = useOmnitable(host);

	const hasSpinner = list.loading && list.processedItems.length > 0,
		hasSelection =
			footer.selectedItems === All || footer.selectedItems.length > 0;

	return html`
		<style>
			${guard([], () => shimCSS(styles))}
		</style>

		<div
			class=${classMap({
				mainContainer: true,
				'has-selection': hasSelection,
			})}
		>
			${renderHeader(header)}
			<div
				class=${classMap({
					tableContent: true,
					'has-spinner': hasSpinner,
				})}
				id="tableContent"
			>
				${renderList(header, list)}
			</div>
			${renderFooter(footer)}
		</div>
		${list.renderRowMenu()}

		<div id="columns">
			<slot id="columnsSlot"></slot>
		</div>
	`;
};

customElements.define(
	'cosmoz-omnitable',
	component(Omnitable, {
		observedAttributes: [
			'hash-param',
			'sort-on',
			'group-on',
			'descending',
			'group-on-descending',
			'hide-select-all',
			'settings-id',
			'no-local',
			'no-local-sort',
			'no-local-filter',
			'disabled-filtering',
			'loading',
			'mini-breakpoint',
			'compact',
			'inline',
			'enable-select-all',
			'max-toolbar-items',
		],
	}),
);

const tmplt = `
	<slot name="actions" slot="actions"></slot>
`;

export { renderGroup } from './lib/render-group';
export { renderItem } from './lib/render-item';

export const actionSlots = html(Object.assign([tmplt], { raw: [tmplt] })),
	actionSlotsPolymer = polymerHtml(Object.assign([tmplt], { raw: [tmplt] }));
