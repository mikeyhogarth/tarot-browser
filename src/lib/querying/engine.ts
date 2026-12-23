import { QueryEngine } from '@comunica/query-sparql';
import { BindingsFactory } from '@comunica/utils-bindings-factory';
import dataFactory from '@rdfjs/data-model';
import N3 from 'n3';
import type { Bindings, Quad, Term } from '@rdfjs/types';
import { asset } from '$app/paths';

type QuerySource = N3.Store | string;

const engine = new QueryEngine();
const bindingsFactory = new BindingsFactory(dataFactory);

/**
 * The published tarot knowledge graph (https://github.com/mikeyhogarth/tarot-ontology), by its w3id
 * permanent identifiers. These are content-negotiated; Comunica takes care of that when it fetches them.
 */
const ontology = 'https://w3id.org/taro/ontology';
const symbols = 'https://w3id.org/taro/symbol';
const correspondences = 'https://w3id.org/taro/correspondence';
const rws = 'https://w3id.org/taro/deck/rws';
const marseille = 'https://w3id.org/taro/deck/marseille';
const solaBusca = 'https://w3id.org/taro/deck/sola-busca';

/** Everything that isn't a deck: the ontology, shared vocabularies and reference data. */
const generalSources = () => [
	ontology,
	symbols,
	correspondences,
	asset('data/skos.ttl'),
	asset('data/rdf.ttl'),
	asset('data/emoji.ttl')
];

/** Deck lookup (also defines slugs). */
const DECKS: Record<string, string> = { rws, marseille, 'sola-busca': solaBusca };

/** Rider Waite Smith is the default */
export const DEFAULT_DECK = 'rws';

export const isDeck = (slug: string): boolean => Object.hasOwn(DECKS, slug);

/** The sources for a particular deck (the deck's own values and the other supporting data) */
export const sourcesFor = (slug: string): string[] => [...generalSources(), DECKS[slug]];

/** The one source file of each deck, by slug (default deck first). */
export const deckSources = (): [slug: string, source: string][] => Object.entries(DECKS);

/** Fetch the given sources with Comunica and collect everything they say into one store. */
export const loadStore = async (paths: string[]): Promise<N3.Store> => {
	const sources = paths.map((path) => new URL(path, location.origin).href);
	const stream = await engine.queryQuads('CONSTRUCT WHERE { ?s ?p ?o }', { sources });
	return new N3.Store(await stream.toArray());
};

/**
 * Run a SELECT query against the given sources and collect every binding. `bindings` pre-binds
 * variables in the query (via Comunica's `initialBindings`), so the `.sparql` files stay plain SPARQL.
 */
export async function queryBindingsFrom(
	sparql: string,
	sources: QuerySource[],
	bindings: Record<string, Term> = {}
): Promise<Bindings[]> {
	const initialBindings = bindingsFactory.fromRecord(bindings);
	return (await engine.queryBindings(sparql, { sources, initialBindings })).toArray();
}

/** Run a CONSTRUCT / DESCRIBE query against the given sources and collect every quad. */
export async function collectQuadsFrom(
	sparql: string,
	sources: QuerySource[],
	bindings: Record<string, Term> = {}
): Promise<Quad[]> {
	const initialBindings = bindingsFactory.fromRecord(bindings);
	return (await engine.queryQuads(sparql, { sources, initialBindings })).toArray();
}
