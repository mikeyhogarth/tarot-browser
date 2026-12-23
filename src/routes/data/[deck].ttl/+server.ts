import { error } from '@sveltejs/kit';
import N3 from 'n3';
import { DECKS, isDeck } from '#lib/decks.ts';
import { buildStore } from '#lib/server/prebuild.ts';

export const prerender = true;

export const entries = () => Object.keys(DECKS).map((deck) => ({ deck }));

export async function GET({ params }) {
	if (!isDeck(params.deck)) error(404, `No such deck: ${params.deck}`);

	const store = await buildStore(params.deck);
	const body = new N3.Writer().quadsToString(store.getQuads(null, null, null, null));
	return new Response(body, { headers: { 'content-type': 'text/turtle; charset=utf-8' } });
}
