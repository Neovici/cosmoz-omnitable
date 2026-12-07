/* eslint-disable max-lines */
import { perform } from '@neovici/cfg/web/perform.js';
import { assert, fixture, html, nextFrame, waitUntil } from '@open-wc/testing';
import { nothing, render } from 'lit-html';

import { ignoreResizeObserverLoopErrors } from './helpers/utils';

import '../src/grouped-list/cosmoz-grouped-list-row';
import '../src/grouped-list/index';
import { recycleRows } from '../src/grouped-list/recycle-rows';

/**
 * T2 (spec §8.2): Tab order, parking and focus pinning in the row pool —
 * measured with real browser input only (`page.keyboard.press`, `mouse.wheel`,
 * `mouse.click`), never synthetic events. Focus stops are asserted on
 * uid/index, never on absolute DOM position: the pool reorders between
 * presses, so DOM positions are not monotone (03-tab-focus.md, Q2a).
 */

interface RowItem {
	id: number;
	label: string;
	expanded?: boolean;
	group?: boolean;
	h?: number;
	[key: string]: unknown;
}

interface Stop {
	uid: string | null;
	f: string | null;
	parked: boolean;
	stale: boolean;
}

interface RowEl extends HTMLElement {
	item?: RowItem;
	index?: number;
}

ignoreResizeObserverLoopErrors(setup, teardown);

const ROW_H = 40;

/** Row focusables in tab order; the closed-shadow pair comes last (Q2b). */
const focusablesOf = (item: RowItem): string[] =>
	item.group === true
		? ['g0', 'g1', 'sf-btn', 'sf-input']
		: [
				'f0',
				'f1',
				'f2',
				...(item.expanded === true ? ['f3', 'f4'] : []),
				'sf-btn',
				'sf-input',
			];

const makeItems = (count: number, prefix = 'row'): RowItem[] =>
	Array.from({ length: count }, (_, id) => ({
		id,
		label: `${prefix} ${id}`,
		expanded: id % 37 === 5,
		group: id % 25 === 13,
	}));

const renderRow = (item: RowItem, index: number) => html`
	<div
		class="content"
		data-uid="i${index}"
		data-item=${item.label}
		style="height:${item.h ?? (item.expanded === true ? 160 : ROW_H)}px"
	>
		${
			item.group === true
				? html`<button data-f="g0">fold</button><input data-f="g1" />`
				: html`
						<input type="checkbox" data-f="f0" />
						<input class="c-input" data-f="f1" />
						<button data-f="f2">x</button>
						${
							item.expanded === true
								? html`<button data-f="f3">e</button
										><button data-f="f4">e2</button>`
								: nothing
						}
					`
		}
		<sf-focus-host mode="closed"></sf-focus-host>
	</div>
`;

/**
 * Focusable content in a CLOSED shadow root: invisible to `activeElement`
 * from the outside, so its focus state is mirrored on the host's dataset
 * (the 03-tab-focus.md probe, `[inner=sf-btn]` / `[inner=sf-input]`).
 */
class SfFocusHost extends HTMLElement {
	root: ShadowRoot;

	constructor() {
		super();
		this.root = this.attachShadow({
			mode: this.getAttribute('mode') === 'open' ? 'open' : 'closed',
		});
		this.root.innerHTML =
			'<button class="sf-btn">sf</button><input class="sf-input" />';
		for (const el of Array.from(this.root.querySelectorAll('button, input'))) {
			el.addEventListener('focus', () => {
				this.dataset.inner = el.className;
			});
			el.addEventListener('blur', () => {
				delete this.dataset.inner;
			});
		}
	}

	focusInner(which: string): void {
		this.root.querySelector<HTMLElement>(`.${which}`)!.focus();
	}
}

customElements.define('sf-focus-host', SfFocusHost);

/** Page-side probes; the perform callbacks run on the server, no closures. */
const installProbes = (): void => {
	const w = window as unknown as Record<string, unknown>;
	if (w.__probes === true) {
		return;
	}
	w.__probes = true;
	w.__events = [];
	document.addEventListener(
		'blur',
		() => (w.__events as string[]).push('blur'),
		true,
	);
	document.addEventListener(
		'focusout',
		() => (w.__events as string[]).push('focusout'),
		true,
	);
	w.__activeStop = (): Stop => {
		const el = document.activeElement;
		if (!(el instanceof Element)) {
			return { uid: null, f: null, parked: false, stale: false };
		}
		const row = el.closest('cosmoz-grouped-list-row'),
			content = el.closest('[data-uid]');
		return {
			uid: content?.getAttribute('data-uid') ?? el.id ?? null,
			f: el.getAttribute('data-f') ?? el.getAttribute('data-inner') ?? null,
			parked: row?.hasAttribute('inert') ?? false,
			stale: row?.hasAttribute('data-stale-item') ?? false,
		};
	};
	w.__drain = (): string[] => {
		const events = w.__events as string[];
		w.__events = [];
		return events;
	};
	w.__focus = (id: string) => {
		document.getElementById(id)?.focus();
	};
	w.__focusStop = (uid: string, f: string) => {
		const content = document.querySelector(`[data-uid="${uid}"]`);
		if (f.startsWith('sf-')) {
			content?.querySelector('sf-focus-host')?.focusInner(f);
			return;
		}
		content?.querySelector<HTMLElement>(`[data-f="${f}"]`)?.focus();
	};
	w.__rowOfUid = (uid: string) => {
		const content = document.querySelector(`[data-uid="${uid}"]`),
			row = content?.closest('cosmoz-grouped-list-row');
		return {
			label: content?.getAttribute('data-item') ?? null,
			bound: (row as RowEl | null)?.item?.label ?? null,
			index: (row as RowEl | null)?.index ?? null,
			parked: row?.hasAttribute('inert') ?? false,
			stale: row?.hasAttribute('data-stale-item') ?? false,
			visibility: row ? getComputedStyle(row).visibility : null,
		};
	};
};

/** Real Tab / Shift+Tab presses; one stop read per press, frame-aligned. */
const pressStops = (count: number, key: string): Promise<Stop[]> =>
	perform(
		async ({ page }, presses: number, k: string) => {
			const stops: Stop[] = [];
			for (let i = 0; i < presses; i += 1) {
				await page.keyboard.press(k);
				stops.push(
					await page.evaluate(
						() =>
							new Promise((resolve) => {
								requestAnimationFrame(() =>
									requestAnimationFrame(() =>
										resolve(
											(
												window as unknown as { __activeStop: () => Stop }
											).__activeStop(),
										),
									),
								);
							}),
					),
				);
			}
			return stops;
		},
		count,
		key,
	);

/** Real wheel scroll over the scroller, then let the pool catch up. */
const wheelBy = (delta: number): Promise<unknown> =>
	perform(async ({ page }, dy: number) => {
		const rect = (await page.evaluate(() => {
			const box = document.querySelector('#scroll')!.getBoundingClientRect();
			return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
		})) as { x: number; y: number };
		await page.mouse.move(rect.x, rect.y);
		await page.mouse.wheel(0, dy);
		await page.evaluate(
			() =>
				new Promise((resolve) =>
					requestAnimationFrame(() =>
						requestAnimationFrame(() =>
							requestAnimationFrame(() => resolve(undefined)),
						),
					),
				),
		);
	}, delta);

const visibleUids = (): Promise<(string | null)[]> =>
	perform(async ({ page }) =>
		page.evaluate(() => {
			const box = document.querySelector('#scroll')!.getBoundingClientRect(),
				found: (string | null)[] = [];
			for (const content of Array.from(
				document.querySelectorAll('[data-uid]'),
			)) {
				const rect = content.getBoundingClientRect();
				if (rect.bottom > box.top && rect.top < box.bottom) {
					found.push(content.getAttribute('data-uid'));
				}
			}
			return found;
		}),
	);

const readProbe = (
	uid: string,
): Promise<{
	events: string[];
	stop: Stop;
	row: Record<string, unknown>;
}> =>
	perform(
		async ({ page }, target: string) =>
			page.evaluate((what: string) => {
				const w = window as unknown as {
					__drain: () => string[];
					__activeStop: () => Stop;
					__rowOfUid: (uid: string) => Record<string, unknown>;
				};
				return {
					events: w.__drain(),
					stop: w.__activeStop(),
					row: w.__rowOfUid(what),
				};
			}, target),
		uid,
	);

const focusStop = (uid: string, f: string): Promise<unknown> =>
	perform(
		async ({ page }, target: string, which: string) => {
			await page.evaluate(
				(p: { uid: string; f: string }) => {
					const w = window as unknown as {
						__focusStop: (uid: string, f: string) => void;
						__drain: () => string[];
					};
					w.__drain();
					w.__focusStop(p.uid, p.f);
				},
				{ uid: target, f: which },
			);
			await page.evaluate(
				() =>
					new Promise((resolve) =>
						requestAnimationFrame(() =>
							requestAnimationFrame(() => resolve(undefined)),
						),
					),
			);
		},
		uid,
		f,
	);

const rowsOf = (root: ParentNode): RowEl[] =>
	Array.from(root.querySelectorAll<RowEl>('cosmoz-grouped-list-row'));

interface PoolRoute {
	outer: HTMLElement;
	scroller: HTMLElement;
	host: HTMLElement;
	items: RowItem[];
	draw: (data: RowItem[]) => void;
	rows: () => RowEl[];
}

const poolRoute = async (
	items: RowItem[],
	height = 400,
	overscan?: number,
): Promise<PoolRoute> => {
	const outer = await fixture<HTMLElement>(html`<div></div>`),
		draw = (data: RowItem[]) =>
			render(
				html`<button id="before">before</button>
					<div id="scroll" style="height:${height}px;overflow:auto">
						<div
							class="pool-host"
							style="position:relative;display:flex;flex-direction:column"
						>
							${recycleRows({ items: data, renderRow, overscan })}
						</div>
					</div>
					<button id="after">after</button>`,
				outer,
			);
	installProbes();
	draw(items);
	await waitUntil(() => rowsOf(outer).length > 0);
	await nextFrame();
	await nextFrame();
	return {
		outer,
		scroller: outer.querySelector<HTMLElement>('#scroll')!,
		host: outer.querySelector<HTMLElement>('.pool-host')!,
		items,
		draw,
		rows: () => rowsOf(outer),
	};
};

/**
 * The stop walk keyed on row uids (`i12` → 12). Non-row exits (`after`) stay
 * in the sequence as themselves — dropping them let an exit pass the +1 chain
 * unnoticed (review #1275 n1).
 */
const rowSequence = (stops: readonly Stop[]): (number | string)[] => {
	const seen: (number | string)[] = [];
	for (const stop of stops) {
		if (stop.uid === null) {
			continue;
		}
		const uid = /^i\d+$/u.test(stop.uid) ? Number(stop.uid.slice(1)) : stop.uid;
		if (seen[seen.length - 1] !== uid) {
			seen.push(uid);
		}
	}
	return seen;
};

const domTabSeq = (): Promise<number[]> =>
	perform(async ({ page }) =>
		page.evaluate(() => {
			const seq: number[] = [];
			for (const row of Array.from(
				document.querySelectorAll('cosmoz-grouped-list-row'),
			)) {
				if (row.hasAttribute('inert')) {
					continue;
				}
				seq.push(
					Number(
						row.querySelector('[data-uid]')!.getAttribute('data-uid')!.slice(1),
					),
				);
			}
			return seq;
		}),
	);

const focusId = (id: string): Promise<unknown> =>
	perform(
		async ({ page }, target: string) =>
			page.evaluate((which: string) => {
				(window as unknown as { __focus: (what: string) => void }).__focus(
					which,
				);
			}, target),
		id,
	);

const settle = (): Promise<unknown> =>
	perform(async ({ page }) =>
		page.evaluate(
			() =>
				new Promise((resolve) =>
					requestAnimationFrame(() =>
						requestAnimationFrame(() => resolve(undefined)),
					),
				),
		),
	);

suite('tab order and focus safety (T2)', () => {
	suite('Q2a — DOM order = visual order', () => {
		test('tab follows the visual order after scroll and recycling', async () => {
			await poolRoute(makeItems(100));
			await wheelBy(840);

			const visible = await visibleUids();
			assert.isAbove(visible.length, 0, 'rows are visible in the scrollport');

			await focusId('before');
			const stops = await pressStops(100, 'Tab'),
				rows = rowSequence(stops);

			for (let i = 1; i < rows.length; i += 1) {
				assert.isNumber(
					rows[i],
					`stop ${i} is a row stop (got ${String(rows[i])})`,
				);
				assert.equal(
					rows[i],
					(rows[i - 1] as number) + 1,
					`focus walks the visual order step +1 (got ${rows.join(',')})`,
				);
			}
			for (const uid of visible) {
				assert.include(
					rows,
					Number(uid!.slice(1)),
					`visible row ${uid} is tabbable`,
				);
			}
			for (const stop of stops) {
				assert.isFalse(stop.parked, 'a parked row never takes focus');
				assert.match(
					stop.uid ?? '',
					/^i\d+$/u,
					'focus never leaves the list mid-traversal',
				);
			}
		}).timeout(60000);

		test('pure ring order shows tab jumps (characterization)', async () => {
			const route = await poolRoute(makeItems(100));
			// Rules disabled before the scroll recycles anything: DOM order is
			// frozen at ring (slot) order — the pre-R2.a shape this PR fixes.
			route.host.moveBefore = () => undefined;
			await wheelBy(840);

			// Tab follows DOM order (proven with real presses in the fixed-mode
			// test), so the characterization reads the derived tab order right
			// after the scroll: uid/index based, never absolute DOM position.
			// A full press run would be masked by mid-traversal rebinding.
			const domSeq = await domTabSeq(),
				jumps = domSeq
					.slice(1)
					.filter((row, index) => row !== domSeq[index] + 1).length;

			assert.isAbove(
				jumps,
				0,
				`ring DOM order makes Tab jump between visual rows (${domSeq.join(',')})`,
			);
			assert.notEqual(
				domSeq[0],
				Math.min(...domSeq),
				'the first Tab skips the visual-first rows (the measured Q2a defect)',
			);

			// One real press confirms Tab really enters at the rotated head.
			await focusId('before');
			const stops = await pressStops(1, 'Tab');
			assert.equal(
				Number(stops[0].uid!.slice(1)),
				domSeq[0],
				'real Tab lands in the DOM-order head, not the visual one',
			);
		}).timeout(60000);
	});

	suite('Q2b/R2.d — parked rows are inaccessible', () => {
		test('tab and hit-testing skip parked rows entirely', async () => {
			const route = await poolRoute(makeItems(40), 200);
			const parkedCount = route
				.rows()
				.filter((row) => row.hasAttribute('inert')).length;
			assert.isAbove(parkedCount, 0, 'the pool holds parked rows');

			await focusId('before');
			const stops = await pressStops(30, 'Tab');
			for (const stop of stops) {
				assert.isFalse(stop.parked, 'Tab never lands in a parked row');
			}

			// A parked row stacked on an active row's checkbox must not take
			// the click — `inert` cuts hit-testing (and `visibility` paints).
			const hit = (await perform(async ({ page }) =>
				page.evaluate(() => {
					const scroll = document
							.querySelector('#scroll')!
							.getBoundingClientRect(),
						rows = Array.from(
							document.querySelectorAll('cosmoz-grouped-list-row'),
						);
					const parked = rows.find((row) => row.hasAttribute('inert'))!;
					let active = rows[0];
					for (const row of rows) {
						const box = row
							.querySelector('[data-f="f0"]')
							?.getBoundingClientRect();
						if (
							!row.hasAttribute('inert') &&
							box != null &&
							box.top >= scroll.top &&
							box.bottom <= scroll.bottom
						) {
							active = row;
							break;
						}
					}
					const target = active.querySelector<HTMLElement>('[data-f="f0"]')!;
					target.setAttribute('data-test-target', '');
					const box = target.getBoundingClientRect();
					parked.setAttribute('data-test-parked', '');
					(parked as HTMLElement).style.transform = (
						active as HTMLElement
					).style.transform;
					const at = (x: number, y: number): string | null => {
						const hitEl = document.elementFromPoint(x, y);
						return hitEl?.closest('[data-test-parked]') != null
							? 'parked'
							: (hitEl?.getAttribute('data-f') ?? hitEl?.tagName ?? null);
					};
					const center = {
						x: box.left + box.width / 2,
						y: box.top + box.height / 2,
					};
					const guarded = at(center.x, center.y);
					// Inverted threshold (the documented hazard): with BOTH
					// park guards removed the row steals the click. Hit-testing
					// cannot tell the halves apart — `inert` alone already cuts
					// it (Q2e(5)); `visibility` is the paint half, guarded by
					// the staleness-parking probes.
					parked.removeAttribute('inert');
					(parked as HTMLElement).style.visibility = 'visible';
					const naive = at(center.x, center.y);
					parked.setAttribute('inert', '');
					(parked as HTMLElement).style.visibility = 'hidden';
					return { guarded, naive, x: center.x, y: center.y };
				}),
			)) as {
				guarded: string | null;
				naive: string | null;
				x: number;
				y: number;
			};

			assert.equal(hit.guarded, 'f0', 'the click reaches the row underneath');
			assert.equal(
				hit.naive,
				'parked',
				'without parking it is stolen (documented)',
			);

			await perform(
				async ({ page }, x: number, y: number) => {
					await page.mouse.click(x, y);
					await page.evaluate(
						() =>
							new Promise((resolve) =>
								requestAnimationFrame(() =>
									requestAnimationFrame(() => resolve(undefined)),
								),
							),
					);
				},
				hit.x,
				hit.y,
			);
			const checked = (await perform(async ({ page }) =>
				page.evaluate(
					() =>
						document.querySelector<HTMLInputElement>('[data-test-target]')!
							.checked,
				),
			)) as boolean;
			assert.isTrue(checked, 'the real click checked the underlying checkbox');
		}).timeout(60000);

		test('tab from the last focusable (closed shadow) leaves the list', async () => {
			const route = await poolRoute(makeItems(40), 200);
			// Scroll to the list end: the last row is the last active row and
			// the window cannot extend past it.
			route.scroller.scrollTop = route.scroller.scrollHeight;
			await nextFrame();
			await nextFrame();

			await perform(async ({ page }) => {
				await page.evaluate(() => {
					const w = window as unknown as {
						__focusStop: (uid: string, f: string) => void;
					};
					const rows = Array.from(
						document.querySelectorAll('[data-uid]'),
					).filter(
						(content) =>
							!content
								.closest('cosmoz-grouped-list-row')!
								.hasAttribute('inert'),
					);
					const last = rows[rows.length - 1].getAttribute('data-uid')!;
					w.__focusStop(last, 'sf-input');
				});
			});
			const focused = (await perform(async ({ page }) =>
				page.evaluate(() =>
					(window as unknown as { __activeStop: () => Stop }).__activeStop(),
				),
			)) as Stop;
			assert.equal(focused.f, 'sf-input', 'closed-shadow probe sees the focus');

			const stops = await pressStops(1, 'Tab');
			assert.equal(stops[0].uid, 'after', 'Tab lands right after the list');
			assert.isFalse(stops[0].parked, 'never in a parked row');
		}).timeout(60000);
	});

	suite('Q2c/R2.b — moves and scroll under focus', () => {
		test('brutal scroll under focus pins the row (0 blur/focusout)', async () => {
			await poolRoute(makeItems(5000));
			const canMove = (await perform(async ({ page }) =>
				page.evaluate(
					() => typeof document.createElement('div').moveBefore === 'function',
				),
			)) as boolean;
			assert.isTrue(
				canMove,
				'Chromium must use the moveBefore path — the insertBefore fallback is banned here',
			);

			await focusStop('i5', 'f1');
			await wheelBy(3000);

			const result = await readProbe('i5');
			assert.deepEqual(
				result.events,
				[],
				'no blur/focusout — the pinned row is never parked or moved away',
			);
			assert.equal(result.stop.uid, 'i5', 'focus stays on the same item');
			assert.equal(result.stop.f, 'f1', 'and on the same focusable');
			assert.equal(result.row.bound, 'row 5', 'the row keeps its item (R2.c)');
			assert.isFalse(result.row.parked, 'a focused row is never parked');
			assert.isFalse(
				result.row.stale,
				'unchanged data: the binding is current, no stale mark',
			);

			// moveBefore on a focused row is state-preserving: 0 events.
			await perform(async ({ page }) => {
				await page.evaluate(() => {
					const row = document
						.querySelector('[data-uid="i5"]')!
						.closest('cosmoz-grouped-list-row')!;
					const parent = row.parentNode!;
					const ref = Array.from(parent.childNodes).find(
						(node) =>
							node !== row &&
							(node as HTMLElement).localName === 'cosmoz-grouped-list-row',
					)!;
					parent.moveBefore(row, ref);
				});
			});
			await settle();
			const after = await readProbe('i5');
			assert.deepEqual(
				after.events,
				[],
				'moveBefore keeps focus with 0 blur/focusout events',
			);
			assert.equal(after.stop.uid, 'i5', 'focus survives the move');
		}).timeout(60000);
	});

	suite('Q2d/R2.e — continuous traversal across the viewport boundary', () => {
		test('220 Tab + 100 Shift+Tab walk row by row without gaps or exits', async () => {
			const items = makeItems(5000);
			await poolRoute(items);

			await focusId('before');
			const down = await pressStops(220, 'Tab'),
				up = await pressStops(100, 'Shift+Tab');

			const expected: { uid: string; f: string }[] = [];
			for (let i = 0; i < items.length && expected.length < 220; i += 1) {
				for (const f of focusablesOf(items[i])) {
					expected.push({ uid: `i${i}`, f });
				}
			}

			down.forEach((stop, i) => {
				assert.equal(stop.uid, expected[i].uid, `press ${i + 1}: row walk`);
				assert.equal(
					stop.f,
					expected[i].f,
					`press ${i + 1}: focusable walk inside ${expected[i].uid}`,
				);
				assert.isFalse(stop.parked, `press ${i + 1}: never a parked row`);
			});
			up.forEach((stop, i) => {
				const want = expected[220 - 2 - i];
				assert.equal(stop.uid, want.uid, `shift press ${i + 1}: row walk back`);
				assert.equal(stop.f, want.f, `shift press ${i + 1}: focusable back`);
			});
		}).timeout(120000);
	});

	suite('F7 — a focused row freezes on dead data', () => {
		test('dead item under focus: frozen, marked, rebinds at focusout', async () => {
			const route = await poolRoute(makeItems(30, 'v1'), 200);
			await focusStop('i5', 'f1');

			// Immutable refresh where item 5 dies (ids shift). Same template
			// identity: a root template switch would tear down the pool.
			route.draw(makeItems(30, 'v2').filter((item) => item.id !== 5));
			await nextFrame();
			await nextFrame();

			const frozen = await readProbe('i5');
			assert.deepEqual(
				frozen.events,
				[],
				'F7: freezing emits 0 blur/focusout (parking would blit to body)',
			);
			assert.isTrue(frozen.row.stale, 'the frozen row wears data-stale-item');
			assert.equal(
				frozen.row.label,
				'v1 5',
				'the row still shows the dead item',
			);
			// Counterexample as inverted threshold: rebinding to another item
			// under focus would silently move the edit. It must not happen.
			assert.notInclude(
				(frozen.row.bound as string) ?? '',
				'v2',
				'the focused row is NOT rebound to another item (forbidden)',
			);
			assert.equal(frozen.row.bound, 'v1 5', 'the binding is frozen');
			assert.isFalse(frozen.row.parked, 'parking under focus is forbidden');
			assert.notEqual(
				frozen.row.visibility,
				'hidden',
				'and so is hiding it (that would blur to body)',
			);

			await focusId('after');
			await settle();
			const released = await readProbe('i5');
			assert.isFalse(released.row.stale, 'the stale mark is gone at focusout');
			assert.isTrue(
				released.row.bound === null ||
					String(released.row.bound).startsWith('v2'),
				`focusout rebinds to a live item or parks (got ${String(released.row.bound)})`,
			);
		}).timeout(60000);

		test('same-key ref swap under focus: frozen, then rebound to the match', async () => {
			const route = await poolRoute(makeItems(30, 'v1'), 200);
			await focusStop('i5', 'f1');

			route.draw(makeItems(30, 'v2'));
			await nextFrame();
			await nextFrame();

			const frozen = await readProbe('i5');
			assert.deepEqual(frozen.events, [], '0 blur/focusout on the refresh');
			assert.isTrue(
				frozen.row.stale,
				'a new ref for the same key is stale-marked',
			);
			assert.equal(
				frozen.row.bound,
				'v1 5',
				'no silent rebind under focus (counterexample held down)',
			);

			await focusId('after');
			await settle();
			const released = await readProbe('i5');
			assert.equal(
				released.row.bound,
				'v2 5',
				'focusout rebinds to the matching item (same key, new ref)',
			);
		}).timeout(60000);
	});
});
