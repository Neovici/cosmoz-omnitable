import { assert, fixture, html, nextFrame, waitUntil } from '@open-wc/testing';

import '../src/grouped-list/index';

/**
 * S4.c (spec §6.4 R2.c): the frozen row under focus keeps a dead binding —
 * but its commit must land on the LIVE item (key → ref at call, `liveKeys`
 * gate), never on the orphan the render closure captured. The measured
 * counterexample: `freeze` + captured handlers = orphans in `selectedItems`.
 */

interface RowItem {
	id: number;
	label: string;
	[key: string]: unknown;
}

interface RenderParams {
	selected: boolean;
	toggleSelect: (selected?: boolean) => void;
}

interface ListEl extends HTMLElement {
	data: RowItem[];
	selectedItems: RowItem[];
}

interface RowEl extends HTMLElement {
	item?: RowItem;
}

const rowsOf = (root: ParentNode): RowEl[] =>
	Array.from(root.querySelectorAll<RowEl>('cosmoz-grouped-list-row'));

const makeItems = (count: number, prefix: string, offset = 0): RowItem[] =>
	Array.from({ length: count }, (_, i) => ({
		id: i + offset,
		label: `${prefix} ${i + offset}`,
	}));

const renderItem = (
	item: RowItem,
	_index: number,
	params: RenderParams,
) => html`
	<div class="content" data-label=${item.label} style="height:40px">
		<input class="focusme" />
		<button class="toggle" @click=${() => params.toggleSelect()}>toggle</button>
		<span class="label">${item.label}</span>
	</div>
`;

const listFixture = async (data: RowItem[]): Promise<ListEl> => {
	const outer = await fixture<HTMLElement>(html`
		<div style="width:400px;height:200px;overflow:auto">
			<cosmoz-grouped-list
				.data=${data}
				.renderItem=${renderItem}
				.renderGroup=${() => html`<div style="height:40px">group</div>`}
			></cosmoz-grouped-list>
		</div>
	`);
	await waitUntil(() => rowsOf(outer).length > 0);
	await nextFrame();
	await nextFrame();
	return outer.querySelector<ListEl>('cosmoz-grouped-list')!;
};

/** The row showing `id`, with its focusable and toggle. */
const rowParts = (list: ListEl, id: number) => {
	const row = rowsOf(list).find((candidate) => candidate.item?.id === id)!;
	return {
		row,
		input: row.querySelector<HTMLInputElement>('input.focusme')!,
		toggle: row.querySelector<HTMLButtonElement>('button.toggle')!,
	};
};

suite('frozen-row commits land on live items (S4.c)', () => {
	test('a toggle on the frozen row selects the live ref, never the orphan', async () => {
		const v1 = makeItems(30, 'v1'),
			list = await listFixture(v1),
			{ row, input, toggle } = rowParts(list, 5);
		input.focus();
		assert.isTrue(
			row.matches(':focus-within'),
			'precondition: the row is pinned by focus',
		);

		// Immutable refresh where every ref dies — id 5 survives as a new
		// object, so the frozen binding is dead but its key is live.
		const v2 = makeItems(30, 'v2');
		list.data = v2;
		await nextFrame();
		await nextFrame();

		assert.isTrue(
			row.hasAttribute('data-stale-item'),
			'the frozen row is stale-marked (F7)',
		);
		assert.include(
			row.textContent ?? '',
			'v1 5',
			'and still shows the dead binding',
		);

		toggle.click();
		await nextFrame();
		await nextFrame();

		const selected = list.selectedItems;
		assert.deepEqual(
			selected,
			[v2[5]],
			'the commit goes to the live item (key → ref at call)',
		);
		assert.deepEqual(
			selected.filter((item) => !v2.includes(item)),
			[],
			'0 orphans in the selection',
		);
	}).timeout(30000);

	test('a toggle on a dead key is abandoned by the liveKeys gate', async () => {
		const v1 = makeItems(30, 'v1'),
			list = await listFixture(v1),
			{ input, toggle } = rowParts(list, 5);
		input.focus();

		// The key itself dies: id 5 is absent from the new data.
		const v2 = makeItems(30, 'v2', 30);
		list.data = v2;
		await nextFrame();
		await nextFrame();

		toggle.click();
		await nextFrame();
		await nextFrame();

		assert.deepEqual(
			list.selectedItems,
			[],
			'the commit is abandoned — the key left the data',
		);
	}).timeout(30000);
});
