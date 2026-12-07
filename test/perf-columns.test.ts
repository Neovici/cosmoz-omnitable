import { assert, html, nextFrame, waitUntil } from '@open-wc/testing';

import {
	ignoreResizeObserverLoopErrors,
	setupOmnitableFixture,
} from './helpers/utils';

import '../src/cosmoz-omnitable-columns.ts';
import '../src/cosmoz-omnitable.js';
import { renderItem as defaultRenderItem } from '../src/lib/render-item';
import type { HostRenderItem } from '../src/lib/types';

/**
 * N7 (spec §5.1/A4): a responsive column-set change is a property update on
 * the mounted rows — 0 rows re-renderized, exactly `rows × Δcolumns × 2` nodes
 * created/destroyed (one keyed cell per row per column), and never the
 * rebuild path. The measured counterexample — the pre-A4 flow re-rendered all
 * 60 rows per change — is kept as documented contrast at the bottom.
 */

interface RowItem {
	id: number;
	[name: string]: unknown;
}

interface ColumnEl extends HTMLElement {
	hidden: boolean;
}

interface RowEl extends HTMLElement {
	item?: RowItem;
	index?: number;
}

interface OmnitableEl extends HTMLElement {
	renderItem: HostRenderItem;
	shadowRoot: ShadowRoot;
}

interface Tally {
	added: number;
	removed: number;
	rowChurn: number;
	patchRecords: number;
}

const NAMES = Array.from({ length: 20 }, (_, i) => `c${i}`);

const makeItems = (count: number): RowItem[] =>
	Array.from({ length: count }, (_, id) => ({
		id,
		...Object.fromEntries(NAMES.map((name) => [name, `${name} ${id}`])),
	}));

/** One node of cell content — the churn cell is exactly `rows × Δ × 2` (div + text). */
const cellOf =
	(name: string) =>
	(_column: unknown, { item }: { item: RowItem }) =>
		item[name];

const frames = async (n = 3): Promise<void> => {
	for (let i = 0; i < n; i += 1) {
		await nextFrame();
	}
};

const renderCounter = () => {
	const calls = new Map<number, number[]>();
	return {
		count: (item: RowItem) => {
			calls.set(item.id, [...(calls.get(item.id) ?? []), performance.now()]);
		},
		of: (item: RowItem) => calls.get(item.id) ?? [],
		total: () => [...calls.values()].reduce((sum, at) => sum + at.length, 0),
		reset: () => {
			calls.clear();
		},
	};
};

/**
 * Content nodes of a churned subtree: the node and everything under it, minus
 * lit's part markers (comment nodes) and formatting whitespace. One keyed cell
 * = its div plus its one content node = exactly 2.
 */
const nodeSize = (node: Node): number => {
	const whitespace =
		node.nodeType === Node.TEXT_NODE && node.textContent!.trim() === '';
	return node.nodeType === Node.COMMENT_NODE || whitespace
		? 0
		: 1 +
				Array.from(node.childNodes).reduce(
					(sum, child) => sum + nodeSize(child),
					0,
				);
};

const tallyOf = (
	target: HTMLElement,
): { tally: Tally; stop: () => void; reset: () => void } => {
	const tally: Tally = {
		added: 0,
		removed: 0,
		rowChurn: 0,
		patchRecords: 0,
	};
	const isRow = (node: Node) =>
		node instanceof Element && node.localName === 'cosmoz-grouped-list-row';
	const observer = new MutationObserver((records) => {
		for (const record of records) {
			if (record.type !== 'childList') {
				tally.patchRecords += 1;
				continue;
			}
			for (const node of Array.from(record.addedNodes)) {
				tally.added += nodeSize(node);
				tally.rowChurn += isRow(node) ? 1 : 0;
			}
			for (const node of Array.from(record.removedNodes)) {
				tally.removed += nodeSize(node);
				tally.rowChurn += isRow(node) ? 1 : 0;
			}
		}
	});
	observer.observe(target, {
		childList: true,
		subtree: true,
		attributes: true,
		characterData: true,
	});
	return {
		tally,
		stop: () => observer.disconnect(),
		reset: () =>
			Object.assign(tally, {
				added: 0,
				removed: 0,
				rowChurn: 0,
				patchRecords: 0,
			}),
	};
};

const columnsRoute = async () => {
	const renders = renderCounter(),
		renderItem: HostRenderItem = (item, index, params) => {
			renders.count(item as RowItem);
			return defaultRenderItem(item, index, params);
		},
		omnitable = (await setupOmnitableFixture(
			html`
				<cosmoz-omnitable
					style="width: 1700px; height: 1100px"
					.renderItem=${renderItem}
				>
					${NAMES.map(
						(name) =>
							html`<cosmoz-omnitable-column
								name=${name}
								value-path=${name}
								title=${name}
								.renderCell=${cellOf(name)}
							></cosmoz-omnitable-column>`,
					)}
				</cosmoz-omnitable>
			`,
			makeItems(60),
		)) as OmnitableEl,
		groupedList = omnitable.shadowRoot.querySelector<HTMLElement>(
			'cosmoz-grouped-list',
		)!,
		rows = () =>
			Array.from(
				groupedList.querySelectorAll<RowEl>('cosmoz-grouped-list-row'),
			),
		hide = (names: string[]) => {
			for (const name of NAMES) {
				const column = omnitable.querySelector<ColumnEl>(
					`cosmoz-omnitable-column[name="${name}"]`,
				)!;
				column.hidden = names.includes(name);
				// the column mixin emits this on any property change; fired
				// explicitly so the toggle survives accessor quirks
				column.dispatchEvent(
					new CustomEvent('cosmoz-column-prop-changed', { bubbles: true }),
				);
			}
		};
	await waitUntil(() => rows().length > 0);
	await frames(4);
	return { omnitable, renders, rows, hide, groupedList };
};

ignoreResizeObserverLoopErrors(setup, teardown);

suite('column-set changes (N7)', () => {
	test('±1/±3 columns patch one cell per row — 0 re-renders, rows×Δ×2 nodes', async () => {
		const route = await columnsRoute(),
			before = route.rows(),
			mounted = before.length,
			cells = () => route.rows()[0].querySelectorAll('.cell').length,
			watch = tallyOf(route.groupedList);
		assert.equal(mounted, 60, 'precondition: the harness mounts all 60 rows');
		assert.equal(cells(), 20, 'precondition: 20 cells per row');
		assert.isTrue(
			route
				.rows()[0]
				.querySelector('cosmoz-button.expand')!
				.hasAttribute('hidden'),
			'precondition: no column collapsed — only the cell set churns here',
		);

		const step = async (hidden: string[]) => {
			watch.reset();
			route.renders.reset();
			route.hide(hidden);
			await frames(4);
			return watch.tally;
		};

		// ±1 out and back
		let churn = await step(['c19']);
		assert.equal(route.renders.total(), 0, '0 rows re-renderized (−1 column)');
		assert.equal(churn.removed, mounted * 1 * 2, 'one cell (2 nodes) per row');
		assert.equal(churn.added, 0, 'and nothing else is created');
		assert.equal(cells(), 19, 'the keyed repeat dropped exactly the cell');

		churn = await step([]);
		assert.equal(route.renders.total(), 0, '0 rows re-renderized (+1 column)');
		assert.equal(churn.added, mounted * 1 * 2, 'one cell (2 nodes) per row');
		assert.equal(churn.removed, 0, 'and nothing else is destroyed');
		assert.equal(cells(), 20, 'the keyed repeat added exactly the cell');

		// ±3 out and back
		churn = await step(['c17', 'c18', 'c19']);
		assert.equal(route.renders.total(), 0, '0 rows re-renderized (−3 columns)');
		assert.equal(churn.removed, mounted * 3 * 2, '3 cells (6 nodes) per row');
		assert.equal(churn.added, 0, 'and nothing else is created');

		churn = await step([]);
		assert.equal(route.renders.total(), 0, '0 rows re-renderized (+3 columns)');
		assert.equal(churn.added, mounted * 3 * 2, '3 cells (6 nodes) per row');
		assert.equal(cells(), 20, 'back to the full row');

		// the forbidden path: a rebuild would churn whole rows and far more —
		// the delta above stays exact only while the rows themselves survive
		assert.equal(watch.tally.rowChurn, 0, '0 row elements created/destroyed');
		assert.isTrue(
			route.rows().every((row, i) => row === before[i]),
			'the same row elements, patched in place — never rebuilt',
		);
	}).timeout(30000);

	test('contrast: a renderer identity change re-renders every mounted row once', async () => {
		// the pre-A4 flow: a column change minted a fresh `renderItem`
		// closure and every mounted row re-rendered (60/60 measured in
		// 04-perf.md Q3c). The identity channel still works — and still
		// costs a full row render per row.
		const route = await columnsRoute(),
			before = route.rows(),
			mounted = before.length,
			fresh: HostRenderItem = (item, index, params) => {
				route.renders.count(item as RowItem);
				return defaultRenderItem(item, index, params);
			};
		route.renders.reset();
		route.omnitable.renderItem = fresh;
		await frames(4);
		assert.equal(
			route.renders.total(),
			mounted,
			'every mounted row re-renders exactly once on a renderer identity change',
		);
		assert.lengthOf(route.rows(), mounted, 'row count unchanged — no rebuild');
	}).timeout(30000);

	test('a column change re-measuring rows above the window moves scrollTop exactly one delta', async () => {
		// The reviewer's #1276 question, mirrored from heights-live's
		// `aboveWindowGrowth`: row 7 sits in the overhang above the window and
		// grows 40 → 440 px when the column set changes (a custom row has no
		// column targets, so the set change re-renders it and the height rides
		// the real measure pipeline: RO → collect → flush → N6).
		const renders = renderCounter(),
			renderItem: HostRenderItem = (item, index, params) => {
				renders.count(item as RowItem);
				const grown = (item as RowItem).id === 7 && params.columns.length < 20;
				return html`<div style="height: ${grown ? 440 : 40}px">
					${(item as RowItem).id}
				</div>`;
			},
			omnitable = (await setupOmnitableFixture(
				html`
					<cosmoz-omnitable
						style="width: 900px; height: 480px"
						.renderItem=${renderItem}
					>
						${NAMES.map(
							(name) =>
								html`<cosmoz-omnitable-column
									name=${name}
									value-path=${name}
									title=${name}
									.renderCell=${cellOf(name)}
								></cosmoz-omnitable-column>`,
						)}
					</cosmoz-omnitable>
				`,
				makeItems(60),
			)) as OmnitableEl,
			groupedList = omnitable.shadowRoot.querySelector<HTMLElement>(
				'cosmoz-grouped-list',
			)!,
			scroller = omnitable.shadowRoot.querySelector<HTMLElement>('#scroller')!,
			rowAt = (index: number): RowEl =>
				Array.from(
					groupedList.querySelectorAll<RowEl>('cosmoz-grouped-list-row'),
				).find((row) => row.index === index)!;
		await waitUntil(() => rowAt(0) !== undefined);
		await frames(4);

		scroller.scrollTop = 400;
		await frames(4);
		const anchorRow = rowAt(10),
			beforeScroll = scroller.scrollTop,
			beforeTop = anchorRow.getBoundingClientRect().top;

		// one column out — row 7 (overhang above the window) grows by 400 px
		const column = omnitable.querySelector<ColumnEl>(
			'cosmoz-omnitable-column[name="c19"]',
		)!;
		column.hidden = true;
		column.dispatchEvent(
			new CustomEvent('cosmoz-column-prop-changed', { bubbles: true }),
		);
		await frames(6);

		const scrollDelta = scroller.scrollTop - beforeScroll,
			anchorShiftTopPx = rowAt(10).getBoundingClientRect().top - beforeTop;
		// eslint-disable-next-line no-console
		console.log(
			'[anchor-stability]',
			JSON.stringify({ measure: 'columns', scrollDelta, anchorShiftTopPx }),
		);
		assert.closeTo(
			scrollDelta,
			400,
			0.5,
			'scrollTop moves exactly the 400 px delta — one N6 compensation',
		);
		assert.closeTo(
			anchorShiftTopPx,
			0,
			0.5,
			'anchorShiftTopPx === 0 — the threshold row holds its viewport position',
		);
	}).timeout(30000);
});
