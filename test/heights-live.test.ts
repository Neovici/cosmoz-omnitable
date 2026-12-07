import { assert, fixture, html, nextFrame, waitUntil } from '@open-wc/testing';
import { render } from 'lit-html';

import '../src/grouped-list/cosmoz-grouped-list-row';
import {
	recycleRows,
	type PoolMetrics,
} from '../src/grouped-list/recycle-rows';

/**
 * H3/H4/H5 (spec §6.5): the live height pipeline — ResizeObserver on the
 * active rows, collection-only callback, one rAF of writes. H3: a recycled
 * row of identical size measures its new index (the re-arm at rebind). H4: a
 * measurement lands only on the `(item, index)` link it was delivered for.
 * H5: `measure="sync"` force-measures post-commit — 0 px transient.
 */

interface RowItem {
	id: number;
	label: string;
	h: number;
}

interface RowEl extends HTMLElement {
	item?: RowItem;
	index?: number;
}

interface MetricsHost extends HTMLElement {
	recycleRowsMetrics?: PoolMetrics;
}

const rowsOf = (root: ParentNode): RowEl[] =>
	Array.from(root.querySelectorAll<RowEl>('cosmoz-grouped-list-row'));

const makeItems = (count: number, h: number, prefix = 'row'): RowItem[] =>
	Array.from({ length: count }, (_, id) => ({
		id,
		label: `${prefix} ${id}`,
		h,
	}));

const renderRow = (item: RowItem) => html`
	<div class="content" data-key=${item.id} style="height:${item.h}px">
		${item.label}
	</div>
`;

const settle = async (frames: number): Promise<void> => {
	for (let i = 0; i < frames; i += 1) {
		await nextFrame();
	}
};

/**
 * Yields the microtask queue without crossing a task boundary — the sampling
 * stays pre-paint, past pion's commit chain and the forced measure.
 */
const drainMicrotasks = async (hops = 20): Promise<void> => {
	for (let i = 0; i < hops; i += 1) {
		await null;
	}
};

interface PoolRoute {
	outer: HTMLElement;
	scroller: HTMLElement;
	host: HTMLElement;
	draw: (data: RowItem[]) => void;
	rows: () => RowEl[];
	active: () => RowEl[];
	metrics: () => PoolMetrics;
	spacerHeight: () => string;
}

const poolRoute = async (
	items: RowItem[],
	params: { measure?: 'ro' | 'sync' } = {},
): Promise<PoolRoute> => {
	const outer = await fixture<HTMLElement>(html`<div></div>`),
		draw = (data: RowItem[]) =>
			render(
				html`<div id="scroll" style="height:400px;overflow:auto">
					<div
						class="pool-host"
						style="position:relative;display:flex;flex-direction:column"
					>
						${recycleRows({ items: data, renderRow, ...params })}
					</div>
				</div>`,
				outer,
			);
	draw(items);
	await waitUntil(() => rowsOf(outer).length > 0);
	await settle(4);
	return {
		outer,
		scroller: outer.querySelector<HTMLElement>('#scroll')!,
		host: outer.querySelector<HTMLElement>('.pool-host')!,
		draw,
		rows: () => rowsOf(outer),
		active: () => rowsOf(outer).filter((row) => !row.hasAttribute('inert')),
		metrics: () =>
			outer.querySelector<MetricsHost>('.pool-host')!.recycleRowsMetrics!,
		spacerHeight: () =>
			outer.querySelector<HTMLElement>('.row-pool-spacer')!.style.height,
	};
};

suite('live row measurement (H3/H4/H5)', () => {
	test('a recycled same-size row measures its new index (H3 re-arm)', async () => {
		// 300 rows of one identical size (80px) against the 48px estimate:
		// ResizeObserver reports size CHANGES only, so a recycled row keeps
		// silent at a same-size rebind and the new index never measures —
		// 3/15 indexes ever measured and a permanent 32px overlap without the
		// re-arm (evidence R3:d).
		const route = await poolRoute(makeItems(300, 80));
		const metrics = route.metrics();
		assert.isAbove(
			metrics.measuredIndexes.size,
			0,
			'the mount window measured',
		);

		// Slide the window well past the mount indexes — every slot rebinds.
		for (let step = 0; step < 30; step += 1) {
			route.scroller.scrollTop += 80;
			await nextFrame();
		}
		await settle(5);

		const active = route.active();
		assert.isAtLeast(active.length, 10, 'a full window of rows is active');
		for (const row of active) {
			assert.isTrue(
				metrics.measuredIndexes.has(row.index!),
				`index ${row.index} measured after its rebind (${metrics.measuredIndexes.size} measured)`,
			);
		}

		// The measured heights must own the layout: no overlap and no gap —
		// spacing equals the real 80px, not the 48px estimate.
		const placed = active
			.slice()
			.sort((a, b) => a.index! - b.index!)
			.map((row) => ({
				index: row.index!,
				top: row.getBoundingClientRect().top,
			}));
		for (let i = 1; i < placed.length; i += 1) {
			assert.closeTo(
				placed[i].top - placed[i - 1].top,
				80 * (placed[i].index - placed[i - 1].index),
				0.5,
				'rows space exactly by their measured height (no overlap)',
			);
		}
		// eslint-disable-next-line no-console
		console.log(
			'[heights-live]',
			JSON.stringify({
				window: active.length,
				measuredEver: metrics.measuredIndexes.size,
				collected: metrics.collected,
				applied: metrics.applied,
			}),
		);
	}).timeout(30000);

	test('a measurement delivered for a rebound slot is dropped (H4)', async () => {
		// A hand-driven ResizeObserver reproduces the measure↔rebind race:
		// the entry is delivered for one binding and flushed after the slot
		// has rebound. Writes stay on the collect→rAF pipeline throughout.
		const realRO = window.ResizeObserver,
			deliveries: ((entries: ResizeObserverEntry[]) => void)[] = [];
		class FakeRO {
			readonly targets = new Set<Element>();
			constructor(callback: ResizeObserverCallback) {
				deliveries.push((entries) => callback(entries, this));
			}
			observe(target: Element): void {
				this.targets.add(target);
			}
			unobserve(target: Element): void {
				this.targets.delete(target);
			}
			disconnect(): void {
				this.targets.clear();
			}
		}
		window.ResizeObserver = FakeRO as unknown as typeof ResizeObserver;
		try {
			const route = await poolRoute(makeItems(60, 40));
			const metrics = route.metrics(),
				deliver = (row: RowEl, height: number) =>
					deliveries[deliveries.length - 1]([
						{
							target: row,
							borderBoxSize: [{ blockSize: height }],
						} as unknown as ResizeObserverEntry,
					]),
				row = route.active()[0],
				staleHeight = route.spacerHeight();

			// Delivered for the current binding…
			deliver(row, 80);
			// …then the slot rebinds (all-new refs) before the rAF flush.
			route.draw(makeItems(60, 40, 'v2'));
			await settle(2);

			assert.equal(
				metrics.staleMeasuresDropped,
				1,
				'the measure↔rebind race drops the stale measurement',
			);
			assert.equal(metrics.applied, 0, 'and nothing reaches the model');
			assert.equal(
				route.spacerHeight(),
				staleHeight,
				'the height model never takes the stale height (cache intact)',
			);

			// Positive control: a delivery for the CURRENT binding lands.
			const fresh = route.active()[0];
			deliver(fresh, 60);
			await settle(2);
			assert.equal(metrics.applied, 1, 'a current measurement lands');
			assert.isTrue(
				metrics.measuredIndexes.has(fresh.index!),
				'on the index it was delivered for',
			);
			assert.equal(metrics.staleMeasuresDropped, 1, 'and is not dropped');
		} finally {
			window.ResizeObserver = realRO;
		}
	}).timeout(30000);

	test('measure="sync" lands with 0 px transient at a height change (H5)', async () => {
		// R3:c model: heights change on the same positions (same ids, new
		// refs). The transient is the spacing error sampled in the post-commit
		// microtask — before any paint.
		const spacingError = (route: PoolRoute, expected: number): number => {
			const placed = route
				.active()
				.slice()
				.sort((a, b) => a.index! - b.index!)
				.map((row) => ({
					index: row.index!,
					top: row.getBoundingClientRect().top,
				}));
			let error = 0;
			for (let i = 1; i < placed.length; i += 1) {
				error = Math.max(
					error,
					Math.abs(
						placed[i].top -
							placed[i - 1].top -
							expected * (placed[i].index - placed[i - 1].index),
					),
				);
			}
			return error;
		};

		const sync = await poolRoute(makeItems(30, 40), { measure: 'sync' });
		sync.draw(makeItems(30, 80, 'row'));
		await drainMicrotasks();
		assert.closeTo(
			spacingError(sync, 80),
			0,
			0.5,
			'measure="sync": 0 px transient before the first paint',
		);

		// The default transition trades the transient for no forced layout:
		// estimates hold until the RO corrections land — ≤ 1 painted frame.
		const ro = await poolRoute(makeItems(30, 40));
		ro.draw(makeItems(30, 80, 'row'));
		await drainMicrotasks();
		assert.isAbove(
			spacingError(ro, 80),
			1,
			'the default keeps the estimate transient (corrected pre-paint)',
		);
		await settle(4);
		assert.closeTo(
			spacingError(ro, 80),
			0,
			0.5,
			'and the RO corrections settle it within a frame',
		);
	}).timeout(30000);
});
