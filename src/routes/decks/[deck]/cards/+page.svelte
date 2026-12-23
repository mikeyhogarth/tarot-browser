<script lang="ts">
	import { CardTiles, PageHeader, Paragraph } from '#lib';
	import { RDFS } from '#lib/vocabs/rdfs.ts';

	let { data } = $props();
	const iri = $derived(data.iri);
</script>

<section class="space-y-4">
	<PageHeader>
		<riverrun-term term={iri} unlinked></riverrun-term>
		{#snippet description()}
			<riverrun-term-values term={iri} predicate={RDFS.comment} firstOnly></riverrun-term-values>
		{/snippet}
	</PageHeader>
	<Paragraph>
		The following cards are associated with <riverrun-term term={iri}></riverrun-term>.
	</Paragraph>
	<CardTiles cards={data.cards} />
</section>
