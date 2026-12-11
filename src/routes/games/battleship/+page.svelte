<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import GameList from '#lib/components/battleship/GameList.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	let creating = $state(false);

	const userId = $derived(data.user?.id ?? null);
	const active = $derived(data.mine.filter((game) => game.status !== 'finished'));
</script>

<svelte:head>
	<title>Jake Chen · Battleship</title>
</svelte:head>

<p class="eyebrow">Game 3 · Two players</p>
<h1>Battleship</h1>
<p class="lead">
	Hide five ships, then take turns firing at your opponent's ten-by-ten board. Sink their whole fleet
	first to win.
</p>

{#if data.user}
	<form
		method="POST"
		action="?/create"
		use:enhance={() => {
			creating = true;
			return async ({ update }) => {
				await update();
				creating = false;
			};
		}}
	>
		<button class="button" type="submit" disabled={creating}>{creating ? 'Creating…' : 'Start a new game'}</button>
	</form>
{:else}
	<p class="login-note">
		<a href="{resolve('/login')}?redirectTo=/games/battleship">Log in</a> or
		<a href="{resolve('/register')}?redirectTo=/games/battleship">create an account</a> to start or join a game.
		Anyone can watch a game once it's over.
	</p>
{/if}

{#if form?.message}
	<p class="error" role="alert">{form.message}</p>
{/if}

{#if data.user}
	<GameList id="mine-heading" title="Your games" games={active} {userId} empty="You aren't in any games yet. Start one, or join one below." />
{/if}

<GameList
	id="waiting-heading"
	title="Waiting for an opponent"
	games={data.waiting}
	{userId}
	joinable
	empty="Nobody is waiting right now. Start a game and share the link with a friend."
/>

<GameList id="finished-heading" title="Finished games" games={data.finished} {userId} empty="No games have finished yet." />

<style>
	.login-note {
		padding: var(--space-3);
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background-color: var(--color-surface);
	}

	.error {
		margin-top: var(--space-3);
		padding: var(--space-2) var(--space-3);
		border: 2px solid var(--color-danger);
		border-radius: var(--radius);
		color: var(--color-danger);
	}
</style>
