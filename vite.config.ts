import adapter from '@sveltejs/adapter-auto'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import devtoolsJson from 'vite-plugin-devtools-json'
import { sveltekit } from '@sveltejs/kit/vite'
import { mdsvex } from 'mdsvex'
import { defineConfig } from 'vite'

export default defineConfig({
	plugins: [
		mdsvex({
			extensions: ['.svx', '.md'],
		}),
		sveltekit({
			extensions: ['.svelte', '.svx', '.md'],
			preprocess: vitePreprocess(),
			adapter: adapter(),
		}),
		devtoolsJson(),
	],
})
