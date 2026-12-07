import { assert, fixture, html, nextFrame, waitUntil } from '@open-wc/testing';
import { render } from 'lit-html';

import '../src/grouped-list/cosmoz-grouped-list-row';
import {
	recycleRows,
	type PoolMetrics,
} from '../src/grouped-list/recycle-rows';

/**
 * N9 (spec §5.1): 0 "ResizeObserver loop…" errors over pool scenarios,
 * WITHOUT any error suppressor — the collect→rAF pipeline (A2) never writes
 * from inside the observer callback. Detection matches
 * `@lit-labs/virtualizer/support/resize-observer-errors.js`: the two loop
 * messages arrive as window error events (console: 0). The inverted sanity
 * runs the same scenarios with a synchronous write in the RO callback — the
 * measured 25–26-error shape — and must trip the detector.
 */

interface RowItem {
	id: number;
	label: string;
	expanded: boolean;
}

interface MetricsHost extends HTMLElement {
	recycleRowsMetrics?: PoolMetrics;
}

const isROLoopMessage = (message: unknown): boolean =>
	typeof message === 'string' &&
	(message.includes('ResizeObserver loop limit exceeded') ||
		message.includes(
			'ResizeObserver loop completed with undelivered notifications',
		));

/** Counts the loop messages for as long as it is installed. */
const installDetector = (): (() => number) => {
	let errors = 0;
	const handler = (event: Event): void => {
		if (isROLoopMessage((event as ErrorEvent).message)) {
			errors += 1;
		}
	};
	window.addEventListener('error', handler);
	return () => {
		window.removeEventListener('error', handler);
		return errors;
	};
};

const rowsOf = (root: ParentNode): HTMLElement[] =>
	Array.from(root.querySelectorAll<HTMLElement>('cosmoz-grouped-list-row'));

const makeItems = (count: number): RowItem[] =>
	Array.from({ length: count }, (_, id) => ({
		id,
		label: `row ${id}`,
		expanded: false,
	}));

const renderRow = (item: RowItem) => html`
	<div class="content" style="height:${item.expanded === true ? 80 : 40}px">
		${item.label}
	</div>
`;

interface PoolRoute {
	outer: HTMLElement;
	scroller: HTMLElement;
	host: HTMLElement;
	draw: (data: RowItem[]) => void;
	metrics: () => PoolMetrics;
}

const poolRoute = async (items: RowItem[]): Promise<PoolRoute> => {
	const outer = await fixture<HTMLElement>(html`<div></div>`),
		draw = (data: RowItem[]) =>
			render(
				html`<div id="scroll" style="height:300px;overflow:auto">
					<div
						class="pool-host"
						style="position:relative;display:flex;flex-direction:column"
					>
						${recycleRows({ items: data, renderRow })}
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
		host: outer.querySelector<HTMLElement>('.pool-host')!,
		draw,
		metrics: () =>
			outer.querySelector<MetricsHost>('.pool-host')!.recycleRowsMetrics!,
	};
};

/** The Q3e program: 30 × (expand/collapse + scroll) over the pool. */
const runScenario = async (
	route: PoolRoute,
	items: RowItem[],
): Promise<void> => {
	let data = items;
	for (let round = 0; round < 30; round += 1) {
		data = data.map((item, index) =>
			index % 50 === round % 50 ? { ...item, expanded: !item.expanded } : item,
		);
		route.draw(data);
		route.scroller.scrollTop += round % 2 === 0 ? 240 : -120;
		await nextFrame();
		await nextFrame();
	}
};

suite('no ResizeObserver loop errors (N9)', () => {
	test('30 expand/collapse + scroll rounds: 0 loop errors, no suppressor', async () => {
		const readErrors = installDetector(),
			route = await poolRoute(makeItems(2000)),
			metrics = route.metrics();
		await runScenario(route, makeItems(2000));
		const errors = readErrors();
		// eslint-disable-next-line no-console
		console.log(
			'[ro-errors]',
			JSON.stringify({
				mode: 'collect-then-raf',
				errors,
				collected: metrics.collected,
				applied: metrics.applied,
			}),
		);
		assert.equal(errors, 0, '0 "ResizeObserver loop…" errors (N9)');
		assert.isAbove(
			metrics.collected,
			50,
			'the measurement pipeline was live throughout',
		);
	}).timeout(60000);

	test('a synchronous write in the RO callback trips the detector (inverted)', async () => {
		// The `measureMode:'sync'` spike shape: the RO callback writes the
		// spacer height — the host observed by this very observer follows it,
		// closing the measure→write→measure loop (25–26 errors measured).
		// The intentional loop surfaces as uncaught errors to the harness and
		// to the console, so those two channels are wrapped for the duration
		// (the repo's `ignoreResizeObserverLoopErrors` shape) — the window
		// `error` listener above counts the messages first and sees every one.
		// The N9 scenario itself runs with nothing wrapped.
		const readErrors = installDetector(),
			route = await poolRoute(makeItems(2000)),
			spacer = route.outer.querySelector<HTMLElement>('.row-pool-spacer')!,
			previousOnError = window.onerror,
			// eslint-disable-next-line no-console
			previousConsoleError = console.error;
		let toggle = 0;
		const looping = new ResizeObserver(() => {
			toggle += 1;
			spacer.style.height = `${2000 + (toggle % 2)}px`;
		});
		try {
			window.onerror = function (
				this: Window,
				...args: Parameters<NonNullable<Window['onerror']>>
			) {
				if (isROLoopMessage(args[0])) {
					return true;
				}
				return previousOnError?.apply(this, args);
			};
			// eslint-disable-next-line no-console
			console.error = function (...args: unknown[]) {
				const first: { message?: unknown } | string | null | undefined =
					args[0];
				// An RO loop error event carries `error: null` — the harness logs
				// that message-less report; drop it with the matched messages.
				if (
					first == null ||
					isROLoopMessage(typeof first === 'string' ? first : first?.message)
				) {
					return;
				}
				previousConsoleError(...args);
			};
			looping.observe(route.host);
			await runScenario(route, makeItems(2000));
		} finally {
			looping.disconnect();
			window.onerror = previousOnError;
			// eslint-disable-next-line no-console
			console.error = previousConsoleError;
		}
		const errors = readErrors();
		// eslint-disable-next-line no-console
		console.log(
			'[ro-errors]',
			JSON.stringify({ mode: 'sync-write-in-ro', errors }),
		);
		assert.isAtLeast(
			errors,
			25,
			'the detector sees the loop a synchronous RO write generates (the spike measured 25–26)',
		);
	}).timeout(60000);
});
