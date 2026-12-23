import { globSync } from 'node:fs';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { DECKS } from './src/lib/decks.ts';

const deckPages = globSync('**/+page.svelte', { cwd: 'src/routes/decks/[deck]' }).flatMap((file) =>
	Object.keys(DECKS).map(
		(deck): `/${string}` =>
			`/decks/${deck}${`/${file.replaceAll('\\', '/')}`.replace(/\/\+page\.svelte$/, '')}`
	)
);

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// Note the "404.html" here is just the github pages convention for 
			// static sites.
			adapter: adapter({ fallback: '404.html' }),
			prerender: { entries: ['*', ...deckPages] },

			// The cicd workflow sets BASE_PATH.
			paths: { base: (process.env.BASE_PATH ?? '') as '' | `/${string}` }
		})
	]
});
