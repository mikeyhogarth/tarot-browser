<script lang="ts">
	import { CardTiles, Emoji, PageHeader, Paragraph } from '#lib';
	import { SKOS } from '#lib/vocabs/skos.ts';

	let { data } = $props();
	const iri = $derived(data.iri);
</script>

<div class="space-y-5">
	<PageHeader>
		<Emoji term={iri} />
		<riverrun-term term={iri} unlinked></riverrun-term>
		{#snippet description()}
			<riverrun-term-values term={iri} predicate={SKOS.definition} firstOnly></riverrun-term-values>
		{/snippet}
	</PageHeader>

	<riverrun-resource-description
		class="symbolism-relationships block border-y-4 border-double border-yellow-600 py-3"
		term={iri}
		predicates={[SKOS.broader, SKOS.narrower, SKOS.related]}
		unlinkedPredicates
	></riverrun-resource-description>
</div>

<section class="space-y-4">
	<Paragraph>
		The following cards may depict <riverrun-term term={iri}></riverrun-term>.
	</Paragraph>
	<CardTiles cards={data.cards} />
</section>

<style>
	.symbolism-relationships::part(list) {
		display: grid;
		gap: 0.25rem;
	}
	.symbolism-relationships::part(entry) {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.2rem 1rem;
		/* hanging indent: wrapped values line up under the first */
		padding: 0 0 0 6rem;
		border: none;
	}
	.symbolism-relationships::part(predicate) {
		width: 5rem;
		margin-left: -6rem;
		flex-shrink: 0;
		font-weight: 500;
	}
	.symbolism-relationships::part(object) {
		margin: 0;
	}
</style>
