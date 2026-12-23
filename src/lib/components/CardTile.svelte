<script lang="ts">
	import type { Quad_Subject } from '@rdfjs/types';
	import { currentDeck, linkToResource } from '#lib/routing.ts';
	import { transitioningCard } from '#lib/viewTransition.svelte.ts';

	/** Delay between one tile sliding in and the next, producing a cascade down the grid. */
	const STAGGER_MS = 50;

	interface Props {
		card: Quad_Subject;
		/** Position in its grid; later tiles slide in later. */
		index?: number;
	}

	let { card, index = 0 }: Props = $props();
</script>

<a
	href={linkToResource(card, '/decks/[deck]/card', currentDeck())}
	style:animation-delay="{index * STAGGER_MS}ms"
	class="card-tile gilt-frame flex h-full animate-card-tile-in flex-col items-center gap-2 bg-amber-50 p-3 text-center no-underline shadow-md transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 motion-reduce:animate-none"
>
	<!-- decorative: the visible name below labels the link -->
	<riverrun-image
		term={card}
		altPredicates={[]}
		loading="lazy"
		style:view-transition-name={transitioningCard() === card.value ? 'card-image' : undefined}
	></riverrun-image>
	<span class="font-display text-stone-900">
		<riverrun-term term={card} unlinked></riverrun-term>
	</span>
</a>
