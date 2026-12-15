<script lang="ts">
	import { onMount } from 'svelte';
	import { invalidateAll } from '$app/navigation';
	import { page } from '$app/state';

	const SLOW_MS = 1500;

	let waking = $state(page.status === 503);

	onMount(() => {
		const timer = setTimeout(() => (waking = true), SLOW_MS);

		async function wake() {
			const response = await fetch('/wake').catch(() => null);
			clearTimeout(timer);
			if (waking && response?.ok) {
				if (page.error) location.reload();
				else await invalidateAll();
			}
			waking = false;
		}

		void wake();
		return () => clearTimeout(timer);
	});
</script>

<div role="status">
	{#if waking}
		<p class="banner">Waking up the game server. This can take up to a minute.</p>
	{/if}
</div>

<style>
	.banner {
		margin: 0;
		padding: var(--space-2) var(--space-3);
		background-color: var(--color-accent-soft);
		text-align: center;
	}
</style>
