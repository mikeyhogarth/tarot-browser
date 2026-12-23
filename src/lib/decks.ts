const rws = 'https://w3id.org/taro/deck/rws';
const marseille = 'https://w3id.org/taro/deck/marseille';
const solaBusca = 'https://w3id.org/taro/deck/sola-busca';

/** Deck lookup (also defines slugs). */
export const DECKS: Record<string, string> = { rws, marseille, 'sola-busca': solaBusca };

/** Rider Waite Smith is the default */
export const DEFAULT_DECK = 'rws';

export const isDeck = (slug: string): boolean => Object.hasOwn(DECKS, slug);
