import { assert, fixture, html, nextFrame, waitUntil } from '@open-wc/testing';
import { spy as sinonSpy } from 'sinon';

import {
	ignoreResizeObserverLoopErrors,
	rowVisible,
	setupOmnitableFixture,
} from './helpers/utils';

import '../src/cosmoz-omnitable-columns.ts';
import '../src/cosmoz-omnitable.js';
import '../src/grouped-list/index';
import type { RenderItemParams } from '../src/grouped-list/use-cosmoz-grouped-list';
import { getItemIndex } from '../src/lib/utils';

interface RowItem {
	id: number;
	name: string;
	[key: string]: unknown;
}

interface GroupedListEl extends HTMLElement {
	data: RowItem[];
	selectedItems: RowItem[];
	renderItem: (
		item: RowItem,
		index: number,
		params: RenderItemParams,
	) => unknown;
	select(item: RowItem): void;
	deselect(item: RowItem): void;
	selectAll(): void;
	isItemSelected(item: RowItem): boolean;
	toggleSelectTo(item: RowItem, selected?: boolean): void;
}

interface RowEl extends HTMLElement {
	item: RowItem;
	rev: unknown;
}

interface ItemRowEl extends HTMLElement {
	dataItem: RowItem;
	dataIndex: number;
}

interface OmnitableEl extends HTMLElement {
	data: RowItem[];
	setSortOn(name?: string): void;
	rowPartFn?: (item: RowItem, index: number) => string | undefined;
}

interface ClickDetail {
	item: RowItem;
	index: number;
}

const isOmnitable = (el: unknown): el is OmnitableEl =>
	el instanceof HTMLElement;

ignoreResizeObserverLoopErrors(setup, teardown);

const rowsOf = (outer: HTMLElement) =>
		Array.from(outer.querySelectorAll<RowEl>('cosmoz-grouped-list-row')),
	itemRowsOf = (omnitable: OmnitableEl) =>
		Array.from(omnitable.shadowRoot!.querySelectorAll<ItemRowEl>('.itemRow')),
	frames = async (n = 2) => {
		for (let i = 0; i < n; i++) await nextFrame();
	},
	renderCounter = () => {
		const calls = new Map<number, number>();
		return {
			count: (item: RowItem) => {
				calls.set(item.id, (calls.get(item.id) ?? 0) + 1);
			},
			of: (item: RowItem) => calls.get(item.id) ?? 0,
			total: () => [...calls.values()].reduce((sum, n) => sum + n, 0),
			reset: () => {
				calls.clear();
			},
		};
	},
	mountList = async (
		items: RowItem[],
		renderItem: (
			item: RowItem,
			index: number,
			params: RenderItemParams,
		) => unknown,
		height = 200,
	): Promise<{ outer: HTMLElement; list: GroupedListEl }> => {
		const outer = await fixture<HTMLElement>(html`
			<div style="width: 400px; height: ${height}px; overflow: auto">
				<cosmoz-grouped-list
					.data=${items}
					.renderItem=${renderItem}
				></cosmoz-grouped-list>
			</div>
		`);
		await waitUntil(() => rowsOf(outer).length > 0);
		await frames();
		return {
			outer,
			list: outer.querySelector<GroupedListEl>('cosmoz-grouped-list')!,
		};
	},
	mountOmnitable = async (data: RowItem[]): Promise<OmnitableEl> => {
		const omnitable = await setupOmnitableFixture(
			html`
				<cosmoz-omnitable .resizeSpeedFactor=${1}>
					<cosmoz-omnitable-column
						name="name"
						value-path="name"
					></cosmoz-omnitable-column>
					<cosmoz-omnitable-column
						name="id"
						value-path="id"
					></cosmoz-omnitable-column>
				</cosmoz-omnitable>
			`,
			data,
		);
		await rowVisible();
		if (!isOmnitable(omnitable)) {
			throw new Error('the fixture did not produce an omnitable');
		}
		return omnitable;
	};

suite('stable row rendering', () => {
	test('selection-refresh-targeted', async () => {
		const items = Array.from({ length: 5000 }, (_, id) => ({
				id,
				name: `row ${id}`,
			})),
			renders = renderCounter(),
			{ outer, list } = await mountList(
				items,
				(item, _index, { selected }: RenderItemParams) => {
					renders.count(item);
					return html`<div class="content" style="height: 40px">
						<input
							class="cb"
							type="checkbox"
							.checked=${selected}
						/>${item.name}
					</div>`;
				},
			),
			checkboxOf = (item: RowItem) =>
				rowsOf(outer)
					.find((row) => row.item === item)
					?.querySelector<HTMLInputElement>('input.cb') ?? null;

		const mounted = rowsOf(outer);
		assert.isAbove(mounted.length, 1, 'a window of rows is mounted');
		assert.isBelow(
			mounted.length,
			100,
			'a window of the 5000 items, not all of them',
		);

		const target = mounted[Math.floor(mounted.length / 2)].item;

		// Baseline inverted (S2:a, S2:c:i): before targeted `.rev`, every check
		// re-rendered all mounted rows (24/24 measured, 0.32 ms per change). The
		// target (S2:c:ii) is exactly the affected row: 1 render, 0.018 ms.
		renders.reset();
		list.select(target);
		await frames();
		assert.equal(renders.of(target), 1, 'the affected row re-renders once');
		assert.equal(renders.total(), 1, 'no other mounted row re-renders');
		assert.isTrue(checkboxOf(target)!.checked, 'its checkbox is fresh');

		renders.reset();
		list.deselect(target);
		await frames();
		assert.equal(renders.of(target), 1, 'deselect re-renders the row once');
		assert.equal(renders.total(), 1, 'and only that row');
		assert.isFalse(checkboxOf(target)!.checked, 'its checkbox is fresh');

		renders.reset();
		list.selectAll();
		await frames();
		const stillMounted = rowsOf(outer);
		assert.equal(stillMounted.length, mounted.length, 'row count unchanged');
		assert.equal(
			renders.total(),
			stillMounted.length,
			'selectAll re-renders every mounted row exactly once',
		);
		stillMounted.forEach((row) =>
			assert.equal(renders.of(row.item), 1, 'each mounted row renders once'),
		);
		assert.isTrue(checkboxOf(target)!.checked);

		// re-setting the same `.rev` identity renders nothing (pion's `===` guard)
		renders.reset();
		const bumped = rowsOf(outer)[0],
			sameRev = bumped.rev;
		bumped.rev = sameRev;
		await frames();
		assert.equal(renders.total(), 0, 'the same .rev identity renders nothing');
	});

	test('toggle-after-selectall', async () => {
		const items = Array.from({ length: 10 }, (_, id) => ({
				id,
				name: `row ${id}`,
			})),
			toggles = new Map<number, (selected?: boolean) => void>(),
			{ outer, list } = await mountList(
				items,
				(item, _index, { toggleSelect }: RenderItemParams) => {
					toggles.set(item.id, toggleSelect);
					return html`<div class="content" style="height: 40px">
						${item.name}
					</div>`;
				},
				400,
			);
		await waitUntil(() => rowsOf(outer).length === items.length);

		// the toggle the row was rendered with — a long-lived closure (A5.2)
		const heldToggle = toggles.get(items[0].id)!;

		list.selectAll();
		await frames();
		assert.isTrue(
			list.isItemSelected(items[0]),
			'selected after the external selectAll',
		);

		// S3.b1: the direction must be read at call time, or the click is a
		// silent no-op select on an already selected item
		heldToggle();
		await frames();
		assert.isFalse(list.isItemSelected(items[0]), 'the toggle deselects');

		heldToggle();
		await frames();
		assert.isTrue(
			list.isItemSelected(items[0]),
			'and selects again — the direction is decided at call',
		);
	});

	test('shift-range-uses-current-flatdata', async () => {
		const items = Array.from({ length: 10 }, (_, id) => ({
				id,
				name: `row ${id}`,
			})),
			{ outer, list } = await mountList(
				items,
				(item) =>
					html`<div class="content" style="height: 40px">${item.name}</div>`,
				400,
			);
		await waitUntil(() => rowsOf(outer).length === items.length);

		list.select(items[0]); // range anchor
		await frames();
		// the range handler the rows were rendered with (A5.2)
		const heldRange = list.toggleSelectTo;

		// a filter leaves 8 of the 10 items in view (ids 2 and 3 drop out)
		list.data = items.filter((item) => item.id !== 2 && item.id !== 3);
		await waitUntil(() => rowsOf(outer).length === 8);
		await frames();

		heldRange(items[5], true);
		await frames();

		const selected = list.selectedItems;
		assert.isArray(selected, 'the range committed an array');
		assert.lengthOf(
			selected,
			4,
			'range 0→5 runs over the CURRENT view = ids 0,1,4,5 (S3.b2: 6 with stale flatData)',
		);
		selected.forEach((item) =>
			assert.include(
				list.data,
				item,
				'no item outside the current view is selected',
			),
		);
		assert.notInclude(selected, items[2]);
		assert.notInclude(selected, items[3]);
	});

	test('event-index-read-at-call', async () => {
		const data: RowItem[] = [
				{ id: 3, name: 'c' },
				{ id: 1, name: 'a' },
				{ id: 2, name: 'b' },
			],
			omnitable = await mountOmnitable(data),
			clicks: ClickDetail[] = [];
		omnitable.addEventListener('omnitable-item-click', (event) => {
			if (!(event instanceof CustomEvent)) {
				return;
			}
			clicks.push(event.detail);
		});

		// rows render with the unsorted order: `a` sits at render index 1
		assert.equal(
			itemRowsOf(omnitable).find((row) => row.dataItem === data[1])!.dataIndex,
			1,
		);

		omnitable.setSortOn('name'); // reorder: a, b, c — `a` moves to index 0
		await nextFrame();
		assert.equal(
			getItemIndex(data[1]),
			0,
			'the side table knows the new order',
		);

		const rowOfA = itemRowsOf(omnitable).find(
			(row) => row.dataItem === data[1],
		)!;
		// a row that has not re-rendered since the reorder still carries its
		// render-time index (S3.b3); the event must never read it
		rowOfA.dataIndex = 1;
		rowOfA.click();

		assert.strictEqual(clicks[0].item, data[1]);
		assert.equal(
			clicks[0].index,
			0,
			'the current index, not the render-time one',
		);
	});

	test('invalidation-scopes-to-current-list', async () => {
		const inner: RowItem[] = Array.from({ length: 3 }, (_, id) => ({
				id,
				name: `inner ${id}`,
			})),
			items = Array.from({ length: 20 }, (_, id) => ({
				id,
				name: `row ${id}`,
			})),
			renders = renderCounter(),
			{ outer, list } = await mountList(items, (item) => {
				renders.count(item);
				return html`<div class="content" style="height: 120px">
					${item.name}
					${
						item.id === 0
							? html`<cosmoz-grouped-list
									.data=${inner}
									.renderItem=${(innerItem: RowItem) =>
										html`<div class="content" style="height: 20px">
											${innerItem.name}
										</div>`}
								></cosmoz-grouped-list>`
							: ''
					}
				</div>`;
			}),
			// a nested list renders its rows in this list's light DOM (gotcha #2)
			nested = () => rowsOf(outer).filter((row) => inner.includes(row.item)),
			mounted = () => rowsOf(outer).filter((row) => !inner.includes(row.item));

		await waitUntil(() => nested().length > 0 && mounted().length > 1);
		const nestedRevs = nested().map((row) => row.rev);

		renders.reset();
		list.selectAll();
		await frames();

		assert.equal(
			renders.total(),
			mounted().length,
			'only this list re-renders its own rows',
		);
		mounted().forEach((row) =>
			assert.equal(renders.of(row.item), 1, 'each of its rows renders once'),
		);
		nested().forEach((row, i) =>
			assert.strictEqual(
				row.rev,
				nestedRevs[i],
				'a nested row keeps its rev — foreign changes never bump it',
			),
		);
	});

	test('shift-range-resolves-a-dead-endpoint-by-key', async () => {
		const items = Array.from({ length: 10 }, (_, id) => ({
				id,
				name: `row ${id}`,
			})),
			{ outer, list } = await mountList(
				items,
				(item) =>
					html`<div class="content" style="height: 40px">${item.name}</div>`,
				400,
			);
		await waitUntil(() => rowsOf(outer).length === items.length);

		// an immutable refresh: every ref dies, the ids survive
		const refreshed = items.map((item) => ({ ...item, name: `v2 ${item.id}` }));
		list.data = refreshed;
		await waitUntil(() =>
			rowsOf(outer).some((row) => row.item === refreshed[0]),
		);
		await frames();

		// the anchor is live; the endpoint is the dead ref a stale row
		// captured before the refresh (S4.c). `flatData.indexOf` on it
		// collapsed the span to a no-op (1 selected instead of 6).
		list.select(refreshed[0]);
		await frames();
		const heldRange = list.toggleSelectTo;
		heldRange(items[5], true);
		await frames();

		const selected = list.selectedItems;
		assert.deepEqual(
			selected,
			refreshed.slice(0, 6),
			'the span runs 0→5 over the current view — the endpoint resolved key → ref at call',
		);
		assert.deepEqual(
			selected.filter((item) => !refreshed.includes(item)),
			[],
			'0 orphans in the selection',
		);
	});

	test('render-item-identity-rerenders-mounted-rows-once', async () => {
		const items = Array.from({ length: 20 }, (_, id) => ({
				id,
				name: `row ${id}`,
			})),
			rendererA = sinonSpy(
				(item: RowItem) =>
					html`<div class="content" style="height: 40px">A ${item.name}</div>`,
			),
			rendererB = sinonSpy(
				(item: RowItem) =>
					html`<div class="content" style="height: 40px">B ${item.name}</div>`,
			),
			{ outer, list } = await mountList(items, rendererA),
			before = rowsOf(outer).length;

		rendererA.resetHistory();
		list.renderItem = rendererB; // new identity — an intentional full refresh
		await frames();

		assert.equal(rowsOf(outer).length, before, 'row count unchanged');
		assert.equal(
			rendererB.callCount,
			before,
			'every mounted row re-renders exactly once',
		);
		assert.include(outer.textContent!, 'B row 0', 'rows show the new renderer');
		assert.equal(rendererA.callCount, 0, 'the old renderer is not invoked');
	});

	test('rowPartFn-change-restamps-parts', async () => {
		// `rowPartFn` stamps the row's `part` string and is read live at
		// render: without the wrapper dependency (or a `.rev` channel) a
		// runtime identity change left every mounted row wearing the old part.
		const omnitable = await mountOmnitable([
				{ id: 1, name: 'a' },
				{ id: 2, name: 'b' },
			]),
			parts = (): (string | null)[] =>
				itemRowsOf(omnitable).map((row) => row.getAttribute('part')),
			rowsBefore = itemRowsOf(omnitable);

		omnitable.rowPartFn = () => 'part-a';
		await frames();
		assert.isTrue(
			parts().every((part) => (part ?? '').includes('part-a')),
			'a runtime rowPartFn change re-stamps the mounted rows',
		);

		omnitable.rowPartFn = () => 'part-b';
		await frames();
		assert.isTrue(
			parts().every((part) => (part ?? '').includes('part-b')),
			'and every following change does',
		);
		assert.deepEqual(
			itemRowsOf(omnitable),
			rowsBefore,
			'same row elements — re-stamping is a re-render, never a rebuild',
		);
	});
});
