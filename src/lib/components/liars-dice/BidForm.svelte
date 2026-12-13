<script lang="ts">
	import { untrack } from 'svelte';
	import { FACES, isLegalBid, lowestRaise, type Bid } from '@jakechen/arcade-core';
	import { bidText } from '#lib/liars-dice/text.js';
	import Die from './Die.svelte';

	interface Props {
		lastBid: Bid | null;
		diceInPlay: number;
		onbid: (bid: Bid) => void;
		onchallenge: () => void;
	}

	let { lastBid, diceInPlay, onbid, onchallenge }: Props = $props();

	const raise = untrack(() => lowestRaise(lastBid, diceInPlay));
	let quantity = $state(raise?.quantity ?? 1);
	let face = $state(raise?.face ?? 2);

	const legal = $derived(isLegalBid({ quantity, face }, lastBid, diceInPlay));

	function submit(event: SubmitEvent) {
		event.preventDefault();
		if (legal) onbid({ quantity, face });
	}
</script>

<form novalidate onsubmit={submit}>
	{#if raise}
		<div>
			<label for="quantity">How many dice?</label>
			<div class="stepper">
				<button type="button" aria-label="One fewer" onclick={() => (quantity = Math.max(1, quantity - 1))}>−</button>
				<input id="quantity" type="number" min="1" max={diceInPlay} bind:value={quantity} />
				<button type="button" aria-label="One more" onclick={() => (quantity = Math.min(diceInPlay, quantity + 1))}>+</button>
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
	{/if}

	<div class="buttons">
		{#if raise}
			<button class="button" type="submit" disabled={!legal}>
				Bid {Number.isInteger(quantity) ? bidText({ quantity, face }) : ''}
			</button>
		{/if}
		<button class="button liar" type="button" disabled={!lastBid} onclick={onchallenge}>Call liar!</button>
	</div>

	<p class="dice-note" aria-live="polite">
		{#if !raise}
			The bid can't go any higher, so you have to call liar.
		{:else if !legal}
			Bid more than {lastBid ? bidText(lastBid) : 'zero dice'}, and at most {diceInPlay} dice.
		{:else}
			Ones are wild: they count as every face.
		{/if}
	</p>
</form>

<style>
	form {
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

	.stepper button,
	input[type='number'] {
		width: var(--tap);
		min-height: var(--tap);
		border: 2px solid var(--color-text-muted);
		border-radius: calc(var(--radius) / 2);
		background-color: var(--color-surface);
		color: var(--color-text);
		font: inherit;
		font-weight: 700;
	}

	.stepper button {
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
		grid-template-columns: repeat(6, minmax(0, 4.5rem));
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

	.liar:enabled {
		border-color: var(--color-danger);
		background-color: var(--color-danger);
	}
</style>
