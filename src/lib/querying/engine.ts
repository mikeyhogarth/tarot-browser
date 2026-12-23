import { QueryEngine } from '@comunica/query-sparql';
import { BindingsFactory } from '@comunica/utils-bindings-factory';
import dataFactory from '@rdfjs/data-model';
import type N3 from 'n3';
import type { Bindings, Quad, Term } from '@rdfjs/types';

type QuerySource = N3.Store | string;

const engine = new QueryEngine();
const bindingsFactory = new BindingsFactory(dataFactory);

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
