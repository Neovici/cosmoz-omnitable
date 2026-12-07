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
	params: { measure?: 'ro' | 'sync'; estimatedRowHeight?: number } = {},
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
		// estimates hold until the RO corrections land.
		const ro = await poolRoute(makeItems(30, 40));
		ro.draw(makeItems(30, 80, 'row'));
		await drainMicrotasks();
		assert.isAbove(
			spacingError(ro, 80),
			1,
			'the default keeps the estimate transient (no forced layout)',
		);
		// The "≤ 1 painted frame" claim, pinned tolerantly instead of prose:
		// the frames until the spacing converges are COUNTED here and bounded
		// with one frame of measurement-delivery slack.
		let frames = 0;
		while (spacingError(ro, 80) > 0.5 && frames < 5) {
			await nextFrame();
			frames += 1;
		}
		// eslint-disable-next-line no-console
		console.log(
			'[heights-live]',
			JSON.stringify({ roCorrectionFrames: frames }),
		);
		assert.isAtMost(
			frames,
			2,
			'the RO corrections converge within ~1 frame (tolerant: ≤ 2)',
		);
		assert.closeTo(
			spacingError(ro, 80),
			0,
			0.5,
			'and the converged spacing is exact',
		);
	}).timeout(30000);

	/**
	 * The review's probe: one row ABOVE the window grows 40 → 440 px through
	 * the real pipeline. 60 rows leave scroll room, so a double compensation
	 * measures as 800 px (never clamped to one), and everything at or above
	 * the anchor is measured first — the estimate refit then cannot move the
	 * anchor's prefix and the height model changes by the one delta only.
	 * `scrollTop` must follow it exactly once (N6) and the threshold row must
	 * not drift: a second compensation on top of the flush's own moves the
	 * scroll 2× and slides the anchor off by the delta.
	 */
	const aboveWindowGrowth = async (params: {
		measure?: 'ro' | 'sync';
	}): Promise<{ scrollDelta: number; anchorShiftTopPx: number }> => {
		const route = await poolRoute(makeItems(60, 40), params),
			rowAt = (index: number): RowEl =>
				route.rows().find((row) => row.index === index)!,
			metrics = route.metrics();
		for (let index = 0; index <= 10; index += 1) {
			assert.isTrue(
				metrics.measuredIndexes.has(index),
				`precondition: row ${index} measured — the refit cannot move the anchor`,
			);
		}
		route.scroller.scrollTop = 400;
		await settle(3);
		const anchorRow = rowAt(10),
			beforeScroll = route.scroller.scrollTop,
			beforeTop = anchorRow.getBoundingClientRect().top;
		// Row 7 — overhang above the visible window — grows by 400 px.
		route.draw(
			makeItems(60, 40).map((item) =>
				item.id === 7 ? { ...item, h: 440 } : item,
			),
		);
		await settle(5);
		return {
			scrollDelta: route.scroller.scrollTop - beforeScroll,
			anchorShiftTopPx: rowAt(10).getBoundingClientRect().top - beforeTop,
		};
	};

	test('a height change above the window moves scrollTop exactly one delta', async () => {
		const { scrollDelta, anchorShiftTopPx } = await aboveWindowGrowth({
			measure: 'ro',
		});
		// eslint-disable-next-line no-console
		console.log(
			'[anchor-stability]',
			JSON.stringify({ measure: 'ro', scrollDelta, anchorShiftTopPx }),
		);
		assert.closeTo(
			scrollDelta,
			400,
			0.5,
			'scrollTop moves exactly the 400 px delta — one N6 compensation, never 2×',
		);
		assert.closeTo(
			anchorShiftTopPx,
			0,
			0.5,
			'anchorShiftTopPx === 0 — the threshold row holds its viewport position',
		);
	}).timeout(30000);

	test('control: measure="sync" compensates the same change exactly once', async () => {
		const { scrollDelta, anchorShiftTopPx } = await aboveWindowGrowth({
			measure: 'sync',
		});
		// eslint-disable-next-line no-console
		console.log(
			'[anchor-stability]',
			JSON.stringify({ measure: 'sync', scrollDelta, anchorShiftTopPx }),
		);
		assert.closeTo(scrollDelta, 400, 0.5, 'sync control: exactly one delta');
		assert.closeTo(anchorShiftTopPx, 0, 0.5, 'sync control: 0 px anchor drift');
	}).timeout(30000);

	/**
	 * Review #1276's identity-change edge: a measurement whose N6 rule skips
	 * the compensation (its old bottom sits exactly on the window threshold)
	 * still remaps the threshold — onto the row just measured in this very
	 * flush. Re-anchoring then holds an anchor that was not calibrated before
	 * the frame, and the estimate refit moves the scroll under it. The stamp
	 * is per key and re-checked on the anchor CURRENT at apply time, so the
	 * remapped row keeps the first-calibration exemption and pixels stay the
	 * source of truth. Hand-driven ResizeObserver: measured/unmeasured rows
	 * are chosen exactly.
	 */
	test('a threshold remapped into an unmeasured row never moves the scroll', async () => {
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
			// 60 × 40 px against a 40 px estimate: unmeasured rows price at the
			// measured average ONLY after a refit, so the refit is what would
			// move an uncalibrated anchor's prefix.
			const route = await poolRoute(makeItems(60, 40), {
					estimatedRowHeight: 40,
				}),
				rowAt = (index: number): RowEl =>
					route.rows().find((row) => row.index === index)!,
				deliver = (row: RowEl, height: number) =>
					deliveries[deliveries.length - 1]([
						{
							target: row,
							borderBoxSize: [{ blockSize: height }],
						} as unknown as ResizeObserverEntry,
					]);
			// every row but 4 and 9 measures 40 — row 10 (the threshold below)
			// is calibrated, row 4 keeps its estimate above the window
			for (const index of [0, 1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15]) {
				deliver(rowAt(index), 40);
			}
			await settle(3);
			route.scroller.scrollTop = 400;
			await settle(3);

			// Row 9 grows 40 → 440: its old bottom sits exactly on the 400 px
			// threshold, so the N6 rule skips the compensation — and the model
			// change remaps the threshold onto row 9, measured in THIS flush.
			deliver(rowAt(9), 440);
			await settle(5);

			// The refit re-prices unmeasured row 4 (40 → the 66.7 px average),
			// moving row 9's prefix — the compensation the stamp must refuse.
			assert.closeTo(
				route.scroller.scrollTop,
				400,
				0.5,
				'scrollTop is untouched — pixels stay the source of truth under an uncalibrated anchor',
			);
			// eslint-disable-next-line no-console
			console.log(
				'[anchor-stability]',
				JSON.stringify({
					measure: 'ro-remap',
					scrollTop: route.scroller.scrollTop,
				}),
			);
		} finally {
			window.ResizeObserver = realRO;
		}
	}).timeout(30000);
});
