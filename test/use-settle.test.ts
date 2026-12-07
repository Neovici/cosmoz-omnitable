import { assert, fixtureSync, html } from '@open-wc/testing';
import { component } from '@pionjs/pion';
import { useFakeTimers } from 'sinon';

import { useSettle } from '../src/lib/use-settle';

/**
 * A8's invisible form: the settle's applies, timestamped where the settled
 * value reaches the consumer. Two bursts ~200 ms apart are the boundary the
 * storm sweep never reaches — the trailing apply of the first and the leading
 * apply of the second land 0–150 ms apart, i.e. two applies inside one 150 ms
 * window (N8's forbidden shape). The clock is virtual: the apply timestamps
 * are exact, so the window floor is asserted as wall clock, not sampled.
 */

const DELAY = 150;

interface SettleHarnessEl extends HTMLElement {
	value: number[];
}

const applies: number[] = [];
let seen: number[] | undefined, host: SettleHarnessEl | undefined;

const SettleHarness = (el: SettleHarnessEl) => {
	const settled = useSettle(el.value, DELAY);
	if (seen !== undefined && seen !== settled) {
		applies.push(performance.now());
	}
	seen = settled;
	host = el;
	return settled.length;
};

customElements.define(
	'use-settle-harness',
	component(SettleHarness, { useShadowDOM: false }),
);

const minGap = (at: number[]): number => {
	let gap = Number.POSITIVE_INFINITY;
	for (let i = 1; i < at.length; i += 1) {
		gap = Math.min(gap, at[i] - at[i - 1]);
	}
	return gap;
};

suite('useSettle', () => {
	let clock: ReturnType<typeof useFakeTimers>;

	// pion renders and effects ride microtasks; virtual time stays put
	const flush = async (): Promise<void> => {
		for (let i = 0; i < 10; i += 1) {
			await Promise.resolve();
		}
	};

	const mount = async (): Promise<void> => {
		const el = fixtureSync<SettleHarnessEl>(
			html`<use-settle-harness></use-settle-harness>`,
		);
		el.value = [0];
		await flush();
		// past the quiet window from the mount baseline, so the next change leads
		clock.tick(DELAY * 2);
		applies.length = 0;
	};

	const push = async (value: number[]): Promise<void> => {
		host!.value = value;
		await flush();
	};

	setup(() => {
		clock = useFakeTimers({
			now: 0,
			toFake: ['setTimeout', 'clearTimeout', 'performance'],
		});
		applies.length = 0;
		seen = undefined;
		host = undefined;
	});

	teardown(() => {
		clock.restore();
	});

	test('an isolated change applies in its own render, never deferred', async () => {
		await mount();
		await push([1]);
		assert.lengthOf(
			applies,
			1,
			'the apply needs no timer — its own render is the apply',
		);
		assert.equal(
			applies[0],
			performance.now(),
			'and lands at the very moment of the change',
		);
	});

	test('a value that returns to the settled one settles nothing', async () => {
		await mount();
		const first = [1];
		await push(first);
		clock.tick(40);
		await push([2]);
		clock.tick(40);
		await push(first);
		clock.tick(DELAY * 2);
		await flush();
		assert.lengthOf(applies, 1, 'the settled identity never moved');
		assert.equal(seen, first, 'and the settled value is the returned one');
	});

	test('two bursts ~200 ms apart hold the 150 ms floor between applies', async () => {
		await mount();
		await push([1]);
		clock.tick(40);
		await push([2]);
		clock.tick(40);
		await push([3]);
		clock.tick(DELAY);
		await flush();
		assert.lengthOf(
			applies,
			2,
			'burst one: its leading edge plus one apply at its end',
		);

		clock.tick(50);
		const boundary = performance.now();
		await push([4]);
		assert.lengthOf(
			applies,
			2,
			'a leading edge inside the floor is held, not applied',
		);
		// to the window's remainder — the held apply's due time
		clock.tick(DELAY - 50);
		await flush();
		assert.lengthOf(
			applies,
			3,
			'held, never dropped — one apply for the second burst',
		);
		assert.isAtMost(
			applies[2] - boundary,
			DELAY,
			'the held apply lands within the window remainder',
		);
		assert.isAtLeast(
			minGap(applies),
			DELAY,
			'at most one apply per 150 ms window',
		);
	});

	test('a second burst coalesces into one apply after the pause', async () => {
		await mount();
		await push([1]);
		clock.tick(40);
		await push([2]);
		clock.tick(DELAY);
		await flush();
		assert.lengthOf(applies, 2, 'burst one: leading edge plus drag end');

		clock.tick(50);
		await push([3]);
		clock.tick(20);
		await push([4]);
		clock.tick(DELAY);
		await flush();
		assert.lengthOf(applies, 3, 'one apply for the whole second burst');
		assert.isAtLeast(
			minGap(applies),
			DELAY,
			'at most one apply per 150 ms window',
		);
	});

	test('a change exactly at the quiet boundary leads (the >= edge)', async () => {
		// The boundary is exact: a change `delay` ms after the previous one is
		// a new quiet stretch. A strict `>` treated that one instant as a
		// trailing edge and deferred it a full extra window (a 1 ms cliff at
		// the boundary).
		await mount();
		await push([1]);
		assert.lengthOf(applies, 1, 'the first change leads');
		clock.tick(DELAY);
		await push([2]);
		assert.lengthOf(
			applies,
			2,
			'a change exactly `delay` after the previous one leads, not trails',
		);
		assert.equal(applies[1], performance.now(), 'and lands in its own render');
	});

	test('the first change is judged from the mount, not the page age', async () => {
		// An old page: with `lastChange` at the time origin the first change
		// used to answer "quiet" here and lead at once, while the same change
		// on a young page trailed — the page's age decided. Anchored at the
		// mount, the startup's first change coalesces into one apply.
		clock.tick(5000);
		const el = fixtureSync<SettleHarnessEl>(
			html`<use-settle-harness></use-settle-harness>`,
		);
		el.value = [0];
		await flush();
		clock.tick(10);
		await push([1]);
		assert.lengthOf(
			applies,
			0,
			'a first change inside the mount window coalesces, never races the measurement',
		);
		clock.tick(DELAY);
		await flush();
		assert.lengthOf(applies, 1, 'and applies once at the window edge');

		clock.tick(DELAY * 2);
		await push([2]);
		assert.lengthOf(applies, 2, 'past the window a lone change leads');
	});
});
