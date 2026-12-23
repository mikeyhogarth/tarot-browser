import { DataFactory } from 'n3';

const { namedNode } = DataFactory;

const NS = 'http://www.w3.org/2004/02/skos/core#';

export const SKOS = Object.freeze({
	NS,

	// Classes
	Concept: namedNode(`${NS}Concept`),
	ConceptScheme: namedNode(`${NS}ConceptScheme`),

	// Properties
	broader: namedNode(`${NS}broader`),
	narrower: namedNode(`${NS}narrower`),
	related: namedNode(`${NS}related`),
	inScheme: namedNode(`${NS}inScheme`),
	definition: namedNode(`${NS}definition`),
	prefLabel: namedNode(`${NS}prefLabel`),
	altLabel: namedNode(`${NS}altLabel`)
});
