import N3 from 'n3';
import type { Quad, Quad_Subject } from '@rdfjs/types';
import {
	collectQuadsFrom,
	DEFAULT_DECK,
	deckSources,
	loadStore,
	sourcesFor
} from '#lib/querying/engine.ts';
import deckDescription from './sparql/deck-description.sparql?raw';
import inferredTypes from './sparql/inferred-types.sparql?raw';
import inferredNarrower from './sparql/inferred-narrower.sparql?raw';
import inferredRelated from './sparql/inferred-related.sparql?raw';
import inferredCardClasses from './sparql/inferred-card-classes.sparql?raw';

const inferences = [inferredTypes, inferredNarrower, inferredRelated, inferredCardClasses];

/** Every deck's slug and what it says about itself (its name, description…), default deck first. */
let decks: Promise<{ slug: string; iri: Quad_Subject; description: Quad[] }[]> | undefined;
export const getDecks = () =>
	(decks ??= Promise.all(
		deckSources().map(async ([slug, source]) => {
			const description = await collectQuadsFrom(deckDescription, [source]);
			return { slug, iri: description[0].subject, description };
		})
	));

const build = async (slug: string): Promise<N3.Store> => {
	const [store, allDecks] = await Promise.all([loadStore(sourcesFor(slug)), getDecks()]);
	const inferred = await Promise.all(inferences.map((sparql) => collectQuadsFrom(sparql, [store])));
	// every deck's own description, so the Decks page can name them all
	store.addQuads(allDecks.flatMap(({ description }) => description));
	store.addQuads(inferred.flat());
	return store;
};

const stores = new Map<string, Promise<N3.Store>>();

/**
 * Everything the site knows about a deck (by URL slug; the default deck if omitted), as one store to
 * hand to a `riverrun-quad-provider` at the root: the general data and the deck, plus the statements
 * inferred from them (types through `rdfs:subClassOf`, `rdfs:Class` for kinds of card,
 * `skos:narrower`, symmetric `skos:related`) and every deck's own description.
 * Built once per deck; a failed build is retried on the next call.
 */
export const getQuadStore = (slug: string = DEFAULT_DECK): Promise<N3.Store> => {
	let store = stores.get(slug);
	if (!store) {
		store = build(slug).catch((error) => {
			stores.delete(slug);
			throw error;
		});
		stores.set(slug, store);
	}
	return store;
};
