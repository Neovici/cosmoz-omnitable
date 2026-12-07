import { perform } from '@neovici/cfg/web/perform.js';
import { assert, fixture, html, nextFrame, waitUntil } from '@open-wc/testing';
import { render } from 'lit-html';
import { spy as sinonSpy } from 'sinon';

import { ignoreResizeObserverLoopErrors } from './helpers/utils';

import '../src/grouped-list/cosmoz-grouped-list-row';
import '../src/grouped-list/index';
import { renderCosmozGroupedList } from '../src/grouped-list/use-cosmoz-grouped-list';

/**
 * P2/P3 (spec §6.5, 05-staleness-race.md R4): parked rows must never paint,
 * and reactivation must rebind to the current data. The R4:2 model — a parked
 * cluster, a data swap, a re-anchor that drags the band over it — is rebuilt
 * here and must end with 0 painted stale rows.
 */

interface RowItem {
	id: number;
	label: string;
	h?: number;
}

interface RowEl extends HTMLElement {
	item?: RowItem;
	index?: number;
}

ignoreResizeObserverLoopErrors(setup, teardown);

const ROW_H = 40;

const makeItems = (count: number, prefix = 'row', h?: number): RowItem[] =>
	Array.from({ length: count }, (_, id) => ({
		id,
		label: `${prefix} ${id}`,
		h,
	}));

const renderRow = (item: RowItem, index: number) => html`
	<div class="content" data-uid="i${index}" style="height:${item.h ?? ROW_H}px">
		${index}:${item.label}
	</div>
`;

const rowsOf = (root: ParentNode): RowEl[] =>
	Array.from(root.querySelectorAll<RowEl>('cosmoz-grouped-list-row'));

interface PoolRoute {
	outer: HTMLElement;
	scroller: HTMLElement;
	draw: (data: RowItem[]) => void;
	rows: () => RowEl[];
	buildRow: ReturnType<typeof sinonSpy>;
}

const poolRoute = async (
	items: RowItem[],
	buildRow: ReturnType<typeof sinonSpy>,
): Promise<PoolRoute> => {
	const outer = await fixture<HTMLElement>(html`<div></div>`),
		draw = (data: RowItem[]) =>
			render(
				html`<div id="scroll" style="height:200px;overflow:auto">
					<div
						class="pool-host"
						style="position:relative;display:flex;flex-direction:column"
					>
						${renderCosmozGroupedList({ renderRow: buildRow, flatData: data })}
					</div>
				</div>`,
				outer,
			);
	draw(items);
	await waitUntil(() => rowsOf(outer).length > 0);
	await nextFrame();
	await nextFrame();
	return {
		outer,
		scroller: outer.querySelector<HTMLElement>('#scroll')!,
		draw,
		rows: () => rowsOf(outer),
		buildRow,
	};
};

suite('staleness & parking (P2/P3)', () => {
	test('a swap + re-anchor paints no parked row (R4:2 model)', async () => {
		const buildRow = sinonSpy(renderRow),
			route = await poolRoute(makeItems(300, 'v1'), buildRow);
		route.scroller.scrollTop = 4000;
		await nextFrame();
		await nextFrame();

		// Immutable swap with new refs, ids and heights: the height model
		// rebuild re-anchors and drags the band over the parked cluster.
		route.draw(makeItems(300, 'v2', 50));
		await nextFrame();
		await nextFrame();

		const report = (await perform(async ({ page }) =>
			page.evaluate(() => {
				const scroll = document
						.querySelector('#scroll')!
						.getBoundingClientRect(),
					rows = Array.from(
						document.querySelectorAll('cosmoz-grouped-list-row'),
					);
				let parked = 0,
					paintedStale = 0,
					badPark = 0;
				for (const row of rows) {
					const isRow = row.hasAttribute('inert');
					if (isRow) {
						parked += 1;
					}
					const style = getComputedStyle(row),
						rect = row.getBoundingClientRect(),
						inView = rect.bottom > scroll.top && rect.top < scroll.bottom,
						old = (row.textContent ?? '').includes('v1');
					if (isRow && style.visibility !== 'hidden') {
						badPark += 1;
					}
					if (inView && style.visibility !== 'hidden' && old) {
						paintedStale += 1;
					}
				}
				// P2 hazard neutralized: a parked row dragged into the viewport
				// by a stale transform paints nothing and steals no hit test.
				const target = rows.find((row) => row.hasAttribute('inert'))!;
				target.setAttribute('data-test-parked', '');
				const scroller = document.querySelector<HTMLElement>('#scroll')!;
				target.style.transform = `translate3d(0, ${scroller.scrollTop}px, 0)`;
				const at = (): string | null => {
					const hit = document.elementFromPoint(
						scroll.left + scroll.width / 2,
						scroll.top + 20,
					);
					return hit?.closest('[data-test-parked]')
						? 'parked'
						: (hit?.tagName ?? null);
				};
				const guarded = at();
				// Inverted threshold (the documented `keep` bug): with BOTH
				// park guards removed the stale-transform row paints and
				// steals there. Hit-testing cannot tell the halves apart —
				// `inert` alone already cuts it (Q2e(5)); `visibility` is the
				// paint half, guarded by `badPark`/`paintedStale`.
				target.style.visibility = 'visible';
				target.removeAttribute('inert');
				const naive = at();
				return { parked, paintedStale, badPark, guarded, naive };
			}),
		)) as {
			parked: number;
			paintedStale: number;
			badPark: number;
			guarded: string | null;
			naive: string | null;
		};

		assert.isAbove(report.parked, 0, 'parked rows exist after the swap');
		assert.equal(report.badPark, 0, 'every parked row is visibility:hidden');
		assert.equal(
			report.paintedStale,
			0,
			'0 parked rows painted in the viewport with old content (R4:2)',
		);
		assert.notEqual(
			report.guarded,
			'parked',
			'a stale-transform parked row steals no hit test',
		);
		assert.equal(
			report.naive,
			'parked',
			'with no park guards it paints and steals (the documented keep bug)',
		);
	}).timeout(60000);

	test('reactivation rebinds every row to the current data (12/12)', async () => {
		const buildRow = sinonSpy(renderRow),
			route = await poolRoute(makeItems(200, 'v1'), buildRow);
		// Park the first band, swap, come back.
		route.scroller.scrollTop = 400;
		await nextFrame();
		await nextFrame();
		route.draw(makeItems(200, 'v2'));
		await nextFrame();
		await nextFrame();
		route.scroller.scrollTop = 0;
		await nextFrame();
		await nextFrame();

		const report = (await perform(async ({ page }) =>
			page.evaluate(() => {
				const rows = Array.from(
					document.querySelectorAll('cosmoz-grouped-list-row'),
				).filter((row) => !row.hasAttribute('inert'));
				const fresh = rows.filter(
					(row) =>
						(row.textContent ?? '').includes('v2') &&
						!(row.textContent ?? '').includes('v1'),
				);
				return { active: rows.length, fresh: fresh.length };
			}),
		)) as { active: number; fresh: number };

		assert.isAtLeast(report.active, 5, 'rows reactivated');
		assert.equal(
			report.fresh,
			report.active,
			`${report.fresh}/${report.active} reactivated rows show the new data`,
		);
	}).timeout(60000);

	test('the quadruple guard keeps cached pairings (P3/C5)', async () => {
		const buildRow = sinonSpy(renderRow),
			items = makeItems(5000),
			route = await poolRoute(items, buildRow);
		buildRow.resetHistory();

		for (let step = 0; step < 5; step += 1) {
			route.scroller.scrollTop += ROW_H;
			await nextFrame();
		}
		for (let step = 0; step < 5; step += 1) {
			route.scroller.scrollTop -= ROW_H;
			await nextFrame();
		}
		assert.equal(buildRow.callCount, 0, 'a round trip rebinds nothing');

		// Same refs, new array identity: the guard sees the same quadruples.
		route.draw(items.slice());
		await nextFrame();
		await nextFrame();
		assert.equal(
			buildRow.callCount,
			0,
			'a new array with the same refs renders nothing',
		);

		// New refs: every active row must render exactly once, fresh.
		route.draw(makeItems(5000, 'v2'));
		await nextFrame();
		await nextFrame();
		assert.isAbove(buildRow.callCount, 0, 'new refs rebind');
		const report = (await perform(async ({ page }) =>
			page.evaluate(() => {
				const rows = Array.from(
					document.querySelectorAll('cosmoz-grouped-list-row'),
				).filter((row) => !row.hasAttribute('inert'));
				return {
					active: rows.length,
					stale: rows.filter((row) => !(row.textContent ?? '').includes('v2'))
						.length,
				};
			}),
		)) as { active: number; stale: number };
		assert.equal(report.stale, 0, 'every active row is fresh after the swap');
	}).timeout(60000);
});
