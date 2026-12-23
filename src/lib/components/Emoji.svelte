<script lang="ts">
	import { SKOS } from '#lib/vocabs/skos.ts';

	// Reads the emoji from the nearest riverrun-quad-provider.
	let { term } = $props();
</script>

<span aria-hidden="true">
	<riverrun-term-display-provider
		termDisplayOptions={{ language: 'und-Zsye', fallbackToUntagged: false }}
	>
		<riverrun-term-values {term} predicate={SKOS.altLabel} firstOnly></riverrun-term-values>
	</riverrun-term-display-provider>
</span>
