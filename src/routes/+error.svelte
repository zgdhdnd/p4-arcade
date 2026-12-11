<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';

	const titles: Record<number, string> = {
		401: 'Log in to see this',
		403: "This isn't your game",
		404: 'Page not found',
		503: 'The game server is asleep'
	};
	const title = $derived(titles[page.status] ?? 'Something went wrong');
</script>

<svelte:head>
	<title>Jake Chen · {title}</title>
</svelte:head>

<p class="eyebrow">Error {page.status}</p>
<h1>{title}</h1>
<p class="lead">{page.error?.message}</p>

<p class="actions">
	{#if page.status === 401}
		<a class="button" href="{resolve('/login')}?redirectTo={encodeURIComponent(page.url.pathname)}">Log in</a>
	{:else if page.status === 503}
		<a class="button" href={page.url.pathname}>Try again</a>
	{/if}
	<a class="button button--secondary" href={resolve('/games/battleship')}>Back to Battleship</a>
	<a class="button button--secondary" href={resolve('/')}>Home</a>
</p>

<style>
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}
</style>
