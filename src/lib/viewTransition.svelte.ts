import type { NavigationTarget, OnNavigate } from '$app/navigation';
import { iriFromUrl } from '#lib/routing.ts';

const TILE_PAGES = ['/decks/[deck]', '/decks/[deck]/cards', '/decks/[deck]/symbol'];

const state = $state<{ card?: string }>({});

export const transitioningCard = () => state.card;

const isTilePage = (target: NavigationTarget | null) => TILE_PAGES.includes(target?.route.id ?? '');
const isCardPage = (target: NavigationTarget | null) => target?.route.id === '/decks/[deck]/card';

/** Blows a card tile's image up into the card page's image (also see view-transitions.css). */
export const onNavigateTransition = (navigation: OnNavigate): Promise<void> | void => {
	const { from, to } = navigation;

	state.card = isTilePage(from) && isCardPage(to) ? iriFromUrl(to!.url).value : undefined;
	if (!document.startViewTransition) return;

	return new Promise<void>((resolve) => {
		document.startViewTransition(async () => {
			resolve();
			await navigation.complete;
		});
	});
};
