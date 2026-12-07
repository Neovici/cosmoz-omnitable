import { perform } from '@neovici/cfg/web/perform.js';
import { fixture } from '@open-wc/testing';

export const setupOmnitableFixture = async (omnitableFixture, data) => {
	const omnitable = await fixture(omnitableFixture);

	await perform(async ({ page, expect }) => {
		await expect(page.locator('cosmoz-omnitable-header-row')).toBeVisible();
	});

	omnitable.data = data;
	return omnitable;
};

export const rowVisible = async () => {
	await perform(async ({ page, expect }) => {
		await expect(page.locator('.itemRow').first()).toBeVisible();
	});
};

const isResizeObserverLoopError = (message) =>
	typeof message === 'string' &&
	(message.includes('ResizeObserver loop limit exceeded') ||
		message.includes(
			'ResizeObserver loop completed with undelivered notifications',
		));

// The first onerror/console.error argument is a string or an object with
// .message (e.g. an ErrorEvent), not just any Event. Matching is permissive
// (includes): the real Chrome message ends with a period, so exact equality
// misses it.
const errorMessageOf = (first) =>
	typeof first === 'string' ? first : first?.message;

export const ignoreResizeObserverLoopErrors = (setup, teardown) => {
	// called before any tests are run
	const e = window.onerror,
		// eslint-disable-next-line no-console
		c = console.error;

	setup(() => {
		window.onerror = function (err) {
			if (isResizeObserverLoopError(errorMessageOf(err))) {
				return false;
			}
			return e?.(...arguments);
		};
		// eslint-disable-next-line no-console
		console.error = function (err) {
			if (isResizeObserverLoopError(errorMessageOf(err))) {
				return;
			}
			return c?.(...arguments);
		};
	});

	teardown(() => {
		window.onerror = e;
		// eslint-disable-next-line no-console
		console.error = c;
	});
};
