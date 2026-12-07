import { assert, html, nextFrame, waitUntil } from '@open-wc/testing';

import {
	ignoreResizeObserverLoopErrors,
	setupOmnitableFixture,
} from './helpers/utils';

import '../src/cosmoz-omnitable-columns.ts';
import '../src/cosmoz-omnitable.js';

/**
 * The grouped table x column-set change case the suite was missing: the
 * responsive patch's expand toggle is the item row's own — it mirrors the
 * collapsed set — while the group row's fold toggle shares the class and is
 * no column cell. Hide a column with nothing collapsed and the fold must
 * survive it visibly; re-showing leaves it untouched; a collapse step turns
 * the item toggles on without ever touching the fold.
 */

interface RowItem {
	id: number;
	grp: string;
	[name: string]: unknown;
}

interface OmnitableEl extends HTMLElement {
	shadowRoot: ShadowRoot;
}

interface ColumnsCarrierEl extends HTMLElement {
	columns?: unknown[];
}

const NAMES = ['c0', 'c1', 'c2'];

const makeItems = (count: number): RowItem[] =>
	Array.from({ length: count }, (_, id) => ({
		id,
		grp: `g${id % 3}`,
		...Object.fromEntries(NAMES.map((name) => [name, `${name} ${id}`])),
	}));

const frames = async (n = 3): Promise<void> => {
	for (let i = 0; i < n; i += 1) {
		await nextFrame();
	}
};

ignoreResizeObserverLoopErrors(setup, teardown);

suite('group fold x column-set changes', () => {
	test('a column-set change never hides the group fold toggle', async () => {
		const omnitable: OmnitableEl = await setupOmnitableFixture(
				html`
					<cosmoz-omnitable style="width: 900px; height: 1400px" group-on="grp">
						<cosmoz-omnitable-column
							name="grp"
							value-path="grp"
							title="Group"
						></cosmoz-omnitable-column>
						${NAMES.map(
							(name) =>
								html`<cosmoz-omnitable-column
									name=${name}
									value-path=${name}
									title=${name}
									width="160"
									min-width="80"
									flex="0"
								></cosmoz-omnitable-column>`,
						)}
					</cosmoz-omnitable>
				`,
				makeItems(24),
			),
			groupedList = omnitable.shadowRoot.querySelector<HTMLElement>(
				'cosmoz-grouped-list',
			)!,
			foldToggles = () =>
				Array.from(
					groupedList.querySelectorAll<HTMLElement>(
						'div.groupRow cosmoz-button.expand',
					),
				),
			itemToggles = () =>
				Array.from(
					groupedList.querySelectorAll<HTMLElement>(
						'div.itemRow cosmoz-button.expand',
					),
				),
			itemRowSet = () =>
				groupedList.querySelector<ColumnsCarrierEl>('cosmoz-omnitable-item-row')
					?.columns ?? [],
			collapsed = () =>
				groupedList.querySelector<ColumnsCarrierEl>(
					'cosmoz-omnitable-item-expand',
				)?.columns ?? [],
			hide = (hidden: string[]) => {
				for (const name of NAMES) {
					const column = omnitable.querySelector<HTMLElement>(
						`cosmoz-omnitable-column[name="${name}"]`,
					)!;
					column.hidden = hidden.includes(name);
					// the column mixin emits this on any property change; fired
					// explicitly so the toggle survives accessor quirks
					column.dispatchEvent(
						new CustomEvent('cosmoz-column-prop-changed', { bubbles: true }),
					);
				}
			},
			assertUp = (el: HTMLElement, label: string): void => {
				assert.isAbove(el.offsetHeight, 0, `${label} (offsetHeight > 0)`);
				assert.notEqual(
					getComputedStyle(el).display,
					'none',
					`${label} (display)`,
				);
			};

		await waitUntil(
			() => foldToggles().length >= 3 && itemToggles().length > 0,
			undefined,
			{ timeout: 5000 },
		);
		await frames(5);

		// — baseline: nothing collapsed, the fold is up
		assert.lengthOf(collapsed(), 0, 'precondition: nothing width-collapsed');
		assert.isAtLeast(foldToggles().length, 3, 'one fold toggle per group');
		for (const toggle of foldToggles()) {
			assertUp(toggle, 'precondition: the fold is visible');
		}
		for (const toggle of itemToggles()) {
			assert.isTrue(
				toggle.hasAttribute('hidden'),
				'precondition: the item toggle hides while nothing collapses',
			);
		}
		const baseline = foldToggles().map((toggle) => toggle.offsetHeight),
			setSize = itemRowSet().length;
		// eslint-disable-next-line no-console
		console.log(
			'[group-fold]',
			JSON.stringify({
				foldToggles: foldToggles().length,
				itemToggles: itemToggles().length,
				foldOffsetHeight: baseline[0],
			}),
		);

		// — hide a column with nothing collapsed
		hide(['c2']);
		await waitUntil(() => itemRowSet().length === setSize - 1, undefined, {
			timeout: 5000,
		});
		await frames(5);
		assert.lengthOf(collapsed(), 0, 'still nothing collapsed');
		for (const toggle of foldToggles()) {
			assertUp(
				toggle,
				'the fold toggle survives a column-set change with nothing collapsed',
			);
		}
		assert.deepEqual(
			foldToggles().map((toggle) => toggle.offsetHeight),
			baseline,
			'and is unchanged by it',
		);
		for (const toggle of itemToggles()) {
			assert.isTrue(
				toggle.hasAttribute('hidden'),
				'the item toggle still hides while nothing collapses',
			);
		}

		// — re-show the column
		hide([]);
		await waitUntil(() => itemRowSet().length === setSize, undefined, {
			timeout: 5000,
		});
		await frames(5);
		assert.deepEqual(
			foldToggles().map((toggle) => toggle.offsetHeight),
			baseline,
			're-showing the column leaves the fold toggles unchanged',
		);
		for (const toggle of foldToggles()) {
			assertUp(toggle, 'and visible');
		}

		// — a step with collapsed columns: item toggles on, fold untouched
		omnitable.style.width = '340px';
		await waitUntil(() => collapsed().length > 0, undefined, {
			timeout: 5000,
		});
		await frames(5);
		assert.isAtLeast(collapsed().length, 1, 'the step collapsed columns');
		for (const toggle of foldToggles()) {
			assertUp(toggle, 'the fold toggle survives the collapse');
		}
		for (const toggle of itemToggles()) {
			assert.isFalse(
				toggle.hasAttribute('hidden'),
				'the item toggle shows with collapsed columns',
			);
			assertUp(toggle, 'and is visible');
		}
	}).timeout(30000);
});
