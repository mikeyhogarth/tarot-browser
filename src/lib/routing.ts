import N3 from 'n3';
import type { DatasetCore, NamedNode, Term } from '@rdfjs/types';
import { resolve } from '$app/paths';
import { page } from '$app/state';
import type { ResolvedPathname, RouteId } from '$app/types';
import { DEFAULT_DECK } from '#lib/querying/engine.ts';
import { RDF } from '#lib/vocabs/rdf.ts';
import { RDFS } from '#lib/vocabs/rdfs.ts';
import { TAROT } from '#lib/vocabs/tarot.ts';

const { namedNode } = N3.DataFactory;

type DeckRouteId = Extract<RouteId, `/decks/[deck]/${string}`>;

const ROUTE_LOOKUP: { class: string; path: DeckRouteId }[] = [
	{ class: TAROT.TarotCard.value, path: '/decks/[deck]/card' },
	{ class: RDFS.Class.value, path: '/decks/[deck]/cards' },
	{ class: TAROT.CardAttribute.value, path: '/decks/[deck]/cards' },
	{ class: TAROT.Symbol.value, path: '/decks/[deck]/symbol' }
];

export const currentDeck = (): string => page.params.deck ?? DEFAULT_DECK;

export function iriFromUrl(url: URL): NamedNode {
	return namedNode(decodeURIComponent(url.searchParams.get('iri') || ''));
}

export function linkToResource(iri: Term, path: DeckRouteId, deck: string): ResolvedPathname {
	return `${resolve(path, { deck })}?iri=${encodeURIComponent(iri.value)}` as ResolvedPathname;
}

/**
 * The page to link a term to (figures out the route when a user clicks
 * a link).
 */
export function pageFor(
	term: Term,
	dataset: DatasetCore | undefined,
	deck: string
): ResolvedPathname | null {
	// The root card class: "every card" is the deck's home page.
	if (term.equals(TAROT.TarotCard)) return resolve('/decks/[deck]', { deck });

	const types = new Set<string>();
	for (const { object } of dataset?.match(term, RDF.type, null) ?? []) types.add(object.value);

	const route = ROUTE_LOOKUP.find((r) => types.has(r.class));
	return route ? linkToResource(term, route.path, deck) : null;
}
