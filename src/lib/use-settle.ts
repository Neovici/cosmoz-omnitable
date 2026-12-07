import { useEffect, useRef, useState } from '@pionjs/pion';

/**
 * Leading + trailing settle for the resize-driven column sets (A8). The first
 * change of a quiet stretch applies in its own render — a single width change
 * is never deferred — while a burst applies once, `delay` ms after its last
 * change: the column set lands at the end of a drag, never under it. A stretch
 * is quiet at `delay` ms from the previous change (inclusive), and the first
 * stretch is measured from the mount baseline — never from the time origin, or
 * the answer would depend on the page's age. Applies carry a `delay` floor
 * between them, so a trailing edge and the next leading edge can never pair
 * inside one window. Equal values settle nothing, so the settled identity only
 * moves with the set.
 */
export const useSettle = <T>(
	value: T,
	delay: number,
	equal: (a: T, b: T) => boolean = Object.is,
): T => {
	// The ref's first value is kept: `lastChange` starts at the mount
	// baseline, so the startup's changes coalesce into one apply.
	const live = useRef({
			value,
			settled: value,
			lastChange: performance.now(),
			lastApply: Number.NEGATIVE_INFINITY,
			timer: 0,
		}),
		state = live.current!,
		// The trailing edge lives outside the render; this only wakes the hook.
		[, tick] = useState(0),
		// The one apply channel — the settled identity only moves here.
		apply = () => {
			state.timer = 0;
			if (equal(state.settled, state.value)) {
				return;
			}
			state.lastApply = performance.now();
			state.settled = state.value;
			tick((n) => n + 1);
		};

	// Change detection is render-bound: equal values are not changes, so a
	// width storm settles once instead of once per re-render. The due time is
	// the leading edge of a quiet stretch or the trailing edge of a burst,
	// floored at `delay` after the previous apply.
	if (!equal(state.value, value)) {
		const now = performance.now(),
			quiet = now - state.lastChange >= delay,
			due = Math.max(quiet ? now : now + delay, state.lastApply + delay);
		state.value = value;
		state.lastChange = now;
		clearTimeout(state.timer);
		if (delay <= 0 || due <= now) {
			state.lastApply = now;
			state.settled = value;
			state.timer = 0;
		} else {
			state.timer = window.setTimeout(apply, due - now);
		}
	}

	// A pending trailing apply dies with its hook instance.
	useEffect(() => () => clearTimeout(state.timer), []);

	return state.settled;
};
