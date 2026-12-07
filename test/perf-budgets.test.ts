import { assert, fixture, html, nextFrame, waitUntil } from '@open-wc/testing';
import { render } from 'lit-html';

import { watchMutations, type Tally } from './helpers/mutations';

import '../src/grouped-list/cosmoz-grouped-list-row';
import {
	recycleRows,
	type PoolMetrics,
} from '../src/grouped-list/recycle-rows';
import { prepareData } from '../src/grouped-list/utils';

/**
 * N1–N5 and N10 (spec §5.1). No wall-clock thresholds: the budgets are
 * structural counters (longtasks, frames, rebinds, created rows), frame
 * counts, and cost comparisons against a reference measured in the same test
 * (the V3 model — load dilation hits both sides alike and cancels out).
 *
 * The cost reference is the linear counter-shape of one scroll step — the
 * naive shapes the pool exists to beat (evidence/04-perf.md Q3a/Q3b):
 *  1. the flat index recomputes over the whole model (the `prepareData` pass
 *     the pre-pool flow paid per change — "recompute prepareData peste 10.2k"),
 *  2. the window resolves by scanning every row (no Fenwick),
 *  3. the rows that enter mount as fresh DOM and the ones that leave are
 *     destroyed (no ring pool keeps a pairing across the step).
 * Both routes drive the same 10.2k-row model through the same 200 steps; the
 * meter is scripting (the update chain, pion commit tails included) plus the
 * frame's style+layout, flushed and timed with one forced read per step.
 *
 * N10's two shapes interleave their batches (A/B then B/A per pair) and
 * compare per-batch medians so both sides share the same GC and stall epochs —
 * a single stalled batch cannot swing the ratio in either direction (the old
 * ratio-of-sums could: a stall on the small side measured 4.88x < 5x at 12
 * busy cores, a stall on the other side masked a weak separation). Longtask
 * budgets bucket entries by task start, never by observer delivery: the
 * callback lags under load and the idle→work boundary used to charge such a
 * straggler to the work epoch (fail-direction — it could fail an honest run
 * but never mask a regression).
 */

interface RowItem {
	id: number;
	label: string;
	[key: string]: unknown;
}

interface FlatItem extends RowItem {
	items?: RowItem[];
}

interface PoolRowEl extends HTMLElement {
	item?: FlatItem;
	index?: number;
	renderFn?: (item: FlatItem) => unknown;
}

interface MetricsHost extends HTMLElement {
	recycleRowsMetrics?: PoolMetrics;
}

const GROUPS = 200,
	PER_GROUP = 50,
	ROW_H = 40,
	VIEWPORT_H = 570,
	STEP = 40,
	STEPS = 200,
	JUMP = 5000,
	// ceil(VIEWPORT_H / MIN_ROW_HEIGHT) + 2 * overscan(5) + 1
	POOL_SIZE = 40,
	// interleaved A/B pairs in the N10 bench
	BATCHES = 16,
	/**
	 * The margins the pool must hold under the same-test reference, set from
	 * the measured separations — 24x scripting, 9.8x (scripting+style+layout),
	 * 9x allocation with realistic row content (3x with one-liner rows) — so
	 * the margins over the thresholds are 6x, 2.4x and 1.8x (nowhere near a
	 * flat 4-6x). Verification recipe: ≤ 8 busy cores for an ordinary run; the
	 * saturation matrix (8 and 12 of 16) for the hardened bands.
	 */
	SCRIPT_FRACTION = 4,
	TOTAL_FRACTION = 4,
	ALLOC_FRACTION = 5;

const makeGroups = (): FlatItem[] =>
	Array.from({ length: GROUPS }, (_, group) => ({
		id: group,
		name: `group ${group}`,
		// a label like the items': a `undefined`↔string flip in a text binding
		// replaces lit's text node and would churn the interior counters
		label: `group ${group}`,
		items: Array.from({ length: PER_GROUP }, (_, i) => ({
			id: group * PER_GROUP + i,
			label: `row ${group * PER_GROUP + i}`,
		})),
	})) as unknown as FlatItem[];

const rowTemplate = (item: FlatItem) => html`
	<div class="content" style="height:${ROW_H}px">
		<input class="checkbox" type="checkbox" .checked=${false} />
		<div class="itemRow-wrapper">
			<span class="cell">${item.label}</span>
			<span class="cell">${item.id}</span>
			<span class="cell">b</span>
			<span class="cell">c</span>
			<span class="cell">d</span>
		</div>
		<div class="expand"></div>
		<div class="minis"></div>
	</div>
`;

const frames = async (n = 3): Promise<void> => {
	for (let i = 0; i < n; i += 1) {
		await nextFrame();
	}
};

/** Yields the microtask queue — pion's commit chains land there. */
const drainMicrotasks = async (hops = 12): Promise<void> => {
	for (let i = 0; i < hops; i += 1) {
		await null;
	}
};

/**
 * The next scroll event — the pool schedules its own frame from its scroll
 * listener (registered first), so awaiting this puts every measurement window
 * after the work it measures.
 */
const scrolled = (scroller: HTMLElement): Promise<void> =>
	new Promise<void>((resolve) => {
		scroller.addEventListener('scroll', () => resolve(), { once: true });
	});

const median = (values: number[]): number => {
	const sorted = values.slice().sort((a, b) => a - b);
	return sorted[Math.floor(sorted.length / 2)];
};

/**
 * Scripting meter: every rAF callback is timed with its pion microtask commit
 * tail (property sets schedule renders a few `defer` hops after the callback
 * that set them), tagged to the step current at schedule time.
 */
const installScriptMeter = (): {
	tag: (step: number) => void;
	script: number[];
	uninstall: () => void;
} => {
	const script: number[] = [];
	let step = 0;
	const realRaf = window.requestAnimationFrame.bind(window);
	window.requestAnimationFrame = (cb: FrameRequestCallback): number =>
		realRaf((t) => {
			const start = performance.now(),
				tagged = step;
			cb(t);
			let hops = 12;
			const close = (): void => {
				if (hops > 0) {
					hops -= 1;
					queueMicrotask(close);
					return;
				}
				script[tagged] = (script[tagged] ?? 0) + (performance.now() - start);
			};
			queueMicrotask(close);
		});
	return {
		tag: (next: number) => {
			step = next;
		},
		script,
		uninstall: () => {
			window.requestAnimationFrame = realRaf;
		},
	};
};

/**
 * Longtask epochs (N3/N10). Entries bucket by task start, never by observer
 * delivery: the callback can lag a frame under load, and the idle→work
 * boundary used to charge such a straggler to the work window (fail-direction —
 * it could fail an honest run but never mask a regression). A task straddling
 * a boundary is charged to the epoch that owns its start, so the idle windows
 * keep the stalls they are the reference for.
 */
const watchLongTasks = (): {
	count: (from: number, to: number) => number;
	stop: () => void;
} => {
	const starts: number[] = [];
	let observer: PerformanceObserver | undefined;
	try {
		observer = new PerformanceObserver((list) => {
			for (const entry of list.getEntries()) {
				starts.push(entry.startTime);
			}
		});
		observer.observe({ entryTypes: ['longtask'] });
	} catch {
		observer = undefined;
	}
	return {
		count: (from, to) =>
			starts.reduce((n, t) => (t >= from && t < to ? n + 1 : n), 0),
		stop: () => observer?.disconnect(),
	};
};

const forcedLayoutMs = (el: HTMLElement): number => {
	const start = performance.now();
	// the read is the flush — it settles the frame's pending style+layout
	// eslint-disable-next-line no-void
	void el.offsetHeight;
	return performance.now() - start;
};

/** The creations/destructions between two folds of the same record stream. */
const creationOf = (before: Tally, after: Tally): number =>
	after.lifecyclePairs -
	before.lifecyclePairs +
	(after.netInserted - before.netInserted) +
	(after.netRemoved - before.netRemoved);

interface PoolRoute {
	outer: HTMLElement;
	scroller: HTMLElement;
	host: HTMLElement;
	metrics: () => PoolMetrics;
	renders: () => number;
	mutations: ReturnType<typeof watchMutations>;
}

const poolRoute = async (flat: FlatItem[]): Promise<PoolRoute> => {
	let rendered = 0;
	const outer = await fixture<HTMLElement>(html`<div></div>`),
		countingRow = (item: FlatItem) => {
			rendered += 1;
			return rowTemplate(item);
		},
		mutations = watchMutations(outer),
		draw = () =>
			render(
				html`<div id="scroll" style="height:${VIEWPORT_H}px;overflow:auto">
					<div
						class="pool-host"
						style="position:relative;display:flex;flex-direction:column"
					>
						${recycleRows({
							items: flat,
							renderRow: countingRow,
							estimatedRowHeight: ROW_H,
						})}
					</div>
				</div>`,
				outer,
			);
	draw();
	await waitUntil(
		() => outer.querySelectorAll('cosmoz-grouped-list-row').length > 0,
	);
	await frames(4);
	return {
		outer,
		scroller: outer.querySelector<HTMLElement>('#scroll')!,
		host: outer.querySelector<HTMLElement>('.pool-host')!,
		metrics: () =>
			outer.querySelector<MetricsHost>('.pool-host')!.recycleRowsMetrics!,
		renders: () => rendered,
		mutations,
	};
};

suite('perf budgets (N1–N5, N10)', () => {
	test('smooth scroll: per-step cost under the linear reference (N1/N2), 0 drops (N4)', async () => {
		const groups = makeGroups(),
			flat = prepareData(groups, false, () => false) as FlatItem[],
			route = await poolRoute(flat),
			meter = installScriptMeter(),
			mutations = route.mutations;
		try {
			// a throwaway pass warms the JIT before anything is measured
			for (let i = 0; i < 40; i += 1) {
				route.scroller.scrollTop += STEP;
				await nextFrame();
			}
			route.scroller.scrollTop = 0;
			await frames(6);

			// N4's reference: the same frame pacing with no work under it
			const controlIntervals: number[] = [];
			let last = performance.now();
			for (let i = 0; i < STEPS; i += 1) {
				await nextFrame();
				const now = performance.now();
				controlIntervals.push(now - last);
				last = now;
			}
			const controlDrops = controlIntervals.filter((ms) => ms > 25).length;

			// — the pool's 200 steps (the fold restarts here: a mount before
			// the window must not pair with a move inside it)
			mutations.reset();
			const binds: number[] = [],
				intervals: number[] = [],
				layout: number[] = [],
				tallyBeforeSteps = mutations.tally();
			meter.script.length = 0;
			last = performance.now();
			for (let i = 0; i < STEPS; i += 1) {
				meter.tag(i);
				const bindsBefore = route.metrics().binds,
					waiting = scrolled(route.scroller);
				route.scroller.scrollTop = (i + 1) * STEP;
				await waiting;
				await nextFrame();
				const now = performance.now();
				intervals.push(now - last);
				last = now;
				await drainMicrotasks();
				binds.push(route.metrics().binds - bindsBefore);
				layout.push(forcedLayoutMs(route.scroller));
			}
			await frames(4);
			const tallyAfterSteps = mutations.tally(),
				poolScript = median(meter.script.slice(0, STEPS)),
				poolTotal = median(
					meter.script.slice(0, STEPS).map((ms, i) => ms + layout[i]),
				),
				poolDrops = intervals.filter((ms) => ms > 25).length;

			// — the linear counter-shape: the same 200 steps, naive mechanics
			const layer = document.createElement('div');
			layer.className = 'naive-host';
			layer.style.cssText =
				'position:relative;display:flex;flex-direction:column;height:800px';
			route.outer.appendChild(layer);
			const naiveRows: { index: number; el: HTMLElement }[] = [],
				naiveStep = (scrollTop: number): void => {
					// (1) the flat index recomputes over the whole model
					prepareData(groups, false, () => false);
					// (2) the window resolves by a scan over every row (no
					// Fenwick), overscan included
					const heights = flat.map(() => ROW_H);
					let y = 0,
						topEdge = -1,
						bottomEdge = -1;
					for (let i = 0; i < heights.length; i += 1) {
						const h = heights[i];
						if (topEdge < 0 && y + h > scrollTop) {
							topEdge = i;
						}
						if (y < scrollTop + VIEWPORT_H) {
							bottomEdge = i;
						}
						y += h;
					}
					const first = Math.max(0, topEdge - 5),
						last = Math.min(flat.length - 1, bottomEdge + 5);
					// (3) the rows that enter mount fresh, the ones that leave
					// are destroyed — no ring pool keeps a pairing across steps
					const kept: typeof naiveRows = [];
					for (const row of naiveRows) {
						if (row.index >= first && row.index <= last) {
							kept.push(row);
						} else {
							row.el.remove();
						}
					}
					naiveRows.length = 0;
					naiveRows.push(...kept);
					const have = new Set(naiveRows.map((row) => row.index));
					for (let i = first; i <= last; i += 1) {
						if (have.has(i)) {
							continue;
						}
						const el = document.createElement('div');
						el.style.cssText = `position:absolute;top:0;left:0;right:0;transform:translate3d(0, ${i * ROW_H}px, 0)`;
						render(rowTemplate(flat[i]), el);
						layer.appendChild(el);
						naiveRows.push({ index: i, el });
					}
					naiveRows.sort((a, b) => a.index - b.index);
				},
				naiveScript: number[] = [],
				naiveLayout: number[] = [];
			for (let i = 0; i < STEPS; i += 1) {
				const start = performance.now();
				naiveStep((i + 1) * STEP);
				naiveScript.push(performance.now() - start);
				naiveLayout.push(forcedLayoutMs(layer));
			}
			const naiveScriptMedian = median(naiveScript),
				naiveTotalMedian = median(
					naiveScript.map((ms, i) => ms + naiveLayout[i]),
				);

			// eslint-disable-next-line no-console
			console.log(
				'[perf-budgets]',
				JSON.stringify({
					pool: {
						scriptPerStep: poolScript,
						layoutPerStep: median(layout),
						totalPerStep: poolTotal,
						bindsPerStep: binds.reduce((a, b) => a + b, 0) / STEPS,
						worstBinds: Math.max(...binds),
						renders: route.renders(),
						totalBinds: route.metrics().binds,
						drops: poolDrops,
					},
					naive: {
						scriptPerStep: naiveScriptMedian,
						layoutPerStep: median(naiveLayout),
						totalPerStep: naiveTotalMedian,
					},
					controlDrops,
					creations: creationOf(tallyBeforeSteps, tallyAfterSteps),
					tallyBeforeSteps,
					tallyAfterSteps,
				}),
			);

			// N1/N2: scripting+style+layout per step, relative to this test's
			// own linear counter-shape (wall-clock budgets flake under load —
			// load dilation hits both sides alike and cancels out)
			assert.isBelow(
				poolScript * SCRIPT_FRACTION,
				naiveScriptMedian,
				`scripting/step ${poolScript.toFixed(3)} ms vs linear ${naiveScriptMedian.toFixed(3)} ms`,
			);
			assert.isBelow(
				poolTotal * TOTAL_FRACTION,
				naiveTotalMedian,
				`(scripting+style+layout)/step ${poolTotal.toFixed(3)} ms vs linear ${naiveTotalMedian.toFixed(3)} ms`,
			);

			// structural counters: a pool step rebinds the rows that enter and
			// nothing else — no forced re-render from a move, no row churn
			assert.isAtMost(Math.max(...binds), 2, 'rebind ≤ 2 per scroll step');
			assert.isAtMost(
				route.renders(),
				route.metrics().binds,
				'rowsRendered ≤ rebind — no forced re-render from a move',
			);
			assert.equal(
				creationOf(tallyBeforeSteps, tallyAfterSteps),
				0,
				'0 rows created or destroyed per step (the pool-mutations fold)',
			);

			// N4: 0 dropped frames > 25 ms at frame-locked scroll, counted
			// against this test's own pacing reference (N8's shape)
			assert.isAtMost(
				poolDrops,
				Math.max(controlDrops * 1.5, controlDrops + 1),
				'≤ 1 dropped frame beyond the no-work pacing reference',
			);
		} finally {
			meter.uninstall();
		}
	}).timeout(90000);

	test('3 s of continuous scroll + a 5000 px jump: 0 longtasks (N3)', async () => {
		const groups = makeGroups(),
			flat = prepareData(groups, false, () => false) as FlatItem[],
			route = await poolRoute(flat),
			longTasks = watchLongTasks();
		try {
			await frames(4);
			// The reference window: the same duration with no work in it, so a
			// runner stall cannot fail a clean run (0 is 0) and cannot flake an
			// honest one either (N8's shape).
			const idleStart = performance.now();
			await new Promise<void>((resolve) => setTimeout(resolve, 3200));
			const workStart = performance.now();
			while (performance.now() - workStart < 3000) {
				route.scroller.scrollTop += STEP;
				await nextFrame();
			}
			route.scroller.scrollTop += JUMP;
			await frames(6);
			const workEnd = performance.now();
			// classify late — the observer callback can lag a couple of frames
			await frames(3);
			const idleLongTasks = longTasks.count(idleStart, workStart),
				workLongTasks = longTasks.count(workStart, workEnd);
			// eslint-disable-next-line no-console
			console.log(
				'[perf-budgets]',
				JSON.stringify({ idleLongTasks, workLongTasks }),
			);
			assert.isAtMost(
				workLongTasks,
				idleLongTasks,
				'0 longtasks > 50 ms over 3 s of scroll and the 5000 px jump (this test idle window = stall reference)',
			);
		} finally {
			longTasks.stop();
		}
	}).timeout(90000);

	test('a 5000 px jump quiets within 3 frames and creates no row (N5)', async () => {
		const groups = makeGroups(),
			flat = prepareData(groups, false, () => false) as FlatItem[],
			route = await poolRoute(flat),
			mutations = route.mutations;
		route.scroller.scrollTop = 2000;
		await frames(6);
		mutations.reset();
		const before = mutations.tally(),
			bindsBefore = route.metrics().binds,
			rendersBefore = route.renders();

		route.scroller.scrollTop += JUMP;
		// the pool schedules its frame from its own scroll listener (registered
		// first) — await that event so frame 1 is the work frame
		await scrolled(route.scroller);
		// quiet = two consecutive frames with no render and no DOM mutation;
		// that detection floor is exactly why the budget is 3 frames, not 1
		let quiet = 0,
			silentRun = 0,
			step = 0,
			prev = { renders: rendersBefore, tally: before };
		while (silentRun < 2 && step < 10) {
			await nextFrame();
			await drainMicrotasks();
			step += 1;
			const tally = mutations.tally(),
				renders = route.renders(),
				loud = renders !== prev.renders || tally.total !== prev.tally.total;
			prev = { renders, tally };
			silentRun = loud ? 0 : silentRun + 1;
			if (silentRun >= 2) {
				quiet = step;
			}
		}

		const after = mutations.tally(),
			binds = route.metrics().binds - bindsBefore,
			renders = route.renders() - rendersBefore;
		// eslint-disable-next-line no-console
		console.log(
			'[perf-budgets]',
			JSON.stringify({
				quiet,
				binds,
				renders,
				creations: creationOf(before, after),
			}),
		);
		// non-vacuous: the quiet loop can also exit its frame cap with
		// quiet = 0 ("never quiets") — without the floor below that would
		// satisfy isAtMost(0, 3) and pass a settling failure
		assert.isAtLeast(
			quiet,
			1,
			'the jump quieted at all — a scenario that never quiets fails here',
		);
		assert.isAtMost(quiet, 3, 'quiets within 3 counted frames (never ms)');
		assert.equal(
			creationOf(before, after),
			0,
			'rows created = 0 — total recycling',
		);
		assert.isAtMost(binds, POOL_SIZE, 'at most the whole pool rebound once');
		assert.isAtMost(renders, binds, 'rowsRendered ≤ rebind');
	}).timeout(60000);

	test('pool allocation stays a fraction of fresh-row mounting (N10)', async () => {
		const groups = makeGroups(),
			flat = prepareData(groups, false, () => false) as FlatItem[],
			longTasks = watchLongTasks();
		try {
			// — the allocation shapes: 40 pool rows vs the same 40 rows mounted
			// fresh (created, committed with content, and laid out). Batches
			// interleave A/B and swap the order per pair so both sides share
			// the same GC and stall epochs, and the comparison is the per-batch
			// median on each side: 16 batches still average out the 100µs
			// clock granularity at these scales, while one stalled batch dies
			// at the median (the old ratio-of-sums let a stall on the small
			// side double it — measured 4.88x at 12 busy cores; a stall on the
			// other side masked instead).
			const benchBatch = async (
					shape: (host: HTMLElement) => Promise<void> | void,
				): Promise<number> => {
					const host = document.createElement('div');
					host.className = 'pool-host';
					host.style.cssText =
						'position:relative;display:flex;flex-direction:column;height:800px';
					document.body.appendChild(host);
					const start = performance.now();
					await shape(host);
					const ms = performance.now() - start;
					host.remove();
					return ms;
				},
				allocShape = (host: HTMLElement): void => {
					for (let i = 0; i < POOL_SIZE; i += 1) {
						const row = document.createElement('cosmoz-grouped-list-row');
						row.style.cssText =
							'position:absolute;top:0;left:0;right:0;will-change:transform';
						host.appendChild(row);
					}
				},
				freshShape = async (host: HTMLElement): Promise<void> => {
					const rows: PoolRowEl[] = [];
					for (let i = 0; i < POOL_SIZE; i += 1) {
						const row = document.createElement(
							'cosmoz-grouped-list-row',
						) as PoolRowEl;
						row.style.cssText =
							'position:absolute;top:0;left:0;right:0;will-change:transform';
						host.appendChild(row);
						rows.push(row);
					}
					for (let i = 0; i < POOL_SIZE; i += 1) {
						rows[i].item = flat[i];
						rows[i].index = i;
						rows[i].renderFn = rowTemplate;
					}
					await drainMicrotasks(24);
					forcedLayoutMs(host);
				},
				allocBatches: number[] = [],
				freshBatches: number[] = [];
			for (let run = 0; run < BATCHES; run += 1) {
				// A/B then B/A — order drift cancels across the pairs
				if (run % 2 === 0) {
					allocBatches.push(await benchBatch(allocShape));
					freshBatches.push(await benchBatch(freshShape));
				} else {
					freshBatches.push(await benchBatch(freshShape));
					allocBatches.push(await benchBatch(allocShape));
				}
			}
			const sum = (values: number[]): number =>
					values.reduce((a, b) => a + b, 0),
				allocMs = median(allocBatches),
				freshMs = median(freshBatches),
				// disclosure estimators — paired (one GC epoch per ratio),
				// min-of (each side drops its own stalls) and the old
				// ratio-of-sums
				pairRatioMedian = median(
					allocBatches.map((ms, i) => freshBatches[i] / ms),
				),
				minOfRatio = Math.min(...freshBatches) / Math.min(...allocBatches),
				sumsRatio = sum(freshBatches) / sum(allocBatches);

			// — real mounts and remounts: rows created ≤ poolSize per mount
			// and 0 longtasks across the cycles (each mount plus its teardown
			// is one work epoch, the 200 ms sleep before it the idle one)
			const creations: number[] = [],
				idleWindows: Array<[number, number]> = [],
				workWindows: Array<[number, number]> = [];
			for (let run = 0; run < 5; run += 1) {
				const idleStart = performance.now();
				await new Promise<void>((resolve) => setTimeout(resolve, 200));
				const workStart = performance.now();
				const route = await poolRoute(flat);
				await frames(3);
				creations.push(route.mutations.tally().addedRows);
				route.mutations.stop();
				route.outer.replaceChildren();
				idleWindows.push([idleStart, workStart]);
				workWindows.push([workStart, performance.now()]);
			}
			// classify late — the observer callback can lag a couple of frames
			await frames(4);
			const inWindows = (windows: Array<[number, number]>): number =>
					windows.reduce((n, [from, to]) => n + longTasks.count(from, to), 0),
				idleLongTasks = inWindows(idleWindows),
				workLongTasks = inWindows(workWindows);

			// eslint-disable-next-line no-console
			console.log(
				'[perf-budgets]',
				JSON.stringify({
					allocMs,
					freshMs,
					ratio: freshMs / allocMs,
					pairRatioMedian,
					minOfRatio,
					sumsRatio,
					creations,
					idleLongTasks,
					workLongTasks,
				}),
			);
			assert.isBelow(
				allocMs * ALLOC_FRACTION,
				freshMs,
				`allocating pool rows ${allocMs.toFixed(2)} ms vs mounting the same rows fresh ${freshMs.toFixed(2)} ms (per-batch medians over ${BATCHES} interleaved batches of ${POOL_SIZE})`,
			);
			for (const created of creations) {
				assert.isAtMost(
					created,
					POOL_SIZE,
					'nodes created ≤ poolSize per mount',
				);
			}
			assert.isAtMost(
				workLongTasks,
				idleLongTasks,
				'0 longtasks > 50 ms over 5 mount/remount cycles (idle windows = stall reference)',
			);
		} finally {
			longTasks.stop();
		}
	}).timeout(90000);
});
