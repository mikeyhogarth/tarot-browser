import { error } from '@sveltejs/kit';
import { iriFromUrl } from '#lib/routing.ts';

export async function load({ url, parent }) {
	const iri = iriFromUrl(url);
	const { quads } = await parent();

	if (quads.countQuads(iri, null, null, null) === 0) error(404, 'No such card in this deck');
	return { iri };
}
