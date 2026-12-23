<script lang="ts">
	import type { Quad_Subject } from '@rdfjs/types';
	import CardTile from './CardTile.svelte';

	interface Props {
		cards: Quad_Subject[];
	}

	let { cards }: Props = $props();
</script>

<ul class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
	{#each cards as card, index (card.value)}
		<li><CardTile {card} {index} /></li>
	{/each}
</ul>
