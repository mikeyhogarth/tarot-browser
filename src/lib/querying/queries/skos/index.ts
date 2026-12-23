import type { Quad_Subject, Term } from '@rdfjs/types';
import type N3 from 'n3';
import { queryBindingsFrom } from '#lib/querying/engine.ts';
import topConcepts from './sparql/top-concepts.sparql?raw';

/** The top concepts of a concept scheme, alphabetically. */
export const getTopConcepts = async (scheme: Term, store: N3.Store): Promise<Quad_Subject[]> =>
	(await queryBindingsFrom(topConcepts, [store], { scheme })).map(
		(b) => b.get('concept') as Quad_Subject
	);
