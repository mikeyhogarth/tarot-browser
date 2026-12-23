export const ssr = false;
// Prerender every route (it's all jsut static data anyway).
export const prerender = true;

import { error } from '@sveltejs/kit';
import { isDeck } from '#lib/decks.ts';
import { getQuadStore } from '#lib/querying/queries/site/index.ts';

export async function load({ params }) {
	if (params.deck !== undefined && !isDeck(params.deck)) error(404, `No such deck: ${params.deck}`);
	return { quads: await getQuadStore(params.deck) };
}
