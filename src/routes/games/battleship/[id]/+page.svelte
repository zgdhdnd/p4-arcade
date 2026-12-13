<script lang="ts">
	import { onMount } from 'svelte';
	import { enhance } from '$app/forms';
	import { invalidateAll } from '$app/navigation';
	import { resolve } from '$app/paths';
	import BattleBoard from '#lib/components/battleship/BattleBoard.svelte';
	import Legend from '#lib/components/battleship/Legend.svelte';
	import ShipPlacer from '#lib/components/battleship/ShipPlacer.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	const game = $derived(data.game);
	const me = $derived(game.players.find((player) => player.id === game.you) ?? null);
	const opponent = $derived(me ? game.players.find((player) => player.id !== me.id) : null);
	const myTurn = $derived(game.status === 'playing' && game.turn === me?.id);
	const placing = $derived(me !== null && !me.ready && (game.status === 'waiting' || game.status === 'placing'));
	const showBoards = $derived(game.status === 'playing' || game.status === 'finished');

	const title = $derived(
		game.players.length === 2 ? `${game.players[0].username} vs ${game.players[1].username}` : `${game.players[0].username}'s game`
	);

	const status = $derived.by(() => {
		const winner = game.players.find((player) => player.id === game.winner);
		if (game.status === 'finished') {
			if (!me) return `Game over. ${winner?.username} won.`;
			return winner?.id === me.id ? 'You won! Every enemy ship is sunk.' : `You lost. ${winner?.username} sank your whole fleet.`;
		}
		if (!me) return 'Waiting for a second player. Join to play.';
		if (game.status === 'waiting') {
			return me.ready
				? 'Your ships are locked in. Waiting for an opponent to join.'
				: 'Waiting for an opponent. Arrange your ships while you wait.';
		}
		if (game.status === 'placing') {
			return me.ready ? `Waiting for ${opponent?.username} to place their ships.` : 'Place your ships, then lock them in.';
		}
		return myTurn ? 'Your turn. Pick a square on the enemy board.' : `${opponent?.username} is taking their shot.`;
	});

	// Polling: every 15 seconds, ask whether the game has changed, and reload only
	// the page's data if it has. Stops once the game is over.
	let checking = $state(false);

	async function checkForChanges() {
		if (game.status === 'finished' || document.hidden) return;
		checking = true;
		try {
			const response = await fetch(`/games/battleship/${game.id}/version`);
			if (response.ok && (await response.json()).version !== game.version) await invalidateAll();
		} finally {
			checking = false;
		}
	}

	onMount(() => {
		const timer = setInterval(checkForChanges, 15_000);
		return () => clearInterval(timer);
	});
</script>

<svelte:head>
	<title>Jake Chen · Battleship · {title}</title>
</svelte:head>

<p class="eyebrow"><a href={resolve('/games/battleship')}>Battleship</a> · Game</p>
<h1>{title}</h1>

<div class="status" class:your-turn={myTurn} class:over={game.status === 'finished'} aria-live="polite">
	<p>{status}</p>
	{#if game.status !== 'finished' && me}
		<p class="poll">
			{checking ? 'Checking for moves…' : 'Updates every 15 seconds.'}
			<button class="link-button" type="button" onclick={() => invalidateAll()}>Check now</button>
		</p>
	{/if}
</div>

{#if form?.message}
	<p class="error" role="alert">{form.message}</p>
{/if}

{#if !me && game.status === 'waiting' && data.user}
	<form method="POST" action="?/join" use:enhance>
		<button class="button" type="submit">Join this game</button>
	</form>
{/if}

{#if placing && me}
	<section aria-labelledby="placing-heading">
		<h2 id="placing-heading">Place your fleet</h2>
		<ShipPlacer initialShips={game.boards[me.id].ships} />
	</section>
{:else if showBoards}
	<div class="boards">
		{#if me && opponent}
			<section>
				<BattleBoard
					kind="target"
					caption="Enemy waters: your shots at {opponent.username}"
					board={game.boards[opponent.id]}
					interactive={game.status === 'playing'}
					canFire={myTurn}
				/>
			</section>
			<section>
				<BattleBoard kind="fleet" caption="Your fleet" board={game.boards[me.id]} />
			</section>
		{:else}
			{#each game.players as player (player.id)}
				<section>
					<BattleBoard kind="fleet" caption="{player.username}'s fleet" board={game.boards[player.id]} />
				</section>
			{/each}
		{/if}
	</div>
	<Legend />
{/if}

<style>
	.eyebrow a {
		color: inherit;
	}

	.status {
		margin: var(--space-3) 0;
		padding: var(--space-3);
		border: 1px solid var(--color-border);
		border-left: 6px solid var(--color-text-muted);
		border-radius: var(--radius);
		background-color: var(--color-surface);
	}

	.status p {
		margin: 0;
	}

	.status > p:first-child {
		font-size: var(--text-lg);
		font-weight: 700;
	}

	.your-turn {
		border-left-color: var(--color-accent);
		background-color: var(--color-accent-soft);
	}

	.over {
		border-left-color: var(--color-success);
	}

	.poll {
		color: var(--color-text-muted);
		font-size: var(--text-sm);
	}

	.link-button {
		min-height: var(--tap);
		padding: 0 var(--space-2);
		border: 0;
		background: none;
		color: var(--color-accent);
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}

	.error {
		padding: var(--space-2) var(--space-3);
		border: 2px solid var(--color-danger);
		border-radius: var(--radius);
		color: var(--color-danger);
	}

	.boards {
		display: grid;
		gap: var(--space-4);
		margin-bottom: var(--space-4);
	}

	@media (min-width: 56rem) {
		.boards {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
