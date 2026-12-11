import { expect, test, type Page } from '@playwright/test';

const open = async (
	page: Page,
	id = 'hierarchy',
	waitFor = 'cosmoz-omnitable-item-row',
) => {
	await page.goto(
		`iframe.html?id=visual-cosmozomnitable--${id}&viewMode=story`,
	);
	await expect(page.locator(waitFor).first()).toBeVisible();
	await page.evaluate(() => document.fonts.ready);
};

const table = (page: Page) => page.locator('cosmoz-omnitable');
const row = (page: Page, i: number) =>
	page.locator('cosmoz-omnitable-item-row').nth(i);
test.describe('omnitable visual', () => {
	test('default', async ({ page }) => {
		await open(page);
		await expect(table(page)).toHaveScreenshot('default.png');
	});

	test('hide-select-all', async ({ page }) => {
		await open(page, 'hide-select-all');
		await expect(table(page)).toHaveScreenshot('hide-select-all.png');
	});

	test('compact', async ({ page }) => {
		await open(page, 'compact');
		await expect(table(page)).toHaveScreenshot('compact.png');
	});

	test('mini', async ({ page }) => {
		await open(page, 'mini', 'cosmoz-omnitable[mini]');
		await expect(table(page)).toHaveScreenshot('mini.png');
	});

	test('hovered row', async ({ page }) => {
		await open(page);
		await row(page, 1).hover();
		await expect(table(page)).toHaveScreenshot('row-hover.png');
	});

	test('selection', async ({ page }) => {
		await open(page);
		await row(page, 1).hover();
		await page.locator('.itemRow input.checkbox').nth(1).check();
		await row(page, 3).hover();
		await page.locator('.itemRow input.checkbox').nth(3).check();
		await page.mouse.move(0, 0);
		await expect(table(page)).toHaveScreenshot('selection.png');
	});

	test('expanded row', async ({ page }) => {
		await open(page);
		await row(page, 0).hover();
		await page.locator('.itemRow .expand').first().click();
		await page.mouse.move(0, 0);
		await expect(table(page)).toHaveScreenshot('row-expanded.png');
	});

	test('focused filter', async ({ page }) => {
		await open(page);
		await page.locator('.header-cell[name="company"] input').focus();
		await expect(table(page)).toHaveScreenshot('filter-focused.png');
	});

	test('filter matches nothing', async ({ page }) => {
		await open(page);
		await page.locator('.header-cell[name="company"] input').fill('zzz');
		await expect(page.locator('.tableContent-empty')).toBeVisible();
		await page.mouse.move(0, 0);
		await expect(table(page)).toHaveScreenshot('filter-empty.png');
	});
});
