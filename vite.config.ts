import adapter from '@sveltejs/adapter-auto'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import devtoolsJson from 'vite-plugin-devtools-json'
import { sveltekit } from '@sveltejs/kit/vite'
import { mdsvex, type MdsvexOptions } from 'mdsvex'
import { defineConfig } from 'vite'

const autolinkPattern =
	/(?<![\w@/.])(?:(?<email>[\w.+-]+@[\w-]+(?:\.[\w-]+)+)|(?<url>https?:\/\/[^\s<>()]+)|(?<domain>(?:[a-z0-9-]+\.)+(?:com|org|net|io|dev|app|co|edu|gov|ai)(?:\/[^\s<>()]*)?))(?<![.,;:!?])/gi

const autolinkPlugin: NonNullable<MdsvexOptions['parse_plugins']>[number] = {
	name: 'autolink',
	sequential: true,
	text(run) {
		for (let cur: typeof run.parent | null = run.parent; cur; cur = cur.parent) {
			if (cur.type === 'link' || cur.type === 'autolink') return
		}
		for (const match of run.text.matchAll(autolinkPattern)) {
			const text = match[0]
			const start = match.index
			const end = start + text.length
			const { email, url } = match.groups ?? {}
			const href = email ? `mailto:${email}` : url ? url : `https://${text}`
			run.replace(start, end, 'link', { href }).append('text', text)
		}
	},
}

export default defineConfig({
	plugins: [
		mdsvex({
			extensions: ['.svx', '.md'],
			parse_plugins: [autolinkPlugin],
		}),
		sveltekit({
			extensions: ['.svelte', '.svx', '.md'],
			preprocess: vitePreprocess(),
			adapter: adapter(),
		}),
		devtoolsJson(),
	],
})
