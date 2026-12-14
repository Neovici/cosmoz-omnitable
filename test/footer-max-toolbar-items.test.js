import { assert, html, nextFrame } from '@open-wc/testing';

import {
	ensureDemoI18nInitialized,
	setDemoLanguage,
} from '../demo/helpers/i18n';
import { generateTableDemoData } from '../demo/table-demo-helper';
import {
	ignoreResizeObserverLoopErrors,
	setupOmnitableFixture,
} from './helpers/utils';

import '@neovici/cosmoz-button';
import '../src/cosmoz-omnitable-columns.ts';
import '../src/cosmoz-omnitable.js';

const toolbarActions = (omnitable) =>
	[...omnitable.querySelectorAll('[slot="actions"], [data-action]')]
		.filter((el) => el.classList.contains('cosmoz-bottom-bar-toolbar'))
		.map((el) => el.textContent.trim());

const render = (maxToolbarItems) => html`
	<cosmoz-omnitable
		selection-enabled
		max-toolbar-items=${maxToolbarItems ?? ''}
	>
		<cosmoz-omnitable-column
			name="name"
			value-path="name"
		></cosmoz-omnitable-column>
		<cosmoz-button slot="actions" data-action>Approve</cosmoz-button>
		<cosmoz-button slot="actions" data-action>Reject</cosmoz-button>
	</cosmoz-omnitable>
`;

const selectAll = async (omnitable) => {
	omnitable.shadowRoot.querySelector('input[type="checkbox"]').click();
	await nextFrame();
	await nextFrame();
};

suite('footer max-toolbar-items', () => {
	ignoreResizeObserverLoopErrors(setup, teardown);

	setup(async () => {
		await ensureDemoI18nInitialized();
		await setDemoLanguage('en');
	});

	test('shows as many actions in the bottom bar toolbar as max-toolbar-items', async () => {
		const omnitable = await setupOmnitableFixture(
			render('2'),
			generateTableDemoData(10, 11, 25),
		);
		await selectAll(omnitable);

		assert.deepEqual(toolbarActions(omnitable), ['Approve', 'Reject']);
	});

	test('keeps the bottom bar default of one toolbar action when unset', async () => {
		const omnitable = await setupOmnitableFixture(
			render(undefined),
			generateTableDemoData(10, 11, 25),
		);
		await selectAll(omnitable);

		assert.deepEqual(toolbarActions(omnitable), ['Approve']);
	});

	test('keeps the default when max-toolbar-items is not a number', async () => {
		const omnitable = await setupOmnitableFixture(
			render('x'),
			generateTableDemoData(10, 11, 25),
		);
		await selectAll(omnitable);

		assert.deepEqual(toolbarActions(omnitable), ['Approve']);
	});
});
