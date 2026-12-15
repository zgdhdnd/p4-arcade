<script lang="ts">
	import { untrack } from 'svelte';
	import { FACES, isLegalBid, lowestRaise, type Bid, type Face, type RoomState } from '@jakechen/arcade-core';
	import { bidText } from '#lib/liars-dice/text.js';
	import Die from './Die.svelte';

	interface Props {
		room: RoomState;
		active: boolean;
		onbid: (bid: Bid) => void;
		onchallenge: () => void;
	}

	let { room, active, onbid, onchallenge }: Props = $props();

	let quantity = $state(1);
	let face = $state<Face>(2);

	const diceInPlay = $derived(room.players.reduce((total, player) => total + player.diceCount, 0));
	const raise = $derived(lowestRaise(room.bid, diceInPlay));
	const legal = $derived(isLegalBid({ quantity, face }, room.bid, diceInPlay));
	const canBid = $derived(active && legal);
	const canChallenge = $derived(active && room.bid !== null);

	$effect(() => {
		if (raise && !untrack(() => legal)) ({ quantity, face } = raise);
	});

	function submit(event: SubmitEvent) {
		event.preventDefault();
		if (canBid) onbid({ quantity, face });
	}
</script>

<form class="bid-form" novalidate onsubmit={submit}>
	<div>
		<label for="quantity">How many dice?</label>
		<div class="stepper">
			<button class="step" type="button" aria-label="One fewer" onclick={() => (quantity = Math.max(1, quantity - 1))}>−</button>
			<input id="quantity" type="number" min="1" max={diceInPlay} bind:value={quantity} />
			<button class="step" type="button" aria-label="One more" onclick={() => (quantity = Math.min(diceInPlay, quantity + 1))}>+</button>
		</div>
	</div>

	<fieldset>
		<legend>Showing which face?</legend>
		<div class="faces">
			{#each FACES as option (option)}
				<label class="face" class:chosen={face === option}>
					<input class="visually-hidden" type="radio" name="face" value={option} bind:group={face} />
					<Die face={option} />
				</label>
			{/each}
		</div>
	</fieldset>

	<div class="buttons">
		<button class="button" type="submit" aria-disabled={!canBid}>
			Bid {Number.isInteger(quantity) ? bidText({ quantity, face }) : ''}
		</button>
		<button class="button liar" type="button" aria-disabled={!canChallenge} onclick={() => canChallenge && onchallenge()}>
			Call liar!
		</button>
	</div>
	<p class="hint">
		{#if !raise}
			The bid can't go any higher, so the only move left is to call liar.
		{:else if !legal}
			Bid more than {room.bid ? bidText(room.bid) : 'zero dice'}, and at most {diceInPlay} dice.
		{:else if !active}
			You can get your bid ready while you wait.
		{:else}
			Ones are wild: they count as every face.
		{/if}
	</p>
</form>

<style>
	.bid-form {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-3);
	}

	label,
	legend {
		padding: 0;
		font-weight: 700;
	}

	.stepper {
		display: flex;
		gap: var(--space-1);
	}

	.step,
	input[type='number'] {
		min-height: var(--tap);
		border: 2px solid var(--color-text-muted);
		border-radius: calc(var(--radius) / 2);
		background-color: var(--color-surface);
		color: var(--color-text);
		font: inherit;
		font-weight: 700;
	}

	.step {
		width: var(--tap);
		cursor: pointer;
	}

	input[type='number'] {
		width: 5rem;
		text-align: center;
	}

	fieldset {
		min-width: 0;
		margin: 0;
		padding: 0;
		border: 0;
	}

	.faces {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 3.75rem));
		gap: 2px;
	}

	.face {
		position: relative;
		padding: 3px;
		border: 3px solid transparent;
		border-radius: var(--radius);
		cursor: pointer;
	}

	.chosen {
		border-color: var(--felt-dark);
		background-color: var(--color-surface);
	}

	.face:has(:focus-visible) {
		outline: 3px solid var(--color-accent);
		outline-offset: 2px;
	}

	.buttons {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.liar {
		border-color: var(--color-danger);
		background-color: var(--color-danger);
	}

	[aria-disabled='true'] {
		border-color: var(--color-text-muted);
		background-color: var(--color-text-muted);
		cursor: not-allowed;
	}

	[aria-disabled='true']:hover {
		transform: none;
	}

	.hint {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--text-sm);
	}
</style>
