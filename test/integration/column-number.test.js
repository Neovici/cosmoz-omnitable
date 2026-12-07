import { expect, html, nextFrame, waitUntil } from '@open-wc/testing';

import { perform } from '@neovici/cfg/web/perform.js';
import i18next from 'i18next';

import '../../src/cosmoz-omnitable-column-number.js';
import '../../src/cosmoz-omnitable.js';
import {
	ignoreResizeObserverLoopErrors,
	setupOmnitableFixture,
} from '../helpers/utils';

const data = [
	{
		age: 17,
	},
	{
		age: 11,
		amount: {
			amount: 678,
			currency: 'AUD',
		},
	},
	{
		age: 9,
		amount: {
			amount: -8,
			currency: 'EUR',
		},
	},
	{
		age: 5,
		amount: {
			amount: '3450',
			currency: 'DKK',
		},
	},
	{
		age: 46.7511,
	},
	{
		age: 46.768,
	},
];

suite('cosmoz-omnitable-column-number', () => {
	ignoreResizeObserverLoopErrors(setup, teardown);
	let omnitable, columnHeaderInput;

	const getHeaderMenu = () =>
			columnHeaderInput.shadowRoot.querySelector('cosmoz-dropdown'),
		isMenuOpen = () =>
			getHeaderMenu()
				.shadowRoot.querySelector('#content')
				.matches(':popover-open'),
		getInputs = () =>
			columnHeaderInput.shadowRoot.querySelectorAll(
				'cosmoz-dropdown cosmoz-input',
			),
		getFocusedInput = () =>
			columnHeaderInput.shadowRoot.querySelector(
				'cosmoz-dropdown cosmoz-input:focus-within',
			),
		valueOf = (inputNo) => Number(getInputs()[inputNo].value),
		openHeaderMenu = async () => {
			await perform(async ({ page, expect }) => {
				const range = page
					.locator('cosmoz-omnitable-number-range-input')
					.first();
				await range.getByRole('button', { name: 'Age', exact: true }).click();
				await expect(
					range.getByRole('spinbutton', { name: 'From', exact: true }),
				).toBeVisible();
			});
		},
		setInputValue = async (inputNo, value) => {
			await perform(
				async ({ page }, inputNo, value) => {
					await page
						.locator('cosmoz-omnitable-number-range-input')
						.first()
						.getByRole('spinbutton', {
							name: inputNo === 0 ? 'From' : 'To',
							exact: true,
						})
						.fill(String(value));
				},
				inputNo,
				value,
			);
		},
		pressKeyOn = async (inputNo, key) => {
			await perform(
				async ({ page }, inputNo, key) => {
					await page
						.locator('cosmoz-omnitable-number-range-input')
						.first()
						.getByRole('spinbutton', {
							name: inputNo === 0 ? 'From' : 'To',
							exact: true,
						})
						.press(key);
				},
				inputNo,
				key,
			);
		};

	setup(async () => {
		await i18next.init({ lng: 'en', resources: {} });
		omnitable = await setupOmnitableFixture(
			html`
				<cosmoz-omnitable id="omnitable" .resizeSpeedFactor=${1}>
					<cosmoz-omnitable-column-number
						title="Age"
						name="age"
						value-path="age"
						maximum-fraction-digits="2"
					>
					</cosmoz-omnitable-column-number>
				</cosmoz-omnitable>
			`,
			data,
		);

		columnHeaderInput = omnitable.shadowRoot.querySelector(
			'cosmoz-omnitable-number-range-input',
		);
	});

	test('filters the table', async () => {
		// given that the header menu is open
		await openHeaderMenu();

		// and the omnitable displays all items
		expect(omnitable.sortedFilteredGroupedItems).to.have.lengthOf(6);

		// when I fill in the filter values
		await setInputValue(0, 10);
		await setInputValue(1, 12);

		// and I hit enter
		await pressKeyOn(1, 'Enter');

		// then the omnitable displays only one item
		await nextFrame();
		expect(omnitable.sortedFilteredGroupedItems).to.have.lengthOf(1);
	});

	test('when opened, the first input is focused', async () => {
		// given that the header menu is closed
		expect(isMenuOpen()).to.be.false;

		// when I open the menu
		await openHeaderMenu();

		// then the first input is focused
		await waitUntil(() => getFocusedInput() === getInputs()[0]);
		expect(getFocusedInput()).to.equal(getInputs()[0]);
	});

	test('navigation using enter', async () => {
		// given that the header menu is open
		await openHeaderMenu();
		expect(isMenuOpen()).to.be.true;

		// when I hit Enter
		await pressKeyOn(0, 'Enter');
		await nextFrame();

		// then the next input is focused
		expect(getFocusedInput()).to.equal(getInputs()[1]);

		// when I hit Enter again
		await pressKeyOn(1, 'Enter');
		await nextFrame();

		// then the menu is closed
		expect(isMenuOpen()).to.be.false;
	});

	test('tab navigation closes the input', async () => {
		// given that the header menu is open
		await openHeaderMenu();
		expect(isMenuOpen()).to.be.true;

		// when I focus the last input and hit tab
		await pressKeyOn(1, 'Tab');

		// then the menu is closed
		await waitUntil(() => !isMenuOpen());
	});

	test('out of range values are limited on blur', async () => {
		// given that the header menu is open
		await openHeaderMenu();

		// when I fill in a value outside of the available range
		await setInputValue(0, 2);

		// then the value is accepted
		expect(valueOf(0)).to.equal(2);

		// when I move to the next input
		await pressKeyOn(0, 'Enter');
		await nextFrame();

		// then the value is replaced with the minimum value
		expect(valueOf(0)).to.equal(5);

		// when I fill in the next value
		await setInputValue(1, 1000);

		// then the value is accepted
		expect(valueOf(1)).to.equal(1000);

		// when I hit enter
		await pressKeyOn(1, 'Enter');
		await nextFrame();

		// then the value is replace with the maximum value
		expect(valueOf(1)).to.equal(46.768);

		// when I hit enter again
		await pressKeyOn(1, 'Enter');
		await nextFrame();

		// then the menu is closed
		expect(isMenuOpen()).to.be.false;
	});

	test('clearing the inputs clear the filter', async () => {
		// given that the header menu is filtered
		await openHeaderMenu();
		await setInputValue(0, 10);
		await setInputValue(1, 12);
		await pressKeyOn(1, 'Enter');
		await nextFrame();
		expect(omnitable.sortedFilteredGroupedItems).to.have.lengthOf(1);

		// when I clear the inputs
		columnHeaderInput.shadowRoot.querySelector('cosmoz-clear-button').click();
		await nextFrame();

		// then the omnitable displays all items
		expect(omnitable.sortedFilteredGroupedItems).to.have.lengthOf(6);
	});
});
