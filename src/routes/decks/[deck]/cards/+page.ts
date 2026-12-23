import { iriFromUrl } from '#lib/routing.ts';
import { getCardsRelatedTo } from '#lib/querying/queries/tarot/index.ts';

export async function load({ url, parent }) {
	const iri = iriFromUrl(url);
	const { quads } = await parent();
	return { iri, cards: await getCardsRelatedTo(iri, quads) };
}
