import { assert, html, nextFrame } from '@open-wc/testing';

import {
	ignoreResizeObserverLoopErrors,
	rowVisible,
	setupOmnitableFixture,
} from './helpers/utils';

import '../src/cosmoz-omnitable-columns.ts';
import '../src/cosmoz-omnitable.js';
import '../src/grouped-list/index';
import { getItemGroup } from '../src/grouped-list/utils';
import { getItemIndex } from '../src/lib/utils';
import { onItemChange } from '../src/lib/utils-data';

interface NameItem {
	id: number;
	name: string;
	items?: NameItem[];
	[key: string]: unknown;
}

interface ChangeDetail {
	item: NameItem;
	newItem: NameItem;
	valuePath?: unknown;
	value: unknown;
	oldValue: unknown;
	column: HTMLElement;
}

interface ClickDetail {
	item: NameItem;
	index: number;
}

interface OmnitableEl extends HTMLElement {
	data: NameItem[];
	sortedFilteredGroupedItems: NameItem[];
	setSortOn(name?: string): void;
	setDescending(value?: boolean): void;
	setFilterState(name: string, state: unknown): void;
}

interface GroupedListEl extends HTMLElement {
	toggleFold(group: NameItem, folded?: boolean): unknown;
}

interface RowEl extends HTMLElement {
	dataItem: NameItem;
	dataIndex: number;
}

interface EditInput extends HTMLElement {
	value: string;
}

const isOmnitable = (el: unknown): el is OmnitableEl =>
		el instanceof HTMLElement,
	editableFixture = html`
		<cosmoz-omnitable .resizeSpeedFactor=${1}>
			<cosmoz-omnitable-column
				name="edit"
				value-path="name"
				editable
			></cosmoz-omnitable-column>
			<cosmoz-omnitable-column
				name="sib"
				value-path="name"
			></cosmoz-omnitable-column>
		</cosmoz-omnitable>
	`,
	plainFixture = html`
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
	groupedFixture = html`
		<cosmoz-omnitable .resizeSpeedFactor=${1} group-on="grp">
			<cosmoz-omnitable-column
				name="grp"
				value-path="grp"
			></cosmoz-omnitable-column>
			<cosmoz-omnitable-column
				name="name"
				value-path="name"
				sort-on="name"
			></cosmoz-omnitable-column>
		</cosmoz-omnitable>
	`,
	mount = async (
		template: ReturnType<typeof html>,
		data: NameItem[],
	): Promise<OmnitableEl> => {
		const omnitable = await setupOmnitableFixture(template, data);
		await rowVisible();
		if (!isOmnitable(omnitable)) {
			throw new Error('the fixture did not produce an omnitable');
		}
		return omnitable;
	},
	captureChanges = (omnitable: OmnitableEl): ChangeDetail[] => {
		const changes: ChangeDetail[] = [];
		omnitable.addEventListener('column-item-changed', (event) => {
			if (!(event instanceof CustomEvent)) {
				return;
			}
			changes.push(event.detail);
		});
		return changes;
	},
	editCell = async (omnitable: OmnitableEl, value: string) => {
		const input = omnitable.shadowRoot!.querySelector<EditInput>(
			'.itemRow-cell[name="edit"] cosmoz-input',
		)!;
		input.value = value;
		input.dispatchEvent(new Event('change'));
		await nextFrame();
	},
	keysOf = (items: NameItem[]) => items.map((item) => Reflect.ownKeys(item));

ignoreResizeObserverLoopErrors(setup, teardown);

suite('immutable editing', () => {
	test('a cell edit refreshes the sibling cell on the same value path (S3.b4)', async () => {
		const data: NameItem[] = [{ id: 1, name: 'Alice' }],
			omnitable = await mount(editableFixture, data),
			changes = captureChanges(omnitable),
			siblingCell = () =>
				omnitable
					.shadowRoot!.querySelector('.itemRow-cell[name="sib"]')!
					.textContent!.trim();

		assert.equal(siblingCell(), 'Alice');

		await editCell(omnitable, 'EDITED');

		assert.equal(changes.length, 1);
		assert.equal(
			siblingCell(),
			'EDITED',
			'the sibling cell on the same value-path must not stay stale',
		);
	});

	test('a cell edit never moves the application item', async () => {
		const data: NameItem[] = [{ id: 1, name: 'Alice' }],
			original = data[0],
			omnitable = await mount(editableFixture, data),
			changes = captureChanges(omnitable);

		await editCell(omnitable, 'EDITED');

		const change = changes[0];
		assert.strictEqual(change.item, original, 'identity of the old item kept');
		assert.deepEqual(
			original,
			{ id: 1, name: 'Alice' },
			'the application item is unchanged',
		);
		assert.notStrictEqual(change.newItem, original);
		assert.deepEqual(change.newItem, { id: 1, name: 'EDITED' });
		// fields of the payload kept from the old contract
		assert.equal(change.valuePath, 'name');
		assert.equal(change.value, 'EDITED');
		assert.equal(change.oldValue, 'Alice');
		assert.strictEqual(
			change.column,
			omnitable.querySelector('cosmoz-omnitable-column'),
		);
	});

	test('the change is a copy-on-write along the value path', () => {
		const host = document.createElement('div'),
			shared = { tag: 'shared' },
			item: NameItem = {
				id: 7,
				name: 'Alice',
				address: { street: 'Main' },
				shared,
			},
			newItem = onItemChange(
				host,
				{ valuePath: 'address.street' },
				item,
				'Broad',
			);

		assert.notStrictEqual(newItem, item);
		assert.deepEqual(
			item,
			{ id: 7, name: 'Alice', address: { street: 'Main' }, shared },
			'the source item graph is untouched',
		);
		assert.deepEqual(newItem, {
			id: 7,
			name: 'Alice',
			address: { street: 'Broad' },
			shared,
		});
		assert.notStrictEqual(
			newItem.address,
			item.address,
			'the container on the path is cloned once',
		);
		assert.strictEqual(
			newItem.shared,
			shared,
			'off-path references are shared',
		);
	});

	test('processing leaves application items untouched', async () => {
		const data: NameItem[] = [
				{ id: 1, name: 'a', grp: 'x' },
				{ id: 2, name: 'b', grp: 'x' },
				{ id: 3, name: 'c', grp: 'y' },
			],
			copies = data.map((item) => ({ ...item })),
			keys = keysOf(data),
			omnitable = await mount(groupedFixture, data),
			groupedList = omnitable.shadowRoot!.querySelector<GroupedListEl>(
				'cosmoz-grouped-list',
			)!;

		const groups = omnitable.sortedFilteredGroupedItems;
		groupedList.toggleFold(groups[0], true);
		await nextFrame();
		groupedList.toggleFold(groups[0], false);
		await nextFrame();

		data.forEach((item, i) => {
			assert.deepEqual(
				Object.getOwnPropertySymbols(item),
				[],
				'no symbol links written on user items',
			);
			assert.deepEqual(Reflect.ownKeys(item), keys[i], 'no new fields');
			assert.deepEqual(item, copies[i], 'content intact');
		});
		assert.include(getItemGroup(data[0])!.items!, data[0]);
		assert.include(getItemGroup(data[2])!.items!, data[2]);
	});

	test('getItemIndex tracks sorting, filtering and reordering', async () => {
		const data: NameItem[] = [
				{ id: 3, name: 'c' },
				{ id: 1, name: 'a' },
				{ id: 2, name: 'b' },
			],
			omnitable = await mount(plainFixture, data),
			assertIndices = () =>
				omnitable.sortedFilteredGroupedItems.forEach((item, i) =>
					assert.equal(getItemIndex(item), i),
				);

		assertIndices();

		omnitable.setSortOn('name');
		await nextFrame();
		assert.deepEqual(
			omnitable.sortedFilteredGroupedItems.map((item) => item.name),
			['a', 'b', 'c'],
		);
		assertIndices();

		omnitable.setDescending(true);
		await nextFrame();
		assert.deepEqual(
			omnitable.sortedFilteredGroupedItems.map((item) => item.name),
			['c', 'b', 'a'],
		);
		assertIndices();

		omnitable.setFilterState('name', { filter: 'b' });
		await nextFrame();
		assert.deepEqual(
			omnitable.sortedFilteredGroupedItems.map((item) => item.name),
			['b'],
		);
		assertIndices();
	});

	test('omnitable-item-click reports the index read at click time', async () => {
		const data: NameItem[] = [
				{ id: 3, name: 'c' },
				{ id: 1, name: 'a' },
				{ id: 2, name: 'b' },
			],
			omnitable = await mount(plainFixture, data),
			clicks: ClickDetail[] = [];
		omnitable.addEventListener('omnitable-item-click', (event) => {
			if (!(event instanceof CustomEvent)) {
				return;
			}
			clicks.push(event.detail);
		});

		omnitable.setSortOn('name');
		await nextFrame();
		const rows = Array.from(
			omnitable.shadowRoot!.querySelectorAll<RowEl>('.itemRow'),
		);

		rows[0].click();
		assert.strictEqual(clicks[0].item, omnitable.sortedFilteredGroupedItems[0]);
		assert.equal(clicks[0].index, 0);

		// a render-frozen index must not leak into the event (S3.b3)
		rows[2].dataIndex = 999;
		rows[2].click();
		assert.strictEqual(clicks[1].item, omnitable.sortedFilteredGroupedItems[2]);
		assert.equal(clicks[1].index, 2);
	});
});
