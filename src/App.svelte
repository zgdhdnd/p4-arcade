<script lang="ts">
	import BidForm from './components/BidForm.svelte';
	import CurrentBid from './components/CurrentBid.svelte';
	import Die from './components/Die.svelte';
	import PlayerList from './components/PlayerList.svelte';
	import Reveal from './components/Reveal.svelte';
	import Setup from './components/Setup.svelte';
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

<main>
	<p class="eyebrow">Liar's Dice{game.phase === 'setup' ? '' : ` · Round ${game.round}`}</p>
	<h1 tabindex="-1" bind:this={heading}>{title}</h1>

	<div role="alert">
		{#if error}<p class="error">{error}</p>{/if}
	</div>

	{#if game.phase === 'setup'}
		<Setup bind:names onstart={() => dispatch({ type: 'start', names })} />
	{:else}
		<div class="layout">
			<div class="felt table">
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

	{#if game.phase === 'setup'}
		<p><a href="?online">Play online instead</a></p>
	{/if}
</main>

<style>
	main {
		max-width: 72rem;
		margin: 0 auto;
		padding: var(--space-4) var(--space-3);
	}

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
