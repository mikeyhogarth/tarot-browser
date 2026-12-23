<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	type Level = 1 | 2 | 3 | 4 | 5 | 6;

	interface Props extends HTMLAttributes<HTMLHeadingElement> {
		level?: Level;
		children: Snippet;
	}

	let { level = 2, children, class: className, ...rest }: Props = $props();

	const styles: Record<Level, string> = {
		1: 'text-4xl flourish-under',
		2: 'text-3xl flourish-beside',
		3: 'text-2xl',
		4: 'text-xl',
		5: 'text-lg',
		6: 'text-base'
	};
</script>

<svelte:element this={`h${level}`} class={[styles[level], className]} {...rest}>
	{@render children()}
</svelte:element>
