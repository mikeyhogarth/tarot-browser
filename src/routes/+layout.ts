export const ssr = false;

import { error } from '@sveltejs/kit';
import { isDeck } from '#lib/querying/engine.ts';
import { getQuadStore } from '#lib/querying/queries/site/index.ts';

export async function load({ params }) {
	if (params.deck !== undefined && !isDeck(params.deck)) error(404, `No such deck: ${params.deck}`);
	return { quads: await getQuadStore(params.deck) };
}
