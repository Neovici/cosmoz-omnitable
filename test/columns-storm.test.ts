import { assert, html, nextFrame, waitUntil } from '@open-wc/testing';

import {
	ignoreResizeObserverLoopErrors,
	setupOmnitableFixture,
} from './helpers/utils';

import '../src/cosmoz-omnitable-columns.ts';
import '../src/cosmoz-omnitable.js';
import { renderItem as defaultRenderItem } from '../src/lib/render-item';
import type { HostRenderItem } from '../src/lib/types';

/**
 * N8 (spec §5.1/A8): a resize storm — 120 width events over 2 s — settles the
 * column-set application to the rows instead of applying it per event. The
 * production path applies at the leading edge and 150 ms after the last
 * change (the set lands at drag end) and reaches rows as property updates —
 * 0 rows re-renderized (A4).
 *
 * Two baselines frame the claim, both on the same storm in this same test:
 * - a settle far past the measurement = the fluid width writes alone. Those
 *   stay per frame by design (drag feedback), and on this harness they are
 *   the whole remaining frame cost — so the assertable form of "≤ 1 cadru >
 *   25 ms" is "≤ 1 drop beyond the width-write reference".
 * - the pre-A4 flow applied per event (fresh `renderItem` identity per event,
 *   the flow 04-perf.md Q3d measured at 57–58 dropped frames; naive and
 *   rAF-coalescing coincide at one event per frame) as an INVERTED threshold:
 *   it must stay loud here, so a metric "optimized" into silence breaks the
 *   suite instead of hiding a regression.
 *
 * Drops are counted structurally: rAF intervals over 25 ms.
 *
 * The stall bands (longtasks, dropped frames) are adaptive — ratio, a generous
 * floor, and a 1/3 share of the `perEvent` arm — because a reference must
 * dilate with the measured arm's exposure (anti-flaky rule). `control` applies
 * nothing, so its raw count under-reads the burst noise that lands on the work
 * arm (honest-vs-control spread measured −34…+16 drops and 0…5 longtasks across
 * the saturation matrix, the victim varying per run), while `perEvent` is
 * exactly the shape a broken debounce takes (97 applies per storm) and scales
 * with load and apply exposure. The floors sit at ~2× the worst measured honest
 * burst and stay under the per-event arm at every measured load (98–108 drops
 * vs 7–55 honest; its longtasks 0→3–4 at 14–15 of 16 busy cores, tens under
 * deeper starvation), so apply-per-event still trips them. The
 * load-independent trap is structural: `applies`, `minGap`, `rowRenders`.
 */

interface RowItem {
	id: number;
	[name: string]: unknown;
}

interface ColumnsCarrierEl extends HTMLElement {
	columns?: unknown[];
}

interface OmnitableEl extends HTMLElement {
	shadowRoot: ShadowRoot;
	renderItem: HostRenderItem;
	resizeSettleMs: number;
}

interface RowEl extends HTMLElement {
	item?: RowItem;
	index?: number;
}

interface StormResult {
	/** Column-set applications (re-layouts) seen on the row targets. */
	applies: number;
	applyAt: number[];
	/** `renderFn` invocations — rows re-renderized by the set change. */
	rowRenders: number;
	drops: number;
	maxFrame: number;
	longTasks: number;
}

// Many narrow columns: 3–6 stay in the grid over the sweep while the rest sit
// in each row's expand area. A row re-render redraws every block of the row
// (the pre-A4 cost) while the fluid width writes re-lay-out only the cells.
const NAMES = Array.from({ length: 24 }, (_, i) => `c${i}`);
const EVENTS = 120,
	STEADY = 200;

const makeItems = (count: number): RowItem[] =>
	Array.from({ length: count }, (_, id) => ({
		id,
		...Object.fromEntries(NAMES.map((name) => [name, `${name} ${id}`])),
	}));

const frames = async (n = 3): Promise<void> => {
	for (let i = 0; i < n; i += 1) {
		await nextFrame();
	}
};

/**
 * Constant-speed sweep (a splitter drag): ~75 px of width per event crosses a
 * collapse threshold every few events, with no slow stretch where a change
 * would look isolated and re-open the settle window mid-storm.
 */
/**
 * Constant-speed sweep (a splitter drag) across the collapse thresholds. The
 * band spans ~4 columns and turns every 20 events: the set then changes every
 * few events (well inside the settle window — a drag is one burst, never a
 * series of isolated changes) while staying 3–7 columns visible.
 */
const widthAt = (i: number): number => {
	const phase = (i % 10) / 5,
		triangle = phase < 1 ? phase : 2 - phase;
	return Math.round(164 + triangle * 80);
};

const minGap = (at: number[]): number => {
	let gap = Number.POSITIVE_INFINITY;
	for (let i = 1; i < at.length; i += 1) {
		gap = Math.min(gap, at[i] - at[i - 1]);
	}
	return gap;
};

ignoreResizeObserverLoopErrors(setup, teardown);

suite('resize storm (N8)', () => {
	// Three storms plus their tails on one grid — one budget for the whole
	// comparison, and the reference lives in the same test.
	test('the column set settles per debounce window, never per event', async () => {
		const items = makeItems(60),
			renders = new Map<number, number[]>(),
			countingRenderItem: HostRenderItem = (item, index, params) => {
				const row = item as RowItem;
				renders.set(row.id, [
					...(renders.get(row.id) ?? []),
					performance.now(),
				]);
				return defaultRenderItem(item, index, params);
			},
			omnitable = (await setupOmnitableFixture(
				html`
					<cosmoz-omnitable
						style="width: ${STEADY}px; height: 1200px"
						.renderItem=${countingRenderItem}
					>
						${NAMES.map(
							(name) =>
								html`<cosmoz-omnitable-column
									name=${name}
									value-path=${name}
									title=${name}
									width="20"
									min-width="10"
									flex="0"
								></cosmoz-omnitable-column>`,
						)}
					</cosmoz-omnitable>
				`,
				items,
			)) as OmnitableEl,
			rows = () =>
				Array.from(
					omnitable.shadowRoot.querySelectorAll<RowEl>(
						'cosmoz-grouped-list-row',
					),
				);

		await waitUntil(() => rows().length > 0);
		await frames(5);

		// one observer for the whole test, entries bucketed by task start —
		// never by delivery: the callback can lag a frame under load and used
		// to charge the previous arm's straggler to the current one
		const longTaskStarts: number[] = [];
		let observer: PerformanceObserver | undefined;
		try {
			observer = new PerformanceObserver((list) => {
				for (const entry of list.getEntries()) {
					longTaskStarts.push(entry.startTime);
				}
			});
			observer.observe({ entryTypes: ['longtask'] });
		} catch {
			observer = undefined;
		}

		const storm = async (
			settleMs: number,
			preA4: boolean,
		): Promise<StormResult> => {
			omnitable.resizeSettleMs = settleMs;
			omnitable.renderItem = countingRenderItem;
			omnitable.style.width = `${STEADY}px`;
			await frames(5);
			renders.clear();
			const applyAt: number[] = [],
				intervals: number[] = [],
				winStart = performance.now();
			const collapseTarget = () =>
				rows()[0]?.querySelector<ColumnsCarrierEl>(
					'cosmoz-omnitable-item-expand',
				)?.columns;
			let last = performance.now(),
				applied = collapseTarget();
			for (let i = 0; i < EVENTS; i += 1) {
				omnitable.style.width = `${widthAt(i)}px`;
				// the pre-A4 flow: each event also minted a fresh renderer
				// identity, so the set reached rows as full row re-renders
				if (preA4) {
					omnitable.renderItem = (item, index, params) => {
						const row = item as RowItem;
						renders.set(row.id, [
							...(renders.get(row.id) ?? []),
							performance.now(),
						]);
						return defaultRenderItem(item, index, params);
					};
				}
				await new Promise<void>((resolve) => {
					requestAnimationFrame(() => resolve());
				});
				const now = performance.now();
				intervals.push(now - last);
				last = now;
				const columns = collapseTarget();
				if (columns !== undefined && columns !== applied) {
					applied = columns;
					applyAt.push(now);
				}
			}
			// the settled application lands 150 ms after the last event — the
			// drag-end frame the evidence accepted as its single dropped frame
			await new Promise<void>((resolve) => setTimeout(resolve, 300));
			await frames(4);
			const columns = collapseTarget();
			if (columns !== undefined && columns !== applied) {
				applyAt.push(performance.now());
			}
			const winEnd = performance.now();
			return {
				applies: applyAt.length,
				applyAt,
				rowRenders: [...renders.values()].reduce(
					(sum, at) => sum + at.length,
					0,
				),
				drops: intervals.filter((ms) => ms > 25).length,
				maxFrame: Math.max(...intervals),
				longTasks: longTaskStarts.filter((t) => t >= winStart && t < winEnd)
					.length,
			};
		};

		// a throwaway storm warms the JIT before anything is measured
		await storm(600000, false);
		// reference: the same storm with a settle far past the measurement —
		// the fluid width writes alone (they stay per frame by design)
		const control = await storm(600000, false),
			debounce = await storm(150, false),
			// the equal-exposure reference: apply-per-event on the A4 path —
			// what a broken debounce does. The stall bands take a 1/3 share of
			// it, and it must stay loud (asserted below) or they go vacuous.
			perEvent = await storm(0, false),
			// pre-A4 flow applied per event — naive scheduling; rAF-coalescing
			// coincides at one event per frame (Q3d: 58 vs 57 drops). Last: its
			// row churn allocates, and a GC in a later run is free frame noise.
			naive = await storm(0, true);
		observer?.disconnect();
		// eslint-disable-next-line no-console
		console.log(
			'[columns-storm]',
			JSON.stringify({ control, perEvent, naive, debounce }),
		);

		assert.equal(control.applies, 0, 'the reference run applies nothing');
		assert.equal(
			control.rowRenders,
			0,
			'and re-renders no row (the width writes are the only work)',
		);

		// N8's structural contract: ≤ 1 re-layout per debounce window, and the
		// set reaches rows as property updates — never as row re-renders
		assert.isAtMost(
			debounce.applies,
			3,
			'the set applies at the leading edge and once at drag end',
		);
		assert.isAtLeast(
			minGap(debounce.applyAt),
			150,
			'≤ 1 re-layout per 150 ms debounce window',
		);
		assert.equal(
			debounce.rowRenders,
			0,
			'0 rows re-renderized — the set is a property update (A4)',
		);
		assert.isAtMost(
			debounce.longTasks,
			Math.max(
				control.longTasks * 2,
				control.longTasks + 10,
				perEvent.longTasks / 3,
			),
			'0 longtasks > 50 ms within the adaptive stall band (2x the width-write reference, +10 floor, 1/3 of the per-event arm)',
		);
		assert.isAtMost(
			debounce.drops,
			Math.max(control.drops * 1.5, control.drops + 40, perEvent.drops / 3),
			'one dropped frame > 25 ms at most, within the adaptive stall band over the fluid width writes (1.5x the reference, +40 floor, 1/3 of the per-event arm)',
		);
		// inverted-loud: the equal-exposure arm must stay loud — a metric
		// "optimized" into silence would make the bands above vacuous
		assert.isAtLeast(
			perEvent.drops,
			EVENTS / 2,
			'the apply-per-event storm stays loud — a silenced metric fails here',
		);

		// inverted baseline — deliberately brittle upward: if the metric goes
		// silent the measured 57–58 drops must fail loudly here
		assert.isAtLeast(
			naive.rowRenders,
			EVENTS * rows().length,
			'the pre-A4 flow re-renders every row on every event',
		);
		assert.isAtLeast(
			naive.drops,
			20,
			'naive/rAF-coalescing drops ≥ 20 frames — the measured storm, not an optimized-away metric',
		);
		assert.isAbove(
			naive.drops,
			debounce.drops,
			'relative: settling beats per-event application on the same storm',
		);
	}).timeout(60000);
});
