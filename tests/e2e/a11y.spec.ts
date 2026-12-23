import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('homepage', () => {
	test('has no automatically detectable accessibility issues', async ({ page }) => {
		await page.goto('/');
		await expect(page.locator('a.card-tile').first()).toBeVisible();
		await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));

		const { violations } = await new AxeBuilder({ page })
			.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
			.analyze();

		expect(violations).toEqual([]);
	});
});
