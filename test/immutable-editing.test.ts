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
	compareItemsFn?: (a: NameItem, b: NameItem) => boolean;
	selectItem(item: NameItem): void;
	replaceItem(oldItem: NameItem, newItem: NameItem): void;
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
	chainedFixture = html`
		<cosmoz-omnitable .resizeSpeedFactor=${1}>
			<cosmoz-omnitable-column
				name="editName"
				value-path="name"
				editable
			></cosmoz-omnitable-column>
			<cosmoz-omnitable-column
				name="editTitle"
				value-path="title"
				editable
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
	captureChanges = (omnitable: HTMLElement): ChangeDetail[] => {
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
	rowCheckbox = (omnitable: OmnitableEl): HTMLInputElement =>
		omnitable.shadowRoot!.querySelector<HTMLInputElement>(
			'.itemRow .checkbox',
		)!,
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

	test('two edits in one task chain onto each other (F2)', async () => {
		const data: NameItem[] = [{ id: 1, name: 'Ada', title: 'Countess' }],
			omnitable = await mount(chainedFixture, data),
			changes = captureChanges(omnitable),
			inputOf = (cell: string) =>
				omnitable.shadowRoot!.querySelector<EditInput>(
					`.itemRow-cell[name="${cell}"] cosmoz-input`,
				)!,
			nameInput = inputOf('editName'),
			titleInput = inputOf('editTitle');

		nameInput.value = 'Ada EDITED';
		titleInput.value = 'Countess EDITED';
		// same task: no render between the two commits
		nameInput.dispatchEvent(new Event('change'));
		titleInput.dispatchEvent(new Event('change'));
		await nextFrame();

		assert.equal(changes.length, 2);
		assert.equal(changes[0].newItem.name, 'Ada EDITED');
		assert.equal(
			changes[0].newItem.title,
			'Countess',
			'the first commit lands on the pre-edit item',
		);
		assert.strictEqual(
			changes[1].item,
			changes[0].newItem,
			'the second commit chains off the first',
		);
		assert.equal(
			changes[1].newItem.name,
			'Ada EDITED',
			'the first edit must survive the second commit',
		);
		assert.equal(changes[1].newItem.title, 'Countess EDITED');
	});

	test('applying newItem drops the checkmark with the default comparator (F1)', async () => {
		const data: NameItem[] = [{ id: 1, name: 'Alice' }],
			omnitable = await mount(editableFixture, data),
			changes = captureChanges(omnitable);

		omnitable.selectItem(data[0]);
		await nextFrame();
		assert.isTrue(rowCheckbox(omnitable).checked, 'the row starts checked');

		await editCell(omnitable, 'EDITED');
		omnitable.replaceItem(changes[0].item, changes[0].newItem);
		await nextFrame();
		await nextFrame();

		// real behavior with the default `byReference` comparator: applying
		// `newItem` changes identity, so the edited selected row loses its checkmark
		assert.isFalse(rowCheckbox(omnitable).checked);
	});

	test('an id compareItemsFn keeps the checkmark across edits (F1)', async () => {
		const data: NameItem[] = [{ id: 1, name: 'Alice' }],
			omnitable = await mount(editableFixture, data),
			changes = captureChanges(omnitable);

		omnitable.compareItemsFn = (a, b) => a.id === b.id;
		omnitable.selectItem(data[0]);
		await nextFrame();
		assert.isTrue(rowCheckbox(omnitable).checked, 'the row starts checked');

		await editCell(omnitable, 'EDITED');
		omnitable.replaceItem(changes[0].item, changes[0].newItem);
		await nextFrame();
		await nextFrame();

		assert.isTrue(
			rowCheckbox(omnitable).checked,
			'the existing selection remap preserves the checkmark by id',
		);
	});

	test('getItemIndex is stable across fold/unfold (F3)', async () => {
		const data: NameItem[] = [
				{ id: 1, name: 'a', grp: 'x' },
				{ id: 2, name: 'b', grp: 'x' },
				{ id: 3, name: 'c', grp: 'y' },
			],
			omnitable = await mount(groupedFixture, data),
			groupedList = omnitable.shadowRoot!.querySelector<GroupedListEl>(
				'cosmoz-grouped-list',
			)!,
			indices = () => data.map((item) => getItemIndex(item)),
			before = indices();

		assert.deepEqual(before, [0, 1, 2]);

		groupedList.toggleFold(omnitable.sortedFilteredGroupedItems[0], true);
		await nextFrame();
		assert.deepEqual(
			indices(),
			before,
			'folded-away items keep their index — stale, not absent',
		);

		groupedList.toggleFold(omnitable.sortedFilteredGroupedItems[0], false);
		await nextFrame();
		assert.deepEqual(indices(), before, 'unfolding restores nothing to fix');
	});

	test('the change is a copy that keeps the item prototype (F4)', () => {
		class Person {
			first: string;
			last: string;
			constructor(first: string, last: string) {
				this.first = first;
				this.last = last;
			}
			get fullName(): string {
				return `${this.first} ${this.last}`;
			}
		}
		const host = document.createElement('div'),
			item = new Person('Ada', 'Lovelace'),
			newItem = onItemChange(host, { valuePath: 'first' }, item, 'EDITED');

		assert.instanceOf(newItem, Person, 'class items stay class instances');
		assert.equal(
			newItem.fullName,
			'EDITED Lovelace',
			'prototype getters keep working',
		);
		assert.equal(item.first, 'Ada', 'the source instance is untouched');
		assert.equal(item.fullName, 'Ada Lovelace');
	});

	test('a write that cannot land returns the same item (F4)', () => {
		const host = document.createElement('div'),
			item: NameItem = { id: 7, name: 'Alice' },
			changes = captureChanges(host);

		// Polymer's `set` cannot reach `address.street` without an `address`
		const newItem = onItemChange(
			host,
			{ valuePath: 'address.street' },
			item,
			'Broad',
		);

		assert.strictEqual(
			newItem,
			item,
			'no copy for a value that stays identical',
		);
		assert.deepEqual(item, { id: 7, name: 'Alice' }, 'no container invented');
		assert.equal(
			changes.length,
			0,
			'no event, so no rebind for a phantom edit',
		);
	});
});
