import {
	assert,
	fixtureSync,
	html,
	nextFrame,
	waitUntil,
} from '@open-wc/testing';
import { component } from '@pionjs/pion';

import { setupOmnitableFixture } from './helpers/utils';

import '../src/cosmoz-omnitable-columns.ts';
import '../src/cosmoz-omnitable.js';
import type { ColumnConfigInput } from '../src/lib/layout';
import { useLayout } from '../src/lib/use-layout';

/**
 * The unmeasured-canvas answer (fix "treat an unmeasured canvas as no
 * layout"): the first renders precede the canvas measurement and a narrow
 * table never gets one — both must read "there is no layout yet", never
 * "every column collapsed". The old full-collapse answer leaked a phantom
 * collapse set into the rows (expand lines on every row) and into the
 * settings UI (indeterminate checkboxes, `undefined` entries to trip over at
 * `cosmoz-omnitable-settings.ts:83`).
 */

const CONFIG: ColumnConfigInput[] = [
	{ name: 'a', title: 'A', width: 100, minWidth: 50, flex: 0, priority: 0 },
	{ name: 'b', title: 'B', width: 100, minWidth: 50, flex: 0, priority: 0 },
	{ name: 'c', title: 'C', width: 100, minWidth: 50, flex: 1, priority: 0 },
];

interface LayoutHarnessEl extends HTMLElement {
	canvasWidth: number | null;
	config: ColumnConfigInput[];
	result: (number | undefined)[];
}

const LayoutHarness = (el: LayoutHarnessEl) => {
	el.result = useLayout({ canvasWidth: el.canvasWidth, config: el.config });
	return el.result.length;
};

customElements.define(
	'use-layout-harness',
	component(LayoutHarness, { useShadowDOM: false }),
);

interface OmnitableEl extends HTMLElement {
	shadowRoot: ShadowRoot;
}

const frames = async (n = 3): Promise<void> => {
	for (let i = 0; i < n; i += 1) {
		await nextFrame();
	}
};

suite('useLayout: an unmeasured canvas is no layout', () => {
	test('no canvas width answers [], never a full-collapse layout', async () => {
		const el = fixtureSync<LayoutHarnessEl>(
			html`<use-layout-harness></use-layout-harness>`,
		);
		el.config = CONFIG;
		for (const canvasWidth of [null, 0, -64]) {
			el.canvasWidth = canvasWidth as number;
			await frames(2);
			assert.deepEqual(
				el.result,
				[],
				`canvasWidth ${String(canvasWidth)}: no layout, not "every column collapsed"`,
			);
		}

		el.canvasWidth = 500;
		await frames(2);
		assert.lengthOf(el.result, 3, 'a measured canvas lays every column out');
		for (const width of el.result) {
			assert.isAbove(width!, 0, 'a fitted width, not a collapsed entry');
		}
	});

	test('a never-measured table shows no phantom collapse anywhere', async () => {
		// 40px wide: `canvasWidth = width - LAYOUT_OFFSET(104)` stays negative
		// for the lifetime of the table — the unmeasured state, held open.
		const errors: unknown[] = [],
			onError = (event: Event): void => {
				errors.push((event as ErrorEvent).error ?? event);
			},
			onRejection = (event: PromiseRejectionEvent): void => {
				errors.push(event.reason);
			};
		window.addEventListener('error', onError);
		window.addEventListener('unhandledrejection', onRejection);
		try {
			const omnitable: OmnitableEl = await setupOmnitableFixture(
					html`
						<cosmoz-omnitable style="width: 40px; height: 400px">
							<cosmoz-omnitable-column
								name="a"
								value-path="a"
								title="A"
							></cosmoz-omnitable-column>
							<cosmoz-omnitable-column
								name="b"
								value-path="b"
								title="B"
							></cosmoz-omnitable-column>
							<cosmoz-omnitable-column
								name="c"
								value-path="c"
								title="C"
							></cosmoz-omnitable-column>
						</cosmoz-omnitable>
					`,
					[
						{ id: 1, a: 'a1', b: 'b1', c: 'c1' },
						{ id: 2, a: 'a2', b: 'b2', c: 'c2' },
					],
				),
				settings = omnitable.shadowRoot.querySelector<HTMLElement>(
					'cosmoz-omnitable-settings',
				)!,
				dropdown =
					settings.shadowRoot.querySelector<HTMLElement>('cosmoz-dropdown')!;

			await waitUntil(
				() => dropdown.shadowRoot.querySelector('#dropdownButton') != null,
				undefined,
				{ timeout: 5000 },
			);
			dropdown.shadowRoot
				.querySelector<HTMLElement>('#dropdownButton')!
				.click();
			await frames(3);

			const settingsUi = settings.shadowRoot.querySelector<HTMLElement>(
				'cosmoz-omnitable-settings-ui',
			)!;
			await waitUntil(
				() =>
					settingsUi.shadowRoot.querySelectorAll('.item input.checkbox')
						.length === 3,
				undefined,
				{ timeout: 5000 },
			);
			const checkboxes = Array.from(
				settingsUi.shadowRoot.querySelectorAll<HTMLInputElement>(
					'.item input.checkbox',
				),
			);
			for (const checkbox of checkboxes) {
				assert.isTrue(
					checkbox.checked,
					'nothing is collapsed while the canvas is unmeasured',
				);
				assert.isFalse(
					checkbox.indeterminate,
					'and nothing phantom-indeterminate',
				);
			}

			const expandToggles = Array.from(
				omnitable.shadowRoot.querySelectorAll<HTMLElement>(
					'.itemRow cosmoz-button.expand',
				),
			);
			assert.isAbove(expandToggles.length, 0, 'precondition: rows rendered');
			for (const toggle of expandToggles) {
				assert.isTrue(
					toggle.hasAttribute('hidden'),
					'no phantom expand line while nothing collapses',
				);
			}
		} finally {
			window.removeEventListener('error', onError);
			window.removeEventListener('unhandledrejection', onRejection);
		}
		assert.deepEqual(errors, [], 'the transient minted no error (settings:83)');
	}).timeout(30000);
});
