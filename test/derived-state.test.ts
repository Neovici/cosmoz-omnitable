import { assert, fixture, html, waitUntil } from '@open-wc/testing';

import {
	DerivedStateStore,
	flipAllChange,
	itemKey,
	type StateChange,
} from '../src/grouped-list/derived-state';
import type {
	RenderGroupParams,
	RenderItemParams,
} from '../src/grouped-list/use-cosmoz-grouped-list';
import { ignoreResizeObserverLoopErrors } from './helpers/utils';

import '../src/grouped-list/index';

ignoreResizeObserverLoopErrors(setup, teardown);

interface RowItem {
	id: number | string;
	label: string;
	items?: RowItem[];
}

interface GroupedListEl extends HTMLElement {
	data: RowItem[];
	compareItemsFn: (a: RowItem, b: RowItem) => boolean;
	select: (item: RowItem) => void;
	toggleCollapse: (
		item: RowItem,
		collapsed?: boolean,
	) => StateChange | undefined;
	toggleFold: (group: RowItem, folded?: boolean) => StateChange | undefined;
}

const renderItem = (
		item: RowItem,
		_index: number,
		{ selected, expanded }: RenderItemParams,
	): unknown => html`${item.id}:${selected}-${expanded} ${item.label}`,
	renderGroup = (
		item: RowItem,
		_index: number,
		{ selected, folded }: RenderGroupParams,
	): unknown => html`G${item.id}:${selected}-${folded}`,
	itemsOf = (ids: number[]): RowItem[] =>
		ids.map((id) => ({ id, label: `row ${id}` }));

suite('derived state', () => {
	suite('store', () => {
		test('expanded state survives an immutable refresh (V1, C7)', () => {
			const store = new DerivedStateStore(),
				before = itemsOf([6, 7, 8]);
			store.setItems(before);

			const change = store.toggle(store.keyOf(before[1]), 'expanded', true);
			assert.deepEqual(change?.added, [7]);

			store.setItems(itemsOf([6, 7, 8]));
			assert.isTrue(
				store.isExpanded({ id: 7 }),
				'the refreshed row keeps the flag without a remapping pass',
			);
			assert.deepEqual(store.getState().expandedItems, [7]);
		});

		test('ghost and live refs read the same state (V1, no torn UI)', () => {
			const store = new DerivedStateStore(),
				ghost = { id: 7, label: 'old ref' };
			store.setItems([ghost, { id: 8, label: 'b' }]);
			store.toggle(store.keyOf(ghost), 'expanded', true);

			store.setItems(itemsOf([7, 8]));
			const live = { id: 7, label: 'new ref' };
			assert.strictEqual(
				store.isExpanded(ghost),
				store.isExpanded(live),
				'a ghost row bound to the dead ref agrees with the live row',
			);
			assert.isTrue(store.isExpanded(live));
		});

		test('a single collapse diffs exactly one key (V2)', () => {
			const store = new DerivedStateStore();
			store.setItems(itemsOf([4, 5, 6]));
			store.toggle(5, 'expanded', true);

			const change = store.toggle(5, 'expanded');
			assert.exists(change);
			assert.deepEqual(change!.removed, [5]);
			assert.deepEqual(change!.added, []);
			assert.deepEqual([...change!.all], [5], 'one key targets one row');
			assert.isUndefined(change!.allItems);
		});

		test('a group fold diffs only the group key (V2)', () => {
			const store = new DerivedStateStore(),
				group = { id: 'g', label: 'group', items: itemsOf([1, 2]) };
			store.setItems([group]);

			const change = store.toggle('g', 'folded', true);
			assert.exists(change);
			assert.deepEqual(change!.added, ['g']);
			assert.strictEqual(
				change!.all.size,
				1,
				'children are added by the .rev consumers (PR 4), not by the store',
			);
			assert.deepEqual(store.getState().foldedGroups, ['g']);
			assert.deepEqual(store.getState().expandedItems, []);
		});

		test('an All flip is an O(1) allItems change (V2, A9.4)', () => {
			const change = flipAllChange('selected');
			assert.strictEqual(change.flag, 'selected');
			assert.isTrue(
				change.allItems,
				'to and from All both mark allItems — mounted rows all invalidate',
			);
			assert.deepEqual(change.added, []);
			assert.deepEqual(change.removed, []);
			assert.strictEqual(change.all.size, 0, 'never a 10k-key diff');
		});

		test('a same-state commit produces no StateChange (V2)', () => {
			const store = new DerivedStateStore();
			store.setItems(itemsOf([1]));

			assert.exists(store.toggle(1, 'expanded', true));
			assert.isUndefined(
				store.toggle(1, 'expanded', true),
				'forcing the current state commits nothing',
			);
			assert.deepEqual(store.getState().expandedItems, [1], 'single entry');
		});

		test('lookup sets rebuild only for a new key-array identity (V3)', () => {
			const store = new DerivedStateStore();
			store.setItems(itemsOf([1, 2, 3]));

			const first = store.keysOf('expanded');
			assert.strictEqual(
				store.keysOf('expanded'),
				first,
				'same array identity → same Set',
			);
			assert.isFalse(first.has(3));

			store.toggle(3, 'expanded', true);
			const second = store.keysOf('expanded');
			assert.notStrictEqual(second, first, 'new array identity → rebuilt Set');
			assert.strictEqual(store.keysOf('expanded'), second);
			assert.isTrue(second.has(3));
		});

		test('a state cycle at 10k items beats linear lookups (V3)', () => {
			const items = Array.from({ length: 10000 }, (_, id) => ({ id })),
				store = new DerivedStateStore(),
				cycle = (): number => {
					store.toggle(9999, 'expanded');
					let expanded = 0;
					for (const item of items) {
						if (store.isExpanded(item)) {
							expanded += 1;
						}
					}
					return expanded;
				},
				// O(n) references — the naive shapes this store must beat: a
				// per-read scan over the entries (comparator/item scans measured
				// >50x slower than Set lookups) and a bare key-Set build pass.
				entries = items.map((item) => ({ id: item.id, expanded: false })),
				// Hand-rolled scan, not `Array.find`: a callback-driven find is
				// slow enough to flatter the store's budget (review #1271).
				linearLookup = (item: { id: number }): boolean => {
					for (let i = 0; i < entries.length; i += 1) {
						if (entries[i].id === item.id) {
							return entries[i].expanded;
						}
					}
					return false;
				},
				bareKeySet = (): ReadonlySet<number> =>
					new Set(items.slice().map((entry) => entry.id));

			store.setItems(items);
			cycle();
			cycle();

			const reads = 10000,
				scans = 1000;
			let hits = 0,
				cycleMs = Infinity,
				gateMs = Infinity,
				scanMs = Infinity,
				buildMs = Infinity;
			for (let run = 0; run < 5; run += 1) {
				const cycleStart = performance.now();
				cycle();
				cycleMs = Math.min(cycleMs, performance.now() - cycleStart);

				const gateStart = performance.now();
				store.setItems(items.slice());
				gateMs = Math.min(gateMs, performance.now() - gateStart);

				const scanStart = performance.now();
				for (let i = 0; i < scans; i += 1) {
					hits += Number(linearLookup(items[(i * 977) % items.length]));
				}
				scanMs = Math.min(scanMs, performance.now() - scanStart);

				const buildStart = performance.now();
				bareKeySet();
				buildMs = Math.min(buildMs, performance.now() - buildStart);
			}
			assert.isNumber(hits);
			// Wall-clock budgets flake under load (suites run concurrently), so
			// the O(1)-per-read shape is asserted against this test's own linear
			// scans — load dilation hits both sides alike and cancels out.
			assert.isBelow(
				cycleMs / reads,
				scanMs / scans / 10,
				`state cycle (Set build + 10k lookups) per read ${(cycleMs / reads).toFixed(6)} ms vs linear scan ${(scanMs / scans).toFixed(6)} ms`,
			);
			assert.isBelow(
				gateMs,
				buildMs * 5,
				`liveKeys rebuild ${gateMs.toFixed(3)} ms vs bare key Set ${buildMs.toFixed(3)} ms`,
			);
		});

		test('duplicate ids share one state entry (V4)', () => {
			const store = new DerivedStateStore(),
				a = { id: 7, label: 'a' },
				b = { id: 7, label: 'b' };
			store.setItems([a, b]);

			const change = store.toggle(store.keyOf(a), 'expanded', true);
			assert.deepEqual(change!.added, [7], 'one key in the diff');
			assert.strictEqual(change!.all.size, 1);
			assert.isTrue(store.isExpanded(a));
			assert.isTrue(store.isExpanded(b), 'duplicates share the entry');
		});

		test('items without ids keep per-reference persistence (V4)', () => {
			const store = new DerivedStateStore(),
				a = { label: 'x' },
				refreshed = { label: 'x' };
			store.setItems([a]);
			assert.strictEqual(itemKey(a), a, 'no id → the ref is the key');

			store.toggle(store.keyOf(a), 'expanded', true);
			store.setItems([refreshed]);
			assert.isTrue(
				store.isExpanded(a),
				'the old ref keeps its own entry — retained by design, diverging from selection pruning',
			);
			assert.isFalse(
				store.isExpanded(refreshed),
				'a new ref starts fresh — the pre-keying behavior',
			);
		});

		test('a custom itemKey extractor defines identity', () => {
			const store = new DerivedStateStore({
					itemKey: (item) => JSON.stringify(item),
				}),
				a = { label: 'same' },
				b = { label: 'same' };
			store.setItems([a, b]);

			store.toggle(store.keyOf(a), 'expanded', true);
			assert.isTrue(store.isExpanded(b), 'equal content → equal keys');
		});

		test('commits on dead keys are abandoned (V5, A9.3)', () => {
			const store = new DerivedStateStore();
			store.setItems(itemsOf([1, 2]));
			store.setItems(itemsOf([1]));

			assert.isUndefined(store.toggle(2, 'expanded', true), 'dropped');
			assert.isUndefined(store.toggle(2, 'expanded'));
			assert.isUndefined(store.toggle(2, 'folded', true));
			assert.deepEqual(
				store.getState().expandedItems,
				[],
				'abandoned commits add no entries — but keys that leave with their items keep their entries (bounded by interactions, unlike selection pruning)',
			);
			assert.deepEqual(store.getState().foldedGroups, []);

			store.setItems(itemsOf([1, 2]));
			assert.exists(
				store.toggle(2, 'expanded', true),
				'a key back in the data commits again',
			);
			assert.deepEqual(store.getState().expandedItems, [2]);
		});

		test('lookups never write state (A9)', () => {
			const store = new DerivedStateStore();
			store.setItems(itemsOf([1]));
			const before = store.getState();

			store.isExpanded({ id: 404 });
			store.isFolded({ id: 404 });
			store.isExpanded({ id: 1 });

			assert.strictEqual(
				store.getState(),
				before,
				'reads leave state untouched',
			);
			assert.deepEqual(before.expandedItems, []);
			assert.deepEqual(before.foldedGroups, []);
		});

		test('an in-place item mutation commits nothing (V6)', () => {
			const item: RowItem = { id: 3, label: 'row' },
				store = new DerivedStateStore();
			store.setItems([item]);
			store.toggle(3, 'expanded', true);
			const before = store.getState();

			item.label = 'mutated';
			assert.strictEqual(
				store.getState(),
				before,
				'state is keyed, not attached',
			);
			assert.isTrue(store.isExpanded(item));
		});
	});

	suite('cosmoz-grouped-list', () => {
		let element: GroupedListEl;

		setup(async () => {
			element = await fixture<GroupedListEl>(html`
				<cosmoz-grouped-list
					style="min-height: 300px"
					.renderItem=${renderItem}
					.renderGroup=${renderGroup}
				></cosmoz-grouped-list>
			`);
			element.compareItemsFn = (a: RowItem, b: RowItem) => a.id === b.id;
		});

		test('expanded and selected survive an immutable refresh together (C7, V1)', async () => {
			const first = itemsOf([6, 7, 8]);
			element.data = first;
			await waitUntil(() => element.innerText.includes('7:false-false'));

			const change = element.toggleCollapse(first[1]);
			assert.deepEqual(change?.added, [7], 'the commit diffs exactly one key');
			element.select(first[1]);
			element.select(first[2]);
			await waitUntil(() => element.innerText.includes('7:true-true'));

			// Row commits land on microtasks and the pre-refresh DOM already reads
			// `7:true-true`, so a plain probe is satisfied too early; the `refreshed`
			// label is rendered only after the data change has committed.
			element.data = itemsOf([6, 7, 8]).map((row) => ({
				...row,
				label: `refreshed ${row.id}`,
			}));
			await waitUntil(() =>
				element.innerText.includes('7:true-true refreshed 7'),
			);
			assert.equal(
				element.innerText,
				'6:false-false refreshed 6\n7:true-true refreshed 7\n8:true-false refreshed 8',
				'expanded 1/1 and selected 2/2 survive the refresh',
			);
		});

		test('toggleFold and toggleCollapse reach the render params (contract)', async () => {
			const group: RowItem = {
				id: 'g',
				label: 'group',
				items: [{ id: 1, label: 'one' }],
			};
			element.data = [group];
			await waitUntil(() => element.innerText.includes('Gg:false-false'));

			const fold = element.toggleFold(group, true);
			assert.deepEqual(
				[...fold!.all],
				['g'],
				'the fold diff carries the group key',
			);
			await waitUntil(() => element.innerText.includes('Gg:false-true'));
			assert.notInclude(
				element.innerText,
				'1:false-false',
				'a folded group renders without its items',
			);

			element.toggleFold(group, false);
			await waitUntil(() => element.innerText.includes('1:false-false'));

			const collapse = element.toggleCollapse(group.items![0]);
			assert.deepEqual([...collapse!.all], [1]);
			await waitUntil(() => element.innerText.includes('1:false-true'));
		});
	});
});
