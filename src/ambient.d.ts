// TypeScript 6.0 requires type declarations for CSS side-effect imports.
// Open Props exports CSS files without type declarations.
declare module 'open-props/style'
declare module 'open-props/normalize'

declare module '*.md' {
	import type { Component } from 'svelte'
	const component: Component
	export default component
}

declare module '*.svx' {
	import type { Component } from 'svelte'
	const component: Component
	export default component
}
