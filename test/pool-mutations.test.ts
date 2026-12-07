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
	atomicMoves: number;
	lifecyclePairs: number;
	netInserted: number;
	netRemoved: number;
	addedRows: number;
	removedRows: number;
	interiorChildList: number;
	patchRecords: number;
}

/** The `childList` slice of a `MutationRecord` — `summarize` also classifies
 * synthesized records (the atomic move form `moveBefore` emits). */
interface ChildListRecord {
	type: string;
	target: Node;
	addedNodes: ArrayLike<Node>;
	removedNodes: ArrayLike<Node>;
}

/**
 * Folds each node's childList event sequence per the measured convention:
 * R->A across two records or one record holding the node on both sides =
 * move (`movePairs` / `atomicMoves`, spec §3.1/R1.e), A->R = lifecycle,
 * trailing A/R = net insert/delete. Row insertion/removal counts follow the
 * same fold: a moved row is a relocation (R2.a DOM-order move), never an
 * insertion. `characterData`/`attributes` records are the patch-only rebind
 * profile (plus the R2.d parking attributes) and land in `patchRecords`.
 */
const summarize = (records: readonly ChildListRecord[]): Tally => {
	const events = new Map<Node, string[]>();
	const tally: Tally = {
		total: 0,
		movePairs: 0,
		atomicMoves: 0,
		lifecyclePairs: 0,
		netInserted: 0,
		netRemoved: 0,
		addedRows: 0,
		removedRows: 0,
		interiorChildList: 0,
		patchRecords: 0,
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
			if (record.type === 'characterData' || record.type === 'attributes') {
				tally.patchRecords += 1;
			}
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
			push(node, removed.includes(node) ? 'M' : 'A');
		}
		for (const node of removed) {
			if (!added.includes(node)) {
				push(node, 'R');
			}
		}
	}
	for (const [node, seq] of events) {
		for (let i = 0; i < seq.length; i += 1) {
			const ev = seq[i],
				next = seq[i + 1];
			if (ev === 'M') {
				tally.atomicMoves += 1;
			} else if (next === undefined) {
				if (ev === 'A') {
					tally.netInserted += 1;
					tally.addedRows += isRow(node) ? 1 : 0;
				} else {
					tally.netRemoved += 1;
					tally.removedRows += isRow(node) ? 1 : 0;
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
			tally.movePairs * 2 + tally.atomicMoves,
			tally.total,
			'every move is an R->A pair or one atomic record (R2.a DOM order)',
		);
		assert.equal(
			tally.interiorChildList,
			0,
			'rebinds never rebuild a row interior (childList inside rows: 0)',
		);
		assert.isAbove(
			tally.patchRecords,
			0,
			'rebinds patch rows in place (characterData + attributes)',
		);
		assert.closeTo(
			tally.patchRecords,
			2080,
			400,
			'the patch profile (2080: rebind patches + R2.d parking attributes) stays in its band',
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

	test('a move folds to one move in either record form (R1.e)', async () => {
		const host = document.createElement('div'),
			node = document.createElement('i'),
			other = document.createElement('b');
		host.append(node, other);

		// Pair form: one node removed and reinserted across two records.
		const pairRecords: ChildListRecord[] = [],
			pairObserver = new MutationObserver((batch) =>
				pairRecords.push(...batch),
			);
		pairObserver.observe(host, { childList: true });
		host.removeChild(node);
		host.insertBefore(node, other);
		await nextFrame();
		pairObserver.disconnect();
		const pairTally = summarize(pairRecords);
		assert.equal(pairTally.movePairs, 1, 'R->A across two records is one move');
		assert.equal(pairTally.atomicMoves, 0, 'and not an atomic one');
		assert.equal(
			pairTally.movePairs * 2 + pairTally.atomicMoves,
			pairTally.total,
			'the move invariant holds on the pair form',
		);

		// Atomic form: one record holding the node on both sides — what
		// `moveBefore` is specified to emit. Synthesized so the classifier's
		// shape stays pinned on browsers whose `moveBefore` still reports the
		// pair form.
		const atomicTally = summarize([
			{
				type: 'childList',
				target: host,
				addedNodes: [other],
				removedNodes: [other],
			},
		]);
		assert.equal(
			atomicTally.atomicMoves,
			1,
			'a same-record add + remove is one atomic move',
		);
		assert.equal(atomicTally.movePairs, 0, 'and not a pair move');
		assert.equal(
			atomicTally.movePairs * 2 + atomicTally.atomicMoves,
			atomicTally.total,
			'the move invariant holds on the atomic form',
		);

		// A real move folds to one move whichever form the browser emits.
		if ('moveBefore' in host) {
			const moveRecords: ChildListRecord[] = [],
				moveObserver = new MutationObserver((batch) =>
					moveRecords.push(...batch),
				);
			moveObserver.observe(host, { childList: true });
			host.moveBefore(other, node);
			await nextFrame();
			moveObserver.disconnect();
			const moveTally = summarize(moveRecords);
			assert.equal(
				moveTally.movePairs + moveTally.atomicMoves,
				1,
				'moveBefore folds to one move',
			);
			assert.equal(
				moveTally.movePairs * 2 + moveTally.atomicMoves,
				moveTally.total,
				'the move invariant holds on the real move',
			);
		}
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
