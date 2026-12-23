<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import Heading from './Heading.svelte';
	import Paragraph from './Paragraph.svelte';

	interface Props extends HTMLAttributes<HTMLElement> {
		children: Snippet;
		description?: Snippet;
	}

	let { children, description, class: className, ...rest }: Props = $props();
</script>

<header class={['space-y-3', className]} {...rest}>
	<Heading level={1}>
		{@render children()}
	</Heading>
	{#if description}
		<Paragraph>
			{@render description()}
		</Paragraph>
	{/if}
</header>
