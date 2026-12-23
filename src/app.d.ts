// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

// Riverrun components HTML extensions.
// This block is generic over every riverrun element — adding a component or a prop
// in riverrun-ui requires no change here. See the "Type-checking templates"
// section of the components package README for how this generalizes to other frameworks.
import type { HTMLAttributes } from 'svelte/elements';
import type { RiverrunTag, RiverrunProps } from 'riverrun-ui';

type RiverrunSvelteElements = {
	[K in RiverrunTag]: HTMLAttributes<HTMLElement> &
		Partial<RiverrunProps<HTMLElementTagNameMap[K]>>;
};

declare module 'svelte/elements' {
	// eslint-disable-next-line @typescript-eslint/no-empty-object-type
	interface SvelteHTMLElements extends RiverrunSvelteElements {}
}

export {};
