import type { NamedNode, Quad_Subject, Term } from '@rdfjs/types';
import { TAROT } from '#lib/vocabs/tarot.ts';
import type N3 from 'n3';
import { queryBindingsFrom } from '#lib/querying/engine.ts';
import cardsRelatedTo from './sparql/cards-related-to.sparql?raw';
import cardsDepicting from './sparql/cards-depicting.sparql?raw';
import minorArcana from './sparql/minor-arcana.sparql?raw';

const cardsOf = async (sparql: string, store: N3.Store, bindings: Record<string, Term>) =>
	(await queryBindingsFrom(sparql, [store], bindings)).flatMap(
		(b) => (b.get('card') ?? []) as Quad_Subject
	);

/**
 * Every card related to a term, in numerical order: either a kind of card class (arcana, suit, court
 * card…) or associated with an attribute (element, zodiac sign, celestial body…).
 */
export const getCardsRelatedTo = (term: Term, store: N3.Store): Promise<Quad_Subject[]> =>
	cardsOf(cardsRelatedTo, store, { term });

/** Every card depicting a symbol or anything narrower than it (Animal includes Dog), in numerical order. */
export const getCardsDepicting = (symbol: Term, store: N3.Store): Promise<Quad_Subject[]> =>
	cardsOf(cardsDepicting, store, { symbol });

/** The Major Arcana cards, in numerical order. */
export const getMajorArcana = (store: N3.Store): Promise<Quad_Subject[]> =>
	getCardsRelatedTo(TAROT.MajorArcanaCard, store);

/** The Minor Arcana cards grouped by suit: suits in label order, cards in numerical order. */
export const getMinorArcanaBySuit = async (
	store: N3.Store
): Promise<{ suit: NamedNode; cards: Quad_Subject[] }[]> => {
	const bySuit = new Map<string, { suit: NamedNode; cards: Quad_Subject[] }>();
	for (const b of await queryBindingsFrom(minorArcana, [store])) {
		const suit = b.get('suit') as NamedNode;
		const group = bySuit.get(suit.value) ?? { suit, cards: [] };
		group.cards.push(b.get('card') as Quad_Subject);
		bySuit.set(suit.value, group);
	}
	return [...bySuit.values()];
};
