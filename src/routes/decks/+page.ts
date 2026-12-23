import { getDecks } from '#lib/querying/queries/site/index.ts';

export async function load() {
	return { decks: await getDecks() };
}
