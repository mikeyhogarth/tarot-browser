import N3 from 'n3';
import { resolve } from '$app/paths';
import { DEFAULT_DECK } from '#lib/decks.ts';

const fetchData = async (path: string): Promise<Response> => {
	const response = await fetch(path);
	if (!response.ok) throw new Error(`Could not load ${path}: ${response.status}`);
	return response;
};

/** Every deck's slug and IRI, default deck first. */
export const getDecks = async () => {
	const response = await fetchData(resolve('/data/decks.json'));
	const decks: { slug: string; iri: string }[] = await response.json();
	return decks.map(({ slug, iri }) => ({ slug, iri: N3.DataFactory.namedNode(iri) }));
};

const load = async (slug: string): Promise<N3.Store> => {
	const response = await fetchData(resolve('/data/[deck].ttl', { deck: slug }));
	return new N3.Store(new N3.Parser().parse(await response.text()));
};

const stores = new Map<string, Promise<N3.Store>>();

/**
 * Everything the site knows about a deck (by URL slug; the default deck if omitted), as one store to
 * hand to a `riverrun-quad-provider` at the root. The data is prepared at build time (see
 * `#lib/server/snapshot.ts`). Loaded once per deck; a failed load is retried on the next call.
 */
export const getQuadStore = (slug: string = DEFAULT_DECK): Promise<N3.Store> => {
	let store = stores.get(slug);
	if (!store) {
		store = load(slug).catch((error) => {
			stores.delete(slug);
			throw error;
		});
		stores.set(slug, store);
	}
	return store;
};
