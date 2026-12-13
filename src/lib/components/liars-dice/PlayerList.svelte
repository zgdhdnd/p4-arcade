<script lang="ts">
<<<<<<< HEAD
	import type { Game } from '@jakechen/arcade-core';
	import { diceText } from '#lib/liars-dice/text.js';
	import type { TablePlayer } from '#lib/liars-dice/types.js';

	let { players, turn, phase }: { players: TablePlayer[]; turn: number; phase: Game['phase'] } = $props();
=======
	import type { Game, Player } from '@jakechen/arcade-core';
	import { diceText } from '#lib/liars-dice/text.js';

	let { players, turn, phase }: { players: Player[]; turn: number; phase: Game['phase'] } = $props();
>>>>>>> 23a7e8c4e8cc32d7140cd29970086a6b54288d28

	const badge = $derived(phase === 'finished' ? 'Winner' : phase === 'reveal' ? 'Next' : 'Turn');
</script>

<h2>Players</h2>
<ul>
	{#each players as player, i (player.name)}
		<li class:turn={i === turn}>
			<span class="name">{player.name}</span>
			{#if i === turn}<span class="badge">{badge}</span>{/if}
			<span class="dice-note dice">
				{#each player.dice, j (j)}<span class="cup" aria-hidden="true"></span>{/each}
				{player.dice.length === 0 ? 'Out' : diceText(player.dice.length)}
			</span>
		</li>
	{/each}
</ul>

<style>
	ul {
		padding: 0;
		list-style: none;
		display: grid;
		gap: var(--space-2);
		margin-bottom: var(--space-3);
	}

	li {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-1) var(--space-2);
		min-height: 4rem;
		padding: var(--space-2) var(--space-3);
		border: 1px solid var(--color-border);
		border-left-width: 6px;
		border-radius: var(--radius);
		background-color: var(--color-surface);
	}

	.turn {
		border-left-color: var(--felt-dark);
		background-color: var(--felt);
	}

	.name {
		font-weight: 700;
		overflow-wrap: anywhere;
	}

	.badge {
		padding: 0 var(--space-2);
		border-radius: 999px;
		background-color: var(--felt-dark);
		color: #ffffff;
		font-size: var(--text-sm);
		font-weight: 700;
	}

	.dice {
		display: flex;
		align-items: center;
		gap: var(--space-1);
		margin-left: auto;
	}

	.cup {
		width: 1rem;
		height: 1rem;
		border-radius: 3px;
		background-color: var(--felt-dark);
	}
</style>
