import { assert, fixture, html, oneEvent } from '@open-wc/testing';
import '../src/lib/cosmoz-omnitable-date-range-input';

suite('date range input', () => {
	test('keeps the entered calendar dates across the year boundary', async () => {
		const picker = await fixture(
			html`<cosmoz-omnitable-date-range-input></cosmoz-omnitable-date-range-input>`,
		);
		const [from, until] = picker.shadowRoot.querySelectorAll('cosmoz-input');
		const filterChanged = oneEvent(picker, 'filter-changed');

		from.dispatchEvent(
			new CustomEvent('value-changed', { detail: { value: '2026-12-31' } }),
		);
		until.dispatchEvent(
			new CustomEvent('value-changed', { detail: { value: '2027-01-05' } }),
		);

		const {
			detail: { value },
		} = await filterChanged;
		assert.deepEqual(value, {
			min: new Date(2026, 11, 31),
			max: new Date(2027, 0, 5, 23, 59, 59),
		});
	});
});
