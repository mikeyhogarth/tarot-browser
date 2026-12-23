import { json } from '@sveltejs/kit';
import { getDeckDescriptions } from '#lib/server/prebuild.ts';

export const prerender = true;

export async function GET() {
	const decks = await getDeckDescriptions();
	return json(decks.map(({ slug, iri }) => ({ slug, iri: iri.value })));
}
