<script lang="ts">
	import { PageHeader } from '#lib';
	import { CARD_PREDICATES, TAROT } from '#lib/vocabs/tarot.ts';

	let { data } = $props();
	const iri = $derived(data.iri);
</script>

<div class="grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
	<riverrun-image
		term={iri}
		style:view-transition-name="card-image"
		class="md:col-start-2 md:row-start-1"
	></riverrun-image>

	<div class="min-w-0 space-y-6 md:col-start-1 md:row-start-1">
		<PageHeader>
			<riverrun-term term={iri} unlinked></riverrun-term>
			{#snippet description()}
				<riverrun-term-values term={iri} predicate={TAROT.hasVisualDescription} firstOnly
				></riverrun-term-values>
			{/snippet}
		</PageHeader>

		<riverrun-resource-description term={iri} predicates={CARD_PREDICATES} unlinkedPredicates
		></riverrun-resource-description>
	</div>
</div>
