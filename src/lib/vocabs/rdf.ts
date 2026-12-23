import { DataFactory } from 'n3';

const { namedNode } = DataFactory;

const NS = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';

export const RDF = Object.freeze({
	NS,

	// Properties
	type: namedNode(`${NS}type`)
});
