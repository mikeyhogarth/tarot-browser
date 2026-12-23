<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	interface Props extends HTMLAttributes<HTMLParagraphElement> {
		children: Snippet;
	}

	let { children, class: className, ...rest }: Props = $props();
</script>

<p class={['max-w-prose text-stone-700', className]} {...rest}>
	{@render children()}
</p>
