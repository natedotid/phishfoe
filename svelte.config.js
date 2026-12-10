import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		files: {
			assets: 'public'
		},
		adapter: adapter({ pretty: false, strict: false }),
		prerender: {
			handleHttpError: 'ignore'
		}
	}
};

export default config;
