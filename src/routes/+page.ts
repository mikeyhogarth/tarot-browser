import { redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { DEFAULT_DECK } from '#lib/querying/engine.ts';

// There's no page at the root, so redirect to the default deck if
// anyone ends up there.
export function load() {
	redirect(307, resolve('/decks/[deck]', { deck: DEFAULT_DECK }));
}
