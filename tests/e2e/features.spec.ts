import { test, expect } from '@playwright/test';

test('renders a riverrun-term in the browser', async ({ page }) => {
	await page.goto('/');

	const terms = page.locator('riverrun-term');
	await expect(terms.first()).toBeVisible();
});

test('shows every card in the Major and Minor Arcana grids on the home page', async ({ page }) => {
	await page.goto('/');

	await expect(page.locator('a.card-tile').first()).toBeVisible();
	await expect(page.locator('a.card-tile')).toHaveCount(78);
});

test('navigates from a card on the home page to its card page', async ({ page }) => {
	await page.goto('/');

	await page.locator('a.card-tile').first().click();
	await expect(page).toHaveURL(/\/decks\/rws\/card\?iri=/);
});

test('links a card type to a page listing the cards of that type', async ({ page }) => {
	await page.goto('/');

	await page.getByRole('link', { name: 'King of Cups' }).click();
	await page.getByRole('link', { name: 'Court card' }).click();

	await expect(page).toHaveURL(/\/decks\/rws\/cards\?iri=/);
	await expect(page.locator('a.card-tile')).toHaveCount(16);
});

test('links a card attribute to a page listing the cards associated with it', async ({ page }) => {
	await page.goto('/');

	await page.getByRole('link', { name: 'The Moon' }).first().click();
	await page.getByRole('link', { name: 'Jupiter' }).click();

	await expect(page).toHaveURL(/\/decks\/rws\/cards\?iri=/);
	await expect(page.locator('a.card-tile')).toHaveCount(3);
});

const iriPage = (path: string, iri: string) => `${path}?iri=${encodeURIComponent(iri)}`;

test('lists the symbol groups alphabetically on the symbols page', async ({ page }) => {
	await page.goto('/decks/rws/symbols');

	await expect(page.locator('article h3')).toHaveText([
		/Animal/,
		/Celestial/,
		/Clothing/,
		/Composition/,
		/Figure/,
		/Landscape/,
		/Mythical/,
		/Object/,
		/Plant/,
		/Pose/,
		/Sign/,
		/Structure/,
		/Water/,
		/Weather/
	]);
	await expect(page.locator('article', { hasText: 'Animal' }).first()).toContainText('9 symbols');
});

test('lists the cards depicting a symbol, in card order', async ({ page }) => {
	await page.goto(iriPage('/decks/rws/symbol', 'https://w3id.org/taro/symbol#Dog'));

	await expect(page.locator('a.card-tile')).toHaveText([
		'The Fool',
		'Ten of Pentacles',
		'The Moon'
	]);
});

test('includes cards depicting anything narrower than the symbol', async ({ page }) => {
	await page.goto(iriPage('/decks/rws/symbol', 'https://w3id.org/taro/symbol#Animal'));

	await expect(page.locator('a.card-tile')).toHaveCount(32);
	await expect(page.locator('a.card-tile').first()).toHaveText('The Fool');
});

test('follows a symbol to its broader symbol when clicked', async ({ page }) => {
	// Start from the home page: the hang depended on which queries had already run.
	await page.goto('/');
	await page.getByRole('link', { name: 'The Fool' }).click();
	await page.getByRole('link', { name: 'Knapsack' }).click();
	await expect(page.locator('a.card-tile')).toHaveCount(1);

	await page.locator('main').getByRole('link', { name: 'Container', exact: true }).click();

	await expect(page).toHaveURL(/Container$/);
	await expect(page.locator('a.card-tile')).toHaveCount(19);
});

test('lists only cards, not the ontology terms that mention the class', async ({ page }) => {
	await page.goto(iriPage('/decks/rws/cards', 'https://w3id.org/taro/ontology#MinorArcanaCard'));

	await expect(page.locator('a.card-tile')).toHaveCount(56);
});

test('links a symbol straight to its symbol page', async ({ page }) => {
	await page.goto(iriPage('/decks/rws/card', 'https://w3id.org/taro/deck/rws#TheFool'));

	await expect(page.getByRole('link', { name: 'Dog' })).toHaveAttribute('href', /\/symbol\?iri=/);
});

test('redirects the root to the default deck', async ({ page }) => {
	await page.goto('/');

	await expect(page).toHaveURL(/\/decks\/rws$/);
});

test('lists the decks on the decks page, each linking to its deck', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('link', { name: 'Decks' }).click();

	await expect(page).toHaveURL(/\/decks$/);
	await expect(page.locator('main ul a')).toHaveCount(3);
	await expect(page.getByRole('link', { name: /Rider-Waite-Smith/ })).toHaveAttribute(
		'href',
		/\/decks\/rws$/
	);
});

test('shows the chosen deck, and keeps it in the URL', async ({ page }) => {
	await page.goto('/decks');
	await page.getByRole('link', { name: /Tarot of Marseilles/ }).click();

	await expect(page).toHaveURL(/\/decks\/marseille$/);
	await expect(page.getByRole('link', { name: 'Ace of Batons' })).toBeVisible();
	await expect(page.locator('a.card-tile')).toHaveCount(78);

	await page.reload();
	await expect(page.getByRole('link', { name: 'Ace of Batons' })).toBeVisible();
});

test('lists no cards for a symbol in a deck that depicts none', async ({ page }) => {
	await page.goto('/decks/sola-busca/symbols');
	await page.getByRole('link', { name: 'Animal' }).first().click();

	await expect(page).toHaveURL(/\/decks\/sola-busca\/symbol\?iri=/);
	await expect(page.locator('a.card-tile')).toHaveCount(0);
});
