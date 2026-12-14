<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import type { RoomView } from '#lib/liars-dice/types.js';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	function describe(room: RoomView): string {
		if (room.phase === 'setup') return 'Waiting to start';
		if (room.phase === 'finished') return `${room.players[room.turn].name} won`;
		return room.turn === room.you ? 'Your turn' : `${room.players[room.turn].name}'s turn`;
	}
</script>

<svelte:head>
	<title>Jake Chen · Liar's Dice online</title>
</svelte:head>

<p class="eyebrow"><a href={resolve('/games/liars-dice')}>Liar's Dice</a> · Online</p>
<h1>Play online</h1>
<p class="lead">Three to six players, each on their own computer. Make a room, then send your friends its code.</p>

{#if data.user}
	<div class="dice-felt choices">
		<form method="POST" action="?/create" use:enhance>
			<button class="button" type="submit">Make a room</button>
		</form>
		<form class="join" method="POST" action="?/join" use:enhance>
			<label for="code">Room code</label>
			<input id="code" name="code" maxlength="6" autocomplete="off" autocapitalize="characters" required />
			<button class="button button--secondary" type="submit">Join</button>
		</form>
	</div>

	<div role="alert">
		{#if form?.message}<p class="error">{form.message}</p>{/if}
	</div>

	<h2>Your rooms</h2>
	{#if data.rooms.length > 0}
		<ul>
			{#each data.rooms as room (room.code)}
				<li>
					<a href={resolve('/games/liars-dice/online/[code]', { code: room.code })}>{room.code}</a>
					<span>{room.players.map((player) => player.name).join(', ')}</span>
					<span class="dice-note">{describe(room)}</span>
				</li>
			{/each}
		</ul>
	{:else}
		<p>You aren't in any rooms yet.</p>
	{/if}
{:else}
	<p class="dice-felt">
		<a href="{resolve('/login')}?redirectTo=/games/liars-dice/online">Log in</a> or
		<a href="{resolve('/register')}?redirectTo=/games/liars-dice/online">create an account</a> to play online.
	</p>
{/if}

<style>
	.choices,
	.join {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3);
	}

	.join {
		gap: var(--space-2);
	}

	label {
		font-weight: 700;
	}

	input {
		width: 8rem;
		min-height: 2.75rem;
		padding: 0 var(--space-2);
		border: 2px solid var(--color-text-muted);
		border-radius: var(--radius);
		font: inherit;
		text-transform: uppercase;
	}

	.error {
		margin-top: var(--space-3);
		padding: var(--space-2) var(--space-3);
		border: 2px solid var(--color-danger);
		border-radius: var(--radius);
		color: var(--color-danger);
	}

	ul {
		display: grid;
		gap: var(--space-2);
		padding: 0;
		list-style: none;
	}

	li {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3);
		padding: var(--space-2) var(--space-3);
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background-color: var(--color-surface);
	}

	li a {
		font-weight: 700;
		letter-spacing: 0.1em;
	}
</style>
