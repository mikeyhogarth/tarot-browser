<script lang="ts">
	import { Emoji, Heading, PageHeader } from '#lib';
	import { SKOS } from '#lib/vocabs/skos.ts';

	let { data } = $props();
</script>

<PageHeader>
	Symbol Browser
	{#snippet description()}
		Explore the symbology within the current Tarot deck.
	{/snippet}
</PageHeader>
<div class="columns-1 gap-6 sm:columns-2 lg:columns-3">
	{#each data.groups as { root, children } (root.value)}
		<article class="gilt-frame mb-6 break-inside-avoid bg-white p-5 shadow-sm">
			<header class="mb-3 space-y-1 border-b border-yellow-600 pb-3">
				<div class="flex items-baseline justify-between gap-3">
					<Heading level={3}>
						<Emoji term={root} />
						<riverrun-term term={root}></riverrun-term>
					</Heading>
					<span class="text-xs text-stone-500">{children.length} symbols</span>
				</div>
				<p class="text-sm text-stone-600">
					<riverrun-term-values term={root} predicate={SKOS.definition} firstOnly
					></riverrun-term-values>
				</p>
			</header>
			<riverrun-tree-view roots={children} predicate={SKOS.broader} childDirection="incoming"
			></riverrun-tree-view>
		</article>
	{/each}
</div>
