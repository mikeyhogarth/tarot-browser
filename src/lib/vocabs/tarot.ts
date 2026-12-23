import { DataFactory } from 'n3';
import { CORR } from './corr';
import { RDF } from './rdf';

const { namedNode } = DataFactory;

const NS = 'https://w3id.org/taro/ontology#';

export const TAROT = Object.freeze({
	NS,

	// Classes
	CardAttribute: namedNode(`${NS}CardAttribute`),
	Deck: namedNode(`${NS}Deck`),
	TarotCard: namedNode(`${NS}TarotCard`),
	Symbol: namedNode(`${NS}Symbol`),
	MajorArcanaCard: namedNode(`${NS}MajorArcanaCard`),
	MinorArcanaCard: namedNode(`${NS}MinorArcanaCard`),
	CourtCard: namedNode(`${NS}CourtCard`),
	PipCard: namedNode(`${NS}PipCard`),

	// Concept schemes
	SymbolScheme: namedNode('https://w3id.org/taro/symbol'),

	// Properties
	depictsSymbol: namedNode(`${NS}depictsSymbol`),
	hasRank: namedNode(`${NS}hasRank`),
	hasSuit: namedNode(`${NS}hasSuit`),
	hasCardNumber: namedNode(`${NS}hasCardNumber`),
	inDeck: namedNode(`${NS}inDeck`),
	hasInterpretation: namedNode(`${NS}hasInterpretation`),
	hasPopularInterpretation: namedNode(`${NS}hasPopularInterpretation`),
	hasVisualDescription: namedNode(`${NS}hasVisualDescription`)
});

/** The predicates worth showing when describing a card, in display order. */
export const CARD_PREDICATES = [
	RDF.type,
	TAROT.hasPopularInterpretation,
	TAROT.hasCardNumber,
	CORR.correspondsToHebrewLetter,
	TAROT.hasRank,
	TAROT.hasSuit,
	CORR.correspondsToElement,
	CORR.correspondsToZodiacSign,
	CORR.correspondsToCelestialBody,
	TAROT.depictsSymbol
];
