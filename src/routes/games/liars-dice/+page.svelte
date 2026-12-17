<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import { LIARS_DICE } from '@jakechen/arcade-core';
	import type { PageProps, SubmitFunction } from './$types';

	let { data, form }: PageProps = $props();
	let busy = $state(false);

	const loginLink = `?redirectTo=${encodeURIComponent('/games/liars-dice')}`;

	const pending: SubmitFunction = () => {
		busy = true;
		return async ({ update }) => {
			await update();
			busy = false;
		};
	};
</script>

<svelte:head>
	<title>Jake Chen · Liar's Dice</title>
</svelte:head>

<p class="eyebrow">Game 4 · {LIARS_DICE.minPlayers} to {LIARS_DICE.maxPlayers} players, live</p>
<h1>Liar's Dice</h1>
<p class="lead">Roll in secret, bid on everyone's dice, and catch your friends bluffing. Be the last one holding dice to win.</p>

{#if data.user}
	<div class="choices">
		<form class="choice" method="POST" action="?/create" use:enhance={pending}>
			<h2>Start a room</h2>
			<p>You'll get a link and a code to share.</p>
			<button class="button" type="submit" disabled={busy}>Create a room</button>
		</form>
		<form class="choice" method="POST" action="?/join" use:enhance={pending}>
			<h2>Join a room</h2>
			<label for="code">Room code</label>
			<div class="code-row">
				<input id="code" name="code" value={form?.code ?? ''} autocomplete="off" autocapitalize="characters" maxlength="6" required />
				<button class="button" type="submit" disabled={busy}>Join</button>
			</div>
		</form>
	</div>
{:else}
	<p class="choice">
		<a href="{resolve('/login')}{loginLink}">Log in</a> or <a href="{resolve('/register')}{loginLink}">create an account</a> to
		play. You can watch live games without an account.
	</p>
{/if}

{#if form?.message}
	<p class="error" role="alert">{form.message}</p>
{/if}

{#if data.mine.length > 0}
	<section aria-labelledby="mine-heading">
		<h2 id="mine-heading">Your games</h2>
		<ul class="games">
			{#each data.mine as room (room.id)}
				<li>
					<span>Room {room.id}: {room.players.join(', ')}</span>
					<a class="button button--secondary" href={resolve('/games/liars-dice/[id]', { id: room.id })}>
						Rejoin<span class="visually-hidden">&nbsp;room {room.id}</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>
{/if}

<section aria-labelledby="live-heading">
	<h2 id="live-heading">Live games</h2>
	{#if data.live.length === 0}
		<p class="empty">No other games are being played right now.</p>
	{:else}
		<ul class="games">
			{#each data.live as room (room.id)}
				<li>
					<span>Room {room.id}: {room.players.join(', ')}</span>
					<a class="button button--secondary" href={resolve('/games/liars-dice/[id]', { id: room.id })}>
						Watch<span class="visually-hidden">&nbsp;room {room.id}</span>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</section>

<section aria-labelledby="rules-heading">
	<h2 id="rules-heading">How to play</h2>
	<ol class="rules">
		<li>Everyone rolls {LIARS_DICE.dicePerPlayer} dice and looks only at their own.</li>
		<li>On your turn, bid how many dice on the whole table show a face, such as "4 dice showing 3". Ones are wild, so they count too.</li>
		<li>Each bid has to raise the last one: more dice, or the same number of a higher face.</li>
		<li>Don't believe the last bid? Call liar. Everyone reveals. If there are enough dice, you lose one. If not, the bidder does.</li>
		<li>The loser starts the next round. Take longer than 45 seconds on a turn and you lose a die.</li>
	</ol>
</section>

<section aria-labelledby="finished-heading">
	<h2 id="finished-heading">Finished games</h2>
	{#if data.finished.length === 0}
		<p class="empty">No games have finished yet.</p>
	{:else}
		<ul class="games">
			{#each data.finished as game (game.id)}
				<li>
					<span>{game.players[0].username} beat {game.players.slice(1).map((player) => player.username).join(', ')}</span>
					<a class="button button--secondary" href={resolve('/games/liars-dice/[id]', { id: game.id })}>
						View<span class="visually-hidden">&nbsp;game {game.id}</span>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</section>

<style>
	section {
		margin-top: var(--space-4);
	}

	.choices {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
		gap: var(--space-3);
	}

	.choice {
		padding: var(--space-3);
		border: 1px solid var(--felt-line);
		border-radius: var(--radius);
		background-color: var(--felt);
	}

	label {
		font-weight: 700;
	}

	.code-row {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	input {
		flex: 1 1 8rem;
		min-width: 0;
		min-height: var(--tap);
		padding: 0 var(--space-2);
		border: 2px solid var(--color-text-muted);
		border-radius: calc(var(--radius) / 2);
		font: inherit;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.error {
		padding: var(--space-2) var(--space-3);
		border: 2px solid var(--color-danger);
		border-radius: var(--radius);
		color: var(--color-danger);
	}

	.rules {
		max-width: var(--measure);
		padding-left: var(--space-4);
	}

	.empty {
		padding: var(--space-3);
		border: 1px dashed var(--color-border);
		border-radius: var(--radius);
		color: var(--color-text-muted);
	}

	.games {
		display: grid;
		gap: var(--space-2);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.games li {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		padding: var(--space-2) var(--space-3);
		border: 1px solid var(--color-border);
		border-left: 4px solid var(--felt-dark);
		border-radius: var(--radius);
		background-color: var(--color-surface);
		overflow-wrap: anywhere;
	}
</style>
