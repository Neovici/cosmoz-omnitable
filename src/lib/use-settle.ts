import { useEffect, useRef, useState } from '@pionjs/pion';

/**
 * Leading + trailing settle for the resize-driven column sets (A8). The first
 * change of a quiet stretch applies in its own render — a single width change
 * is never deferred — while a burst applies once, `delay` ms after its last
 * change: the column set lands at the end of a drag, never under it. Equal
 * values settle nothing, so the settled identity only moves with the set.
 */
export const useSettle = <T>(
	value: T,
	delay: number,
	equal: (a: T, b: T) => boolean = Object.is,
): T => {
	const live = useRef({
			value,
			settled: value,
			lastChange: 0,
			timer: 0,
		}),
		state = live.current!,
		// The trailing edge lives outside the render; this only wakes the hook.
		[, tick] = useState(0);

	// Change detection is render-bound: equal values are not changes, so a
	// width storm settles once instead of once per re-render.
	if (!equal(state.value, value)) {
		const now = performance.now(),
			quiet = now - state.lastChange > delay;
		state.value = value;
		state.lastChange = now;
		if (delay <= 0 || quiet) {
			state.settled = value;
		}
		if (delay > 0) {
			clearTimeout(state.timer);
			state.timer = window.setTimeout(() => {
				state.timer = 0;
				if (!equal(state.settled, state.value)) {
					state.settled = state.value;
					tick((n) => n + 1);
				}
			}, delay);
		}
	}

	// A pending trailing apply dies with its hook instance.
	useEffect(() => () => clearTimeout(state.timer), []);

	return state.settled;
};
