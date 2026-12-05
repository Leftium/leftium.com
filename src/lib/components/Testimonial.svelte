<script lang="ts">
	import type { Snippet } from 'svelte'

	interface Props {
		name: string
		title: string
		href: string
		photo: string
		note?: string
		children: Snippet
	}

	let { name, title, href, photo, note, children }: Props = $props()
</script>

<div class="testimonial-container">
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external URL prop -->
	<a {href} class="testimonial-attribution" target="_blank" rel="noreferrer">
		<img src={photo} alt="" class="testimonial-photo" />
		<div>
			<p class="testimonial-name">{name}</p>
			<p class="testimonial-title">{title}</p>
		</div>
	</a>

	{#if note}
		<p class="testimonial-note"><em>{note}</em></p>
	{/if}

	{@render children()}
</div>
