import type { KnipConfig } from 'knip'

const scriptExtractor =
	/<script(?=[\s/>])((?:[^>"']|"[^"]*"|'[^']*')*)(?<!\/)>([\s\S]*?)<\/script>/gi

const config: KnipConfig = {
	tags: ['-lintignore'],
	entry: ['src/env.ts', 'src/routes/**/*.svx'],
	ignore: ['src/lib/index.ts'],
	ignoreDependencies: ['@leftium/nimble.css'],
	ignoreUnresolved: ['./@leftium/nimble\\.css/scss'],
	compilers: {
		svx: (text: string) =>
			Array.from(text.matchAll(scriptExtractor), (match) => match[2]).join(';\n'),
	},
}

export default config
