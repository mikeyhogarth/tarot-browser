import { getMajorArcana, getMinorArcanaBySuit } from '#lib/querying/queries/tarot/index.ts';

export async function load({ parent }) {
	const { quads } = await parent();
	const [major, minor] = await Promise.all([getMajorArcana(quads), getMinorArcanaBySuit(quads)]);
	return { major, minor };
}
