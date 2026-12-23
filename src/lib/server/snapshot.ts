/**
 * Prepares the site's data at build time (and on demand in `pnpm dev`), for the prerendered
 * endpoints in `src/routes/data`. None of this runs in the browser.
 */
import N3 from 'n3';
import type { Quad, Quad_Subject } from '@rdfjs/types';
import { DECKS } from '#lib/decks.ts';
import { collectQuadsFrom } from '#lib/querying/engine.ts';
import deckDescription from '#lib/querying/queries/site/sparql/deck-description.sparql?raw';
import inferredTypes from '#lib/querying/queries/site/sparql/inferred-types.sparql?raw';
import inferredNarrower from '#lib/querying/queries/site/sparql/inferred-narrower.sparql?raw';
import inferredRelated from '#lib/querying/queries/site/sparql/inferred-related.sparql?raw';
import inferredCardClasses from '#lib/querying/queries/site/sparql/inferred-card-classes.sparql?raw';
import skos from './data/skos.ttl?raw';
import rdf from './data/rdf.ttl?raw';
import emoji from './data/emoji.ttl?raw';

const inferences = [inferredTypes, inferredNarrower, inferredRelated, inferredCardClasses];

/**
 * The published tarot knowledge graph (https://github.com/mikeyhogarth/tarot-ontology), by its w3id
 * permanent identifiers: everything that isn't a deck. These are content-negotiated; Comunica takes
 * care of that when it fetches them.
 */
const generalSources = [
	'https://w3id.org/taro/ontology',
	'https://w3id.org/taro/symbol',
	'https://w3id.org/taro/correspondence'
];

/** This site's own additions. */
const localData = () =>
	new N3.Store([skos, rdf, emoji].flatMap((ttl) => new N3.Parser().parse(ttl)));

/** Every deck's slug and what it says about itself (its name, description…), default deck first. */
let decks: Promise<{ slug: string; iri: Quad_Subject; description: Quad[] }[]> | undefined;
export const getDeckDescriptions = () =>
	(decks ??= Promise.all(
		Object.entries(DECKS).map(async ([slug, source]) => {
			const description = await collectQuadsFrom(deckDescription, [source]);
			return { slug, iri: description[0].subject, description };
		})
	));

/**
 * Everything the site knows about a deck: the general data and the deck, plus the statements
 * inferred from them (types through `rdfs:subClassOf`, `rdfs:Class` for kinds of card,
 * `skos:narrower`, symmetric `skos:related`) and every deck's own description.
 */
export const buildStore = async (slug: string): Promise<N3.Store> => {
	const [quads, allDecks] = await Promise.all([
		collectQuadsFrom('CONSTRUCT WHERE { ?s ?p ?o }', [...generalSources, localData(), DECKS[slug]]),
		getDeckDescriptions()
	]);
	const store = new N3.Store(quads);
	const inferred = await Promise.all(inferences.map((sparql) => collectQuadsFrom(sparql, [store])));
	// every deck's own description, so the Decks page can name them all
	store.addQuads(allDecks.flatMap(({ description }) => description));
	store.addQuads(inferred.flat());
	return store;
};
