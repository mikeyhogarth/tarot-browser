<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { currentDeck } from '#lib/routing.ts';

	interface Props extends HTMLAttributes<HTMLElement> {
		class?: string;
	}

	let { class: className, ...rest }: Props = $props();

	const deck = $derived(currentDeck());
	const links = $derived([
		{ href: resolve('/decks/[deck]', { deck }), label: 'Home' },
		{ href: resolve('/decks/[deck]/symbols', { deck }), label: 'Symbol Browser' },
		{ href: resolve('/decks'), label: 'Decks' }
	]);

	const linkClass =
		'rounded-xs px-3 py-2 font-medium whitespace-nowrap tracking-wide [font-variant-caps:small-caps] text-white no-underline transition-colors hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
	const activeLinkClass = 'bg-red-950';
</script>

<nav aria-label="Main" class={[className]} {...rest}>
	<ul class="flex flex-wrap items-center justify-center gap-1">
		{#each links as { href, label } (href)}
			{const isActive = $derived(page.url.pathname === href)}
			<li>
				<a
					{href}
					class={[linkClass, isActive && activeLinkClass]}
					aria-current={isActive ? 'page' : undefined}
				>
					{label}
				</a>
			</li>
		{/each}
	</ul>
</nav>
