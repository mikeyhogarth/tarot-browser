import type { Quad_Subject } from '@rdfjs/types';
import { getTopConcepts } from '#lib/querying/queries/skos/index.ts';
import { TAROT } from '#lib/vocabs/tarot.ts';
import { SKOS } from '#lib/vocabs/skos.ts';

export async function load({ parent }) {
	const { quads } = await parent();
	const topConcepts = await getTopConcepts(TAROT.SymbolScheme, quads);
	const groups = topConcepts.map((concept) => ({
		root: concept,
		// Note that we're only getting direct children of each top symbol (so SKOS.broader
		// does not need to be transitive here - that's why we're using the
		// rdfjs function instead of the sparql query that exists).
		children: quads
			.getSubjects(SKOS.broader, concept, null)
			.filter(
				(child) => quads.countQuads(child, SKOS.inScheme, TAROT.SymbolScheme, null) > 0
			) as Quad_Subject[]
	}));
	return { groups };
}
