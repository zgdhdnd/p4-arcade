<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		/** A server error for the whole form, shown above the fields. */
		message?: string;
		children: Snippet;
		footer: Snippet;
	}

	let { title, message, children, footer }: Props = $props();
</script>

<div class="panel">
	<p class="eyebrow">Battleship</p>
	<h1>{title}</h1>
	{#if message}
		<p class="message" role="alert">{message}</p>
	{/if}
	{@render children()}
	<p class="footer">{@render footer()}</p>
</div>

<style>
	.panel {
		max-width: 26rem;
		margin: 0 auto;
		padding: var(--space-4);
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background-color: var(--color-surface);
	}

	.message {
		padding: var(--space-2) var(--space-3);
		border: 2px solid var(--color-danger);
		border-radius: var(--radius);
		color: var(--color-danger);
	}

	.footer {
		margin: var(--space-3) 0 0;
		color: var(--color-text-muted);
	}
</style>
