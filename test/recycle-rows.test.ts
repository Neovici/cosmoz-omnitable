import { assert, fixture, html, nextFrame, waitUntil } from '@open-wc/testing';
import { component } from '@pionjs/pion';
import { render } from 'lit-html';

import { ignoreResizeObserverLoopErrors } from './helpers/utils';

import '../src/grouped-list/cosmoz-grouped-list-row';
import { DerivedStateStore } from '../src/grouped-list/derived-state';
import '../src/grouped-list/index';
import { recycleRows } from '../src/grouped-list/recycle-rows';
import { renderCosmozGroupedList } from '../src/grouped-list/use-cosmoz-grouped-list';
import { prepareData } from '../src/grouped-list/utils';

interface RowItem {
	id: number | string;
	label: string;
	[key: string]: unknown;
}

interface GroupRowItem extends RowItem {
	items: RowItem[];
}

interface RowEl extends HTMLElement {
	item?: RowItem;
	index?: number;
}

interface ListEl extends HTMLElement {
	data: RowItem[];
	compareItemsFn: (a: RowItem, b: RowItem) => boolean;
	select(item: RowItem): void;
}

interface VisibilityEvent extends Event {
	first: number;
	last: number;
}

const isVisibilityEvent = (event: Event): event is VisibilityEvent =>
	'first' in event && 'last' in event;

ignoreResizeObserverLoopErrors(setup, teardown);

const rowsOf = (root: ParentNode) =>
	Array.from(root.querySelectorAll<RowEl>('cosmoz-grouped-list-row'));

const makeItems = (count: number, prefix = 'row'): RowItem[] =>
	Array.from({ length: count }, (_, id) => ({ id, label: `${prefix} ${id}` }));

const buildRow = (item: RowItem, index: number) =>
	html`<div class="content" style="height:40px">${index}:${item.label}</div>`;

// F5 checker: every active (bound) row shows render(items[index], index)
// verbatim. Unbound parked slots render nothing on purpose (parking polish
// lands in PR 6) and are not active rows.
const staleRows = (root: ParentNode) =>
	rowsOf(root).filter(
		(row) =>
			row.item !== undefined &&
			row.index !== undefined &&
			row.textContent!.trim() !== `${row.index}:${row.item.label}`,
	);

interface PoolHostEl extends HTMLElement {
	items: RowItem[];
	shape: string;
}

const poolRenderRow = (item: RowItem) =>
		html`<div class="content" style="height:40px">${item.label}</div>`,
	// The R1.i/R1.j model: a host whose inner node switches templates while
	// the pool directive sits in the root template.
	PoolHost = component(
		(host: PoolHostEl) =>
			html`${recycleRows({
					items: host.items,
					renderRow: poolRenderRow,
				})}
				<div>
					${
						host.shape === 'a'
							? html`<div id="inner">inner a</div>`
							: html`<section id="inner">inner b</section>`
					}
				</div>`,
		{ useShadowDOM: false },
	);

customElements.define('x-recycle-rows-host', PoolHost);

suite('recycleRows', () => {
	suite('freshness (F5)', () => {
		test('every row shows its current binding after each commit', async () => {
			const items = makeItems(200),
				outer = await fixture<HTMLElement>(html`<div></div>`),
				draw = (data: RowItem[]) =>
					render(
						html`<div id="scroll" style="height:200px;overflow:auto">
							<div style="position:relative;display:flex;flex-direction:column">
								${renderCosmozGroupedList({ renderRow: buildRow, flatData: data })}
							</div>
						</div>`,
						outer,
					),
				scroller = () => outer.querySelector<HTMLElement>('#scroll')!;

			draw(items);
			await waitUntil(() => rowsOf(outer).length > 0);
			await nextFrame();
			await nextFrame();
			assert.lengthOf(staleRows(outer), 0, 'fresh at mount');

			for (let step = 0; step < 30; step += 1) {
				scroller().scrollTop += 40;
				await nextFrame();
			}
			assert.lengthOf(staleRows(outer), 0, 'fresh after scrolling');

			const swapped = makeItems(120, 'v2');
			draw(swapped);
			await nextFrame();
			await nextFrame();
			assert.lengthOf(staleRows(outer), 0, 'fresh after an immutable swap');

			draw(swapped.slice(0, 40));
			await nextFrame();
			await nextFrame();
			assert.lengthOf(staleRows(outer), 0, 'fresh after the data shrinks');
		});
	});

	suite('visibilityChanged', () => {
		test('reports the covered window on the host', async () => {
			const events: VisibilityEvent[] = [],
				outer = await fixture<HTMLElement>(html`
					<div style="width:600px;height:200px;overflow:auto">
						<cosmoz-grouped-list .renderItem=${buildRow}></cosmoz-grouped-list>
					</div>
				`),
				list = outer.querySelector('cosmoz-grouped-list')!;
			list.addEventListener('visibilityChanged', (event) => {
				if (isVisibilityEvent(event)) {
					events.push(event);
				}
			});
			list.data = makeItems(100);
			await waitUntil(() => rowsOf(outer).length > 0);
			await nextFrame();
			await nextFrame();

			const initial = events[events.length - 1];
			assert.isAbove(events.length, 0, 'emitted as a ready signal');
			assert.isFalse(initial.bubbles, 'non-bubbling like virtualize');
			assert.equal(initial.first, 0, 'window starts at the first item');
			assert.isAtLeast(initial.last, 4, 'covers every visible row');

			const before = events.length;
			outer.scrollTop = 800; // row 20 at the top edge
			await nextFrame();
			await nextFrame();
			assert.isAbove(events.length, before, 're-emitted when the window moves');
			const moved = events[events.length - 1];
			assert.isAbove(moved.first, 0, 'the window moved down');
			assert.isAtMost(moved.first, 20, 'covers the top visible row');
			assert.isAtLeast(moved.last, 24, 'covers the bottom visible row');
		});
	});

	suite('pool survival (R1.i/R1.j)', () => {
		test('the pool survives host re-renders and inner template switches', async () => {
			const items = makeItems(5),
				host = await fixture<PoolHostEl>(
					html`<x-recycle-rows-host
						.items=${items}
						.shape=${'a'}
					></x-recycle-rows-host>`,
				);
			await waitUntil(() => rowsOf(host).length === items.length);
			await nextFrame();
			const pool = rowsOf(host),
				records: MutationRecord[] = [],
				observer = new MutationObserver((batch) => records.push(...batch));
			observer.observe(host, {
				childList: true,
				subtree: true,
				characterData: true,
				attributes: true,
			});

			for (let i = 0; i < 5; i += 1) {
				host.items = [...items];
				await nextFrame();
			}
			host.shape = 'b'; // template switch, inner node
			await nextFrame();
			host.shape = 'a';
			await nextFrame();
			observer.disconnect();

			assert.deepEqual(
				pool.map((row) => row.isConnected && row.parentNode === host),
				pool.map(() => true),
				'pool intact after 5 host re-renders and 2 template switches',
			);
			const touching = records.filter((record) =>
				[...record.addedNodes, ...record.removedNodes].some((node) =>
					pool.includes(node as RowEl),
				),
			);
			assert.lengthOf(touching, 0, 'lit never touches the pool');

			// R1.i: installed before the part's start marker — ahead of the
			// rendered inner content, which the marker precedes.
			const inner = host.querySelector('#inner');
			assert.isNotNull(inner, 'the inner node rendered');
			const innerIndex = Array.from(host.childNodes).indexOf(
				inner!.parentElement!,
			);
			pool.forEach((row) =>
				assert.isBelow(
					Array.from(host.childNodes).indexOf(row),
					innerIndex,
					'pool rows sit before the part content',
				),
			);
		});
	});

	suite('equal-key ref swaps', () => {
		test('equal-key refs keep their own rows and membership', async () => {
			// a and b share `itemKey` 1: binding is per ref, membership is per
			// ref, but the key diff refreshes both rows (key targeting).
			const a: RowItem = { id: 1, label: 'A' },
				b: RowItem = { id: 1, label: 'B' },
				renders = new Map<string, number>(),
				outer = await fixture<HTMLElement>(html`
					<div style="width:600px;height:200px;overflow:auto">
						<cosmoz-grouped-list
							.data=${[a, b]}
							.renderItem=${(
								item: RowItem,
								_index: number,
								{ selected }: { selected: boolean },
							) => {
								renders.set(item.label, (renders.get(item.label) ?? 0) + 1);
								return html`<div class="content" style="height:40px">
									${item.label}:${selected}
								</div>`;
							}}
						></cosmoz-grouped-list>
					</div>
				`),
				list = outer.querySelector<ListEl>('cosmoz-grouped-list')!;
			await waitUntil(() => rowsOf(outer).length === 2);
			await nextFrame();
			await nextFrame();

			assert.deepEqual(
				rowsOf(outer).map((row) => row.item?.label),
				['A', 'B'],
				'each ref renders its own row',
			);

			renders.clear();
			list.select(a);
			await nextFrame();
			await nextFrame();
			assert.include(rowsOf(outer)[0].textContent!, 'A:true');
			assert.include(
				rowsOf(outer)[1].textContent!,
				'B:false',
				'membership is per ref, not per key',
			);
			assert.equal(
				renders.get('B'),
				1,
				'the equal-key sibling row still re-renders (key diff targets it)',
			);
			assert.equal(renders.get('A'), 1, 'and the selected row once');
		});

		test('an equal-key ref swap commits the membership to the new ref', async () => {
			const a: RowItem = { id: 1, label: 'A' },
				outer = await fixture<HTMLElement>(html`
					<div style="width:600px;height:200px;overflow:auto">
						<cosmoz-grouped-list
							.data=${[a]}
							.renderItem=${(
								item: RowItem,
								_index: number,
								{ selected }: { selected: boolean },
							) =>
								html`<div class="content" style="height:40px">
									${item.label}:${selected}
								</div>`}
						></cosmoz-grouped-list>
					</div>
				`),
				list = outer.querySelector<ListEl>('cosmoz-grouped-list')!;
			list.compareItemsFn = (x, y) => x.id === y.id;
			await waitUntil(() => rowsOf(outer).length === 1);
			list.select(a);
			await nextFrame();
			await nextFrame();

			// A same-key new ref replaces the selection membership; the swap is
			// a change (ref membership moved) and the row must render it.
			const a2: RowItem = { id: 1, label: 'A2' };
			list.data = [a2];
			await nextFrame();
			await nextFrame();

			assert.include(
				rowsOf(outer)[0].textContent!,
				'A2:true',
				'the swapped-in ref inherits the membership and renders it fresh',
			);
		});
	});

	suite('move semantics (R1.g)', () => {
		test('moveBefore on a row re-renders nothing', async () => {
			const items = makeItems(4),
				outer = await fixture<HTMLElement>(html`<div></div>`);
			render(
				html`<div id="scroll" style="height:200px;overflow:auto">
					<div style="position:relative;display:flex;flex-direction:column">
						${renderCosmozGroupedList({ renderRow: buildRow, flatData: items })}
					</div>
				</div>`,
				outer,
			);
			await waitUntil(() => rowsOf(outer).length === items.length);
			await nextFrame();
			await nextFrame();

			const host = rowsOf(outer)[0].parentElement!;
			if (!('moveBefore' in host)) {
				// Without the API the recipe has nothing to prove (R1.g fallback).
				return;
			}
			const [, ...rest] = rowsOf(outer),
				[last, first] = [rest[rest.length - 1], rowsOf(outer)[0]],
				before = rowsOf(outer).map((r) => r.textContent);
			host.moveBefore(last, first);
			await nextFrame();
			await nextFrame();
			assert.deepEqual(
				rowsOf(outer)
					.slice(1)
					.map((r) => r.textContent),
				before.slice(0, 3),
				'moving a row with moveBefore rebuilds no content',
			);
			assert.deepEqual(
				rowsOf(outer).map((r) => r.item?.label),
				[items[3].label, items[0].label, items[1].label, items[2].label],
				'the moved row kept its binding',
			);
		});
	});

	suite('anchoring (H2)', () => {
		test('a group fold above the window pins the row under the threshold', async () => {
			// Real fold machinery — `DerivedStateStore` + `prepareData`, the
			// exact pipeline `toggleFold` drives — rendered through the
			// directive with a wide overscan: an uncompensated fold recycles
			// the threshold row out of the pool otherwise, and the bug must
			// measure as drift, not as a missing row.
			const kids = (prefix: string, count: number): RowItem[] =>
					Array.from({ length: count }, (_, id) => ({
						id: `${prefix}${id}`,
						label: `${prefix} ${id}`,
					})),
				foldTarget: GroupRowItem = {
					id: 'gA',
					label: 'group A',
					items: kids('a', 8),
				},
				below: GroupRowItem = {
					id: 'gB',
					label: 'group B',
					items: kids('b', 400),
				},
				data = [foldTarget, below],
				store = new DerivedStateStore(),
				isFolded = (group: RowItem) => store.isFolded(group),
				flat = () => prepareData(data, false, isFolded)!,
				outer = await fixture<HTMLElement>(html`<div></div>`),
				draw = () =>
					render(
						html`<div id="scroll" style="height:200px;overflow:auto">
							<div style="position:relative;display:flex;flex-direction:column">
								${recycleRows({
									items: flat(),
									renderRow: buildRow,
									overscan: 16,
								})}
							</div>
						</div>`,
						outer,
					),
				scroller = () => outer.querySelector<HTMLElement>('#scroll')!;

			store.setItems(data);
			draw();
			await waitUntil(() => rowsOf(outer).length > 0);
			await nextFrame();
			await nextFrame();
			scroller().scrollTop = 800;
			await nextFrame();
			await nextFrame();

			// flat index 20 — the row spanning the 800px threshold (20 x 40px
			// rows above it) and the identity H2 must hold in place.
			const anchor = below.items[10],
				rowOfAnchor = () => rowsOf(outer).find((row) => row.item === anchor);
			await waitUntil(() => rowOfAnchor() !== undefined);
			await nextFrame();
			const topOf = () => rowOfAnchor()!.getBoundingClientRect().top,
				beforeFold = topOf();

			// The fold drops 8 x 40px above the anchor: an index anchor lets
			// the row inheriting its slot slide the view 320px instead.
			store.toggle(store.keyOf(foldTarget), 'folded', true);
			draw();
			await nextFrame();
			await nextFrame();
			await nextFrame();
			const beforeUnfold = topOf();
			assert.closeTo(
				beforeUnfold - beforeFold,
				0,
				0.5,
				'folding the group above the window moves the threshold row 0 px',
			);

			store.toggle(store.keyOf(foldTarget), 'folded', false);
			draw();
			await nextFrame();
			await nextFrame();
			await nextFrame();
			assert.closeTo(
				topOf() - beforeUnfold,
				0,
				0.5,
				'unfolding it back moves the threshold row 0 px',
			);
		});
	});
});
