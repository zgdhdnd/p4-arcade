<script lang="ts">
	import BidForm from '#lib/components/liars-dice/BidForm.svelte';
	import CurrentBid from '#lib/components/liars-dice/CurrentBid.svelte';
	import Die from '#lib/components/liars-dice/Die.svelte';
	import PlayerList from '#lib/components/liars-dice/PlayerList.svelte';
	import Reveal from '#lib/components/liars-dice/Reveal.svelte';
	import Setup from '#lib/components/liars-dice/Setup.svelte';
<<<<<<< HEAD
	import { resolve } from '$app/paths';
=======
>>>>>>> 23a7e8c4e8cc32d7140cd29970086a6b54288d28
	import { countDice, play, type Action, type Game } from '@jakechen/arcade-core';

	let game = $state.raw<Game>({ phase: 'setup' });
	let names = $state(['Player 1', 'Player 2', 'Player 3']);
	let error = $state('');
	let heading: HTMLElement;

	const title = $derived.by(() => {
		switch (game.phase) {
			case 'setup':
				return "Who's playing?";
			case 'passing':
				return `Pass the computer to ${game.players[game.turn].name}`;
			case 'bidding':
				return `${game.players[game.turn].name}'s turn`;
			case 'reveal':
				return 'The reveal';
			case 'finished':
				return `${game.players[game.turn].name} wins!`;
			default:
				return game satisfies never;
		}
	});

	$effect(() => {
		if (game) heading.focus();
	});

	function dispatch(action: Action) {
		try {
			game = play(game, action);
			error = '';
		} catch (problem) {
			error = problem instanceof Error ? problem.message : 'Something went wrong.';
		}
	}

	function quit() {
		if (confirm('Stop this game and start a new one?')) dispatch({ type: 'newGame' });
	}
</script>

<svelte:head>
	<title>Jake Chen · Liar's Dice</title>
</svelte:head>

<div class="liars-dice">
	<p class="eyebrow">Liar's Dice{game.phase === 'setup' ? '' : ` · Round ${game.round}`}</p>
	<h1 tabindex="-1" bind:this={heading}>{title}</h1>

	<div role="alert">
		{#if error}<p class="error">{error}</p>{/if}
	</div>

	{#if game.phase === 'setup'}
<<<<<<< HEAD
		<p>
			Everyone shares this computer. Got your own?
			<a href={resolve('/games/liars-dice/online')}>Play online instead</a>.
		</p>
=======
>>>>>>> 23a7e8c4e8cc32d7140cd29970086a6b54288d28
		<Setup bind:names onstart={() => dispatch({ type: 'start', names })} />
	{:else}
		<div class="layout">
			<div class="dice-felt table">
				{#if game.phase === 'passing'}
					<CurrentBid players={game.players} bid={game.bid} />
					<p>Everyone else, look away.</p>
					<button class="button" type="button" onclick={() => dispatch({ type: 'look' })}>
						I'm {game.players[game.turn].name}, show my dice
					</button>
				{:else if game.phase === 'bidding'}
					<CurrentBid players={game.players} bid={game.bid} />
					<h2>Your dice</h2>
					<ul class="hand">
						{#each game.players[game.turn].dice as die, i (i)}
							<li><Die face={die} /></li>
						{/each}
					</ul>
					<BidForm
						lastBid={game.bid}
						diceInPlay={countDice(game.players)}
						onbid={(bid) => dispatch({ type: 'bid', bid })}
						onchallenge={() => dispatch({ type: 'challenge' })}
					/>
				{:else}
					<Reveal players={game.players} result={game.result} />
					{#if game.phase === 'reveal'}
						<button class="button" type="button" onclick={() => dispatch({ type: 'nextRound' })}>Next round</button>
					{:else}
						<button class="button" type="button" onclick={() => dispatch({ type: 'newGame' })}>Play again</button>
					{/if}
				{/if}
			</div>

			<div>
				<PlayerList players={game.players} turn={game.turn} phase={game.phase} />
				{#if game.phase !== 'finished'}
					<button class="button button--secondary" type="button" onclick={quit}>New game</button>
				{/if}
			</div>
		</div>
	{/if}
</div>

<style>
	h1:focus {
		outline: none;
	}

	.error {
		padding: var(--space-2) var(--space-3);
		border: 2px solid var(--color-danger);
		border-radius: var(--radius);
		background-color: var(--color-surface);
		color: var(--color-danger);
	}

	.layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-4);
	}

	.table {
		align-self: start;
	}

	.hand {
		padding: 0;
		list-style: none;
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 4rem));
		gap: var(--space-2);
		margin-bottom: var(--space-4);
	}

	@media (min-width: 56rem) {
		.layout {
			grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
		}
	}
</style>
