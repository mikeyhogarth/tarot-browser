<script lang="ts">
	import { CardTiles, Heading } from '#lib';

	let { data } = $props();
</script>

<section class="space-y-4">
	<Heading level={2}>Major Arcana</Heading>
	<CardTiles cards={data.major} />
</section>

<section class="space-y-6">
	<Heading level={2}>Minor Arcana</Heading>
	{#each data.minor as { suit, cards } (suit.value)}
		<div class="space-y-4">
			<Heading level={3}>
				<riverrun-term term={suit} unlinked></riverrun-term>
			</Heading>
			<CardTiles {cards} />
		</div>
	{/each}
</section>
