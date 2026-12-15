<script lang="ts">
	import { WILD, type RoomState, type RoundResult } from '@jakechen/arcade-core';
	import { nameOf, resultText } from '#lib/liars-dice/text.js';
	import Die from './Die.svelte';

	let { room, result }: { room: RoomState; result: RoundResult } = $props();
</script>

<section aria-labelledby="last-round-heading">
	<h2 id="last-round-heading">{room.status === 'bidding' ? 'Last round' : 'The reveal'}</h2>
	{#if room.status !== 'reveal'}<p>{resultText(room, result)}</p>{/if}
	{#if result.reason === 'challenge'}
		<ul class="hands">
			{#each result.hands as hand (hand.playerId)}
				<li>
					<span class="name">{nameOf(room, hand.playerId)}</span>
					<span class="dice">
						{#each hand.dice as die, i (i)}
							<span class="die"><Die face={die} highlight={die === result.bid.face || die === WILD} /></span>
						{/each}
					</span>
				</li>
			{/each}
		</ul>
		<p class="note">Dice with a thick border counted towards the bid.</p>
	{/if}
</section>

<style>
	.hands {
		display: grid;
		gap: var(--space-2);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.hands li {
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
		width: 2rem;
	}

	.note {
		color: var(--color-text-muted);
		font-size: var(--text-sm);
	}
</style>
