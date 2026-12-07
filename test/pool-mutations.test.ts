import { assert, fixture, html, nextFrame, waitUntil } from '@open-wc/testing';
import { render } from 'lit-html';
import { spy as sinonSpy } from 'sinon';

import { ignoreResizeObserverLoopErrors } from './helpers/utils';

import '../src/grouped-list/cosmoz-grouped-list-row';
import '../src/grouped-list/index';
import { renderCosmozGroupedList } from '../src/grouped-list/use-cosmoz-grouped-list';

interface RowItem {
	id: number;
	label: string;
}

interface RowEl extends HTMLElement {
	item?: RowItem;
	index?: number;
}

ignoreResizeObserverLoopErrors(setup, teardown);

const ROW_H = 40;

interface Tally {
	total: number;
	movePairs: number;
	lifecyclePairs: number;
	netInserted: number;
	netRemoved: number;
	addedRows: number;
	removedRows: number;
	interiorChildList: number;
}

/**
 * Folds each node's childList event sequence per the measured convention:
 * R->A (or one record holding the node on both sides) = move, A->R =
 * lifecycle, trailing A/R = net insert/delete (spec §3.1).
 */
const summarize = (records: readonly MutationRecord[]): Tally => {
	const events = new Map<Node, string[]>();
	const tally: Tally = {
		total: 0,
		movePairs: 0,
		lifecyclePairs: 0,
		netInserted: 0,
		netRemoved: 0,
		addedRows: 0,
		removedRows: 0,
		interiorChildList: 0,
	};
	const isRow = (node: Node) =>
			node instanceof Element && node.localName === 'cosmoz-grouped-list-row',
		push = (node: Node, ev: string) => {
			const seq = events.get(node) ?? [];
			seq.push(ev);
			events.set(node, seq);
		};
	for (const record of records) {
		if (record.type !== 'childList') {
			continue;
		}
		tally.total += 1;
		if (
			!(record.target instanceof HTMLElement) ||
			!record.target.classList.contains('pool-host')
		) {
			tally.interiorChildList += 1;
		}
		const added = Array.from(record.addedNodes),
			removed = Array.from(record.removedNodes);
		for (const node of added) {
			if (isRow(node)) {
				tally.addedRows += 1;
			}
			push(node, removed.includes(node) ? 'M' : 'A');
		}
		for (const node of removed) {
			if (isRow(node)) {
				tally.removedRows += 1;
			}
			if (!added.includes(node)) {
				push(node, 'R');
			}
		}
	}
	for (const seq of events.values()) {
		for (let i = 0; i < seq.length; i += 1) {
			const ev = seq[i],
				next = seq[i + 1];
			if (ev === 'M') {
				tally.movePairs += 1;
			} else if (next === undefined) {
				if (ev === 'A') {
					tally.netInserted += 1;
				} else {
					tally.netRemoved += 1;
				}
			} else if (ev === 'R' && next === 'A') {
				tally.movePairs += 1;
				i += 1;
			} else if (ev === 'A' && next === 'R') {
				tally.lifecyclePairs += 1;
				i += 1;
			}
		}
	}
	return tally;
};

const rowsOf = (root: ParentNode) =>
	Array.from(root.querySelectorAll<RowEl>('cosmoz-grouped-list-row'));

// The direct route isolates the directive: a builder spy plus a scroller.
const poolRoute = async (count: number) => {
	const items = Array.from({ length: count }, (_, id) => ({
			id,
			label: `row ${id}`,
		})),
		buildRow = sinonSpy(
			(item: RowItem, index: number) =>
				html`<div class="content" style="height:${ROW_H}px">
					${index}:${item.label}
				</div>`,
		),
		outer = await fixture<HTMLElement>(html`<div></div>`),
		draw = () =>
			render(
				html`<div id="scroll" style="height:200px;overflow:auto">
					<div
						class="pool-host"
						style="position:relative;display:flex;flex-direction:column"
					>
						${renderCosmozGroupedList({ renderRow: buildRow, flatData: items })}
					</div>
				</div>`,
				outer,
			);

	draw();
	await waitUntil(() => buildRow.callCount > 0);
	await nextFrame();
	await nextFrame();
	buildRow.resetHistory();
	return {
		outer,
		scroller: outer.querySelector<HTMLElement>('#scroll')!,
		host: outer.querySelector<HTMLElement>('.pool-host')!,
		items,
		buildRow,
		draw,
	};
};

suite('recycleRows pool mutations', () => {
	// The 206-step program exceeds mocha's default 2 s budget.
	test('a 200-step scroll program creates and destroys no rows', async () => {
		const route = await poolRoute(5000),
			rowCount = rowsOf(route.host).length,
			records: MutationRecord[] = [],
			observer = new MutationObserver((batch) => records.push(...batch));
		observer.observe(route.host, {
			childList: true,
			subtree: true,
			characterData: true,
			attributes: true,
		});

		for (let step = 0; step < 200; step += 1) {
			route.scroller.scrollTop += ROW_H;
			await nextFrame();
		}
		for (let jump = 0; jump < 6; jump += 1) {
			route.scroller.scrollTop += 5000;
			await nextFrame();
		}
		observer.disconnect();

		const tally = summarize(records),
			renderedItems = new Set(
				route.buildRow.getCalls().map((call) => call.args[0]),
			);
		// eslint-disable-next-line no-console
		console.log(
			'[pool-mutations]',
			JSON.stringify({
				steps: 206,
				rebinds: route.buildRow.callCount,
				...tally,
			}),
		);
		assert.equal(
			tally.lifecyclePairs + tally.netInserted + tally.netRemoved,
			0,
			'no row element is created or destroyed while scrolling (T1)',
		);
		assert.equal(tally.addedRows, 0, 'zero row insertions');
		assert.equal(tally.removedRows, 0, 'zero row removals');
		assert.equal(
			tally.movePairs * 2,
			tally.total,
			'any move is a same-node R->A pair — and the ring makes none',
		);
		assert.equal(
			tally.interiorChildList,
			0,
			'same-shape rebinds patch rows, never rebuild them',
		);
		assert.equal(
			renderedItems.size,
			route.buildRow.callCount,
			'each new binding renders exactly once',
		);
		assert.isAbove(route.buildRow.callCount, 0, 'the window did slide');
		assert.lengthOf(
			rowsOf(route.host),
			rowCount,
			'row count stable through the scroll program',
		);
	}).timeout(30000);

	test('a round trip within the ring cache rebinds nothing', async () => {
		const route = await poolRoute(5000);
		// Slots cache their pairing: a trip within the spare span (cap - window)
		// touches no binding on the way out or back (Q1e phase 1).
		for (let step = 0; step < 5; step += 1) {
			route.scroller.scrollTop += ROW_H;
			await nextFrame();
		}
		for (let step = 0; step < 5; step += 1) {
			route.scroller.scrollTop -= ROW_H;
			await nextFrame();
		}
		assert.equal(route.buildRow.callCount, 0, 'cached pairings render nothing');

		route.draw();
		await nextFrame();
		await nextFrame();
		assert.equal(
			route.buildRow.callCount,
			0,
			'an identical quadruple reassignment renders nothing',
		);
	});

	suite('capacity', () => {
		test('a forced growth survives the shrink back', async () => {
			const route = await poolRoute(5000),
				initial = rowsOf(route.host).length;
			route.scroller.style.height = '600px';
			window.dispatchEvent(new Event('resize'));
			await nextFrame();
			await nextFrame();
			const grown = rowsOf(route.host).length;
			assert.isAbove(grown, initial, 'the enlarged container grew the pool');

			route.scroller.style.height = '200px';
			window.dispatchEvent(new Event('resize'));
			await nextFrame();
			await nextFrame();
			assert.lengthOf(
				rowsOf(route.host),
				grown,
				'capacity is a high-water mark — the pool never shrinks',
			);

			route.buildRow.resetHistory();
			for (let step = 0; step < 5; step += 1) {
				route.scroller.scrollTop += ROW_H;
				await nextFrame();
			}
			for (let step = 0; step < 5; step += 1) {
				route.scroller.scrollTop -= ROW_H;
				await nextFrame();
			}
			assert.equal(
				route.buildRow.callCount,
				0,
				'the kept rows keep their cached pairings',
			);
		});
	});
});
