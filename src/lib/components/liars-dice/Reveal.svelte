<script lang="ts">
<<<<<<< HEAD
	import { WILD, type RoundResult } from '@jakechen/arcade-core';
	import { resultText } from '#lib/liars-dice/text.js';
	import type { TablePlayer } from '#lib/liars-dice/types.js';
	import Die from './Die.svelte';

	let { players, result }: { players: TablePlayer[]; result: RoundResult } = $props();
=======
	import { WILD, type Player, type RoundResult } from '@jakechen/arcade-core';
	import { resultText } from '#lib/liars-dice/text.js';
	import Die from './Die.svelte';

	let { players, result }: { players: Player[]; result: RoundResult } = $props();
>>>>>>> 23a7e8c4e8cc32d7140cd29970086a6b54288d28
</script>

<p class="result">{resultText(players, result)}</p>
<ul class="hands">
	{#each result.hands as hand, i (i)}
		{#if hand.length > 0}
			<li>
				<span class="name">{players[i].name}</span>
				<span class="dice">
					{#each hand as die, j (j)}
						<span class="die"><Die face={die} highlight={die === result.bid.face || die === WILD} /></span>
					{/each}
				</span>
			</li>
		{/if}
	{/each}
</ul>
<p class="dice-note">Dice with a thick border counted towards the bid.</p>

<style>
	.result {
		margin-top: 0;
		font-size: var(--text-lg);
		font-weight: 700;
	}

	.hands {
		padding: 0;
		list-style: none;
		display: grid;
		gap: var(--space-2);
	}

	li {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-1) var(--space-3);
	}

	.name {
		font-weight: 700;
		overflow-wrap: anywhere;
	}

	.dice {
		display: flex;
		gap: var(--space-1);
	}

	.die {
		width: 2.75rem;
	}

	.dice-note {
		margin: var(--space-2) 0 var(--space-3);
	}
</style>
