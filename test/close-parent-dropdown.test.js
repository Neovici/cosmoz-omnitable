import { expect, fixture, html, nextFrame } from '@open-wc/testing';
import i18next from 'i18next';

import '../src/lib/cosmoz-omnitable-number-range-input.js';

suite('cosmoz-omnitable-range-input header menu close', () => {
	let input;

	const getHeaderMenu = () => input.shadowRoot.querySelector('cosmoz-dropdown'),
		isMenuOpen = () =>
			getHeaderMenu()
				.shadowRoot.querySelector('#content')
				.matches(':popover-open'),
		getInputs = () =>
			input.shadowRoot.querySelectorAll('cosmoz-dropdown cosmoz-input'),
		pressEnter = (target) => {
			const event = new KeyboardEvent('keydown', {
				bubbles: true,
				cancelable: true,
				composed: true,
			});
			Object.defineProperty(event, 'keyCode', { value: 13 });
			return target.dispatchEvent(event);
		},
		clickToggle = () =>
			input.shadowRoot.querySelector('cosmoz-omnitable-dropdown-input').click(),
		openMenu = async () => {
			clickToggle();
			await nextFrame();
			await nextFrame();
			expect(isMenuOpen()).to.be.true;
		};

	setup(async () => {
		await i18next.init({ lng: 'en', resources: {} });
		input = await fixture(
			html`<cosmoz-omnitable-number-range-input></cosmoz-omnitable-number-range-input>`,
		);
		input.title = 'Age';
		input.filter = { min: null, max: null };
		await nextFrame();
	});

	test('Enter on the last input closes the menu synchronously', async () => {
		// given the header menu is open with the last input focused
		await openMenu();
		const inputs = getInputs();
		inputs[inputs.length - 1].focus();

		// when I press Enter
		pressEnter(inputs[inputs.length - 1]);

		// then the menu is closed without waiting for any debounce
		expect(isMenuOpen()).to.be.false;

		// and it stays closed
		await nextFrame();
		expect(isMenuOpen()).to.be.false;
	});

	test('the dropdown state is clean: one click reopens the menu', async () => {
		// given the header menu was closed with Enter on the last input
		await openMenu();
		const inputs = getInputs();
		inputs[inputs.length - 1].focus();
		pressEnter(inputs[inputs.length - 1]);
		expect(isMenuOpen()).to.be.false;
		await nextFrame();

		// when I click the header once
		clickToggle();
		await nextFrame();
		await nextFrame();

		// then the menu opens again
		expect(isMenuOpen()).to.be.true;

		// and a second click closes it (normal toggle)
		clickToggle();
		await nextFrame();
		await nextFrame();
		expect(isMenuOpen()).to.be.false;
	});

	test('Enter on a non-last input moves to the next input', async () => {
		// given the header menu is open with the first input focused
		await openMenu();
		const inputs = getInputs();
		inputs[0].focus();

		// when I press Enter
		pressEnter(inputs[0]);
		await nextFrame();

		// then the next input is focused and the menu stays open
		expect(getInputs()[1].matches(':focus-within')).to.be.true;
		expect(isMenuOpen()).to.be.true;
	});
});
