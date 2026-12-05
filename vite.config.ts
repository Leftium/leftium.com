import adapter from '@sveltejs/adapter-auto'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import devtoolsJson from 'vite-plugin-devtools-json'
import { sveltekit } from '@sveltejs/kit/vite'
import { mdsvex, type ParsePlugin } from 'mdsvex'
import { defineConfig } from 'vite'

const autolinkPattern =
	/(?<![\w@/.])(?:(?<email>[\w.+-]+@[\w-]+(?:\.[\w-]+)+)|(?<url>https?:\/\/[^\s<>()"'[\]]+)|(?<domain>(?:[a-z0-9-]+\.)+(?:com|org|net|io|dev|app|co|edu|gov|ai)(?![a-z0-9-])(?!\.[a-z0-9])(?:\/[^\s<>()"'[\]]*)?))(?<![.,;:!?])/gi

const resumePlugin: ParsePlugin = {
	name: 'resume',
	sequential: true,
	text(run, ctx) {
		if (!ctx.filename?.endsWith('/resume.md')) return
		for (let cur: typeof run.parent | null = run.parent; cur; cur = cur.parent) {
			if (
				cur.type === 'link' ||
				cur.type === 'autolink' ||
				(cur.type === 'html' && String(cur.attrs.tag).toLowerCase() === 'a')
			) {
				return
			}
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
	document(root, ctx) {
		if (!ctx.filename?.endsWith('/resume.md')) return
		const first = root.first_child
		const child = first?.first_child
		if (
			first?.type === 'paragraph' &&
			child?.type === 'image' &&
			!child.next &&
			child.text_content === 'Logo'
		) {
			first.remove()
		}
	},
}

export default defineConfig({
	plugins: [
		mdsvex({
			extensions: ['.svx', '.md'],
			parse_plugins: [resumePlugin],
		}),
		sveltekit({
			extensions: ['.svelte', '.svx', '.md'],
			preprocess: vitePreprocess(),
			adapter: adapter(),
		}),
		devtoolsJson(),
	],
})
