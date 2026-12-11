<script lang="ts">
	import { LIARS_DICE } from '@jakechen/arcade-core';

	let { names = $bindable(), onstart }: { names: string[]; onstart: () => void } = $props();

	function submit(event: SubmitEvent) {
		event.preventDefault();
		onstart();
	}
</script>

<form class="dice-felt" onsubmit={submit}>
	{#each names, i}
		<div class="row">
			<label for="name-{i}">Player {i + 1}</label>
			<input id="name-{i}" maxlength="20" autocomplete="off" bind:value={names[i]} />
			{#if names.length > LIARS_DICE.minPlayers}
				<button class="button button--secondary" type="button" onclick={() => names.splice(i, 1)}>
					Remove<span class="visually-hidden">&nbsp;player {i + 1}</span>
				</button>
			{/if}
		</div>
	{/each}

	<div class="buttons">
		<button class="button" type="submit">Start game</button>
		{#if names.length < LIARS_DICE.maxPlayers}
			<button class="button button--secondary" type="button" onclick={() => names.push('')}>Add a player</button>
		{/if}
	</div>
</form>

<h2>How to play</h2>
<ol>
	<li>Everyone rolls {LIARS_DICE.dicePerPlayer} dice and looks only at their own.</li>
	<li>On your turn, bid how many dice on the whole table show a face, such as "4 dice showing 3". Ones are wild, so they count too.</li>
	<li>Each bid has to raise the last one: more dice, or the same number of a higher face.</li>
	<li>Don't believe the last bid? Call liar. If there are enough dice, you lose one. If not, the bidder does.</li>
	<li>The last player holding dice wins.</li>
</ol>

<style>
	form {
		display: grid;
		gap: var(--space-3);
		max-width: 40rem;
		margin-bottom: var(--space-4);
	}

	.row,
	.buttons {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2);
	}

	label {
		width: 6rem;
		font-weight: 700;
	}

	input {
		flex: 1 1 10rem;
		min-width: 0;
		min-height: var(--tap);
		padding: 0 var(--space-3);
		border: 2px solid var(--color-text-muted);
		border-radius: calc(var(--radius) / 2);
		font: inherit;
	}

	ol {
		max-width: 65ch;
		padding-left: var(--space-4);
	}
</style>
