<script lang="ts">
	import '../lib/styles/layout.css';
	import 'riverrun-ui';
	import 'riverrun-ui/variables.css';

	import { onMount } from 'svelte';
	import type { LayoutProps } from './$types';
	import type { TermDisplayOptions } from 'riverrun-ui';
	import { Nav, pageFor } from '#lib';
	import { resolve } from '$app/paths';
	import { currentDeck } from '#lib/routing.ts';
	import { onNavigate } from '$app/navigation';
	import { onNavigateTransition } from '#lib/viewTransition.svelte.ts';
	import { RDFS } from '#lib/vocabs/rdfs.ts';
	import { SKOS } from '#lib/vocabs/skos.ts';

	let { children, data }: LayoutProps = $props();

	onNavigate(onNavigateTransition);

	// the spinner from app.html
	onMount(() => document.getElementById('loading')?.remove());

	const termDisplayOptions: TermDisplayOptions = $derived({
		language: 'en',
		labelPredicates: [SKOS.prefLabel, RDFS.label],
		hrefResolver: (term, { dataset }) => pageFor(term, dataset, currentDeck())
	});
</script>

<svelte:head>
	<title>Tarot Browser</title>
</svelte:head>

<div class="parchment flex min-h-screen flex-col text-stone-900 antialiased">
	<header class="border-b-4 border-double border-yellow-600 bg-red-900">
		<div
			class="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-4 sm:flex-row sm:flex-wrap sm:justify-between sm:px-6 lg:px-8"
		>
			<a
				href={resolve('/decks/[deck]', { deck: currentDeck() })}
				class="font-display text-3xl text-white no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
			>
				Tarot Browser
			</a>
			<Nav />
		</div>
	</header>
	<main class="mx-auto w-full max-w-7xl flex-1 px-4 pt-8 pb-16 sm:px-6 lg:px-8">
		<riverrun-term-display-provider {termDisplayOptions}>
			<riverrun-quad-provider quads={data.quads} class="block space-y-10">
				{@render children()}
			</riverrun-quad-provider>
		</riverrun-term-display-provider>
	</main>
	<footer class="border-t-4 border-double border-yellow-600 bg-white">
		<p class="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-stone-600 sm:px-6 lg:px-8">
			Made with ♥ by Mikey and Laura using <a href="https://github.com/mikeyhogarth/riverrun-ui">
				riverrun-ui
			</a>
			and the <a href="https://mikeyhogarth.github.io/tarot-ontology/">TAR-O dataset</a>.
			<br />
			<a href="https://github.com/mikeyhogarth/tarot-browser">Source code</a> available on github.
		</p>
	</footer>
</div>
