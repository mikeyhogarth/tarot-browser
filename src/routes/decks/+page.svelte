<script lang="ts">
	import { PageHeader } from '#lib';
	import { resolve } from '$app/paths';
	import { RDFS } from '#lib/vocabs/rdfs.ts';

	let { data } = $props();
</script>

<PageHeader>
	Decks
	{#snippet description()}
		Choose which deck to browse.
	{/snippet}
</PageHeader>
<ul class="space-y-3">
	{#each data.decks as { slug, iri } (slug)}
		<li>
			<!-- svelte-ignore a11y_consider_explicit_label (the name is rendered by <riverrun-term>) -->
			<a
				href={resolve('/decks/[deck]', { deck: slug })}
				class="gilt-frame block space-y-1 bg-white p-5 no-underline shadow-sm hover:border-red-700 hover:outline-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
			>
				<span class="block font-display text-xl">
					<riverrun-term term={iri} unlinked></riverrun-term>
				</span>
				<span class="inline-block w-full text-sm text-stone-600">
					<riverrun-term-values term={iri} predicate={RDFS.comment} firstOnly
					></riverrun-term-values>
				</span>
			</a>
		</li>
	{/each}
</ul>
