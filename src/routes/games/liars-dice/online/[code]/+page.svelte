<script lang="ts">
	import { onMount } from 'svelte';
	import { invalidateAll } from '$app/navigation';
	import { resolve } from '$app/paths';
	import BidForm from '#lib/components/liars-dice/BidForm.svelte';
	import CurrentBid from '#lib/components/liars-dice/CurrentBid.svelte';
	import Die from '#lib/components/liars-dice/Die.svelte';
	import PlayerList from '#lib/components/liars-dice/PlayerList.svelte';
	import Reveal from '#lib/components/liars-dice/Reveal.svelte';
	import type { RoomAction } from '#lib/liars-dice/types.js';
	import { LIARS_DICE } from '@jakechen/arcade-core';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let error = $state('');
	let sending = $state(false);

	const room = $derived(data.room);
	const roomUrl = $derived(resolve('/games/liars-dice/online/[code]', { code: room.code }));
	const myTurn = $derived(room.phase !== 'setup' && room.turn === room.you);
	const myDice = $derived(room.players[room.you].dice.filter((die) => die !== null));
	const diceInPlay = $derived(room.players.reduce((total, player) => total + player.dice.length, 0));

	const title = $derived.by(() => {
		if (room.phase === 'setup') return `Room ${room.code}`;
		const name = room.players[room.turn].name;
		if (room.phase === 'finished') return myTurn ? 'You win!' : `${name} wins!`;
		if (room.phase === 'reveal') return 'The reveal';
		return myTurn ? 'Your turn' : `${name}'s turn`;
	});

	async function send(action: RoomAction) {
		if (sending) return;
		sending = true;
		try {
			const response = await fetch(`${roomUrl}/actions`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(action)
			});
			const answer = await response.json();
			error = answer.error ?? '';
			await invalidateAll();
		} catch {
			error = 'Could not reach the server. Please try again.';
		} finally {
			sending = false;
		}
	}

	async function checkForChanges() {
		if (sending || document.hidden || room.phase === 'finished') return;
		const response = await fetch(`${roomUrl}/version`).catch(() => null);
		if (response?.ok && (await response.json()).version !== room.version) {
			error = '';
			await invalidateAll();
		}
	}

	onMount(() => {
		const timer = setInterval(checkForChanges, 2000);
		return () => clearInterval(timer);
	});
</script>

<svelte:head>
	<title>Jake Chen · Liar's Dice · {room.code}</title>
</svelte:head>

<p class="eyebrow">
	<a href={resolve('/games/liars-dice/online')}>Liar's Dice online</a> · {room.phase === 'setup'
		? 'Waiting room'
		: `Room ${room.code} · Round ${room.round}`}
</p>
<h1 aria-live="polite">{title}</h1>

<div role="alert">
	{#if error}<p class="error">{error}</p>{/if}
</div>

{#if room.phase === 'setup'}
	<div class="dice-felt">
		<p>Send your friends this code: <strong class="code">{room.code}</strong></p>
		<h2>In the room</h2>
		<ul class="names">
			{#each room.players as player, i (player.name)}
				<li>{player.name}{i === room.you ? ' (you)' : ''}{i === 0 ? ' · host' : ''}</li>
			{/each}
		</ul>
		{#if room.players.length < LIARS_DICE.minPlayers}
			<p>You need at least {LIARS_DICE.minPlayers} players to start.</p>
		{:else if room.you === 0}
			<button class="button" type="button" disabled={sending} onclick={() => send({ type: 'start' })}>Start game</button>
		{:else}
			<p>Waiting for {room.players[0].name} to start the game.</p>
		{/if}
	</div>
{:else}
	<div class="layout">
		<div class="dice-felt table">
			{#if room.phase === 'bidding'}
				<CurrentBid players={room.players} bid={room.bid} />
				{#if myDice.length > 0}
					<h2>Your dice</h2>
					<ul class="hand">
						{#each myDice as die, i (i)}
							<li><Die face={die} /></li>
						{/each}
					</ul>
				{:else}
					<p>You're out of dice, but you can keep watching.</p>
				{/if}
				{#if myTurn}
					<BidForm
						lastBid={room.bid}
						{diceInPlay}
						onbid={(bid) => send({ type: 'bid', bid })}
						onchallenge={() => send({ type: 'challenge' })}
					/>
				{:else}
					<p>Waiting for {room.players[room.turn].name} to bid or call liar.</p>
				{/if}
			{:else}
				<Reveal players={room.players} result={room.result} />
				{#if room.phase === 'finished'}
					<a class="button" href={resolve('/games/liars-dice/online')}>Back to the lobby</a>
				{:else if myTurn}
					<button class="button" type="button" disabled={sending} onclick={() => send({ type: 'nextRound' })}>Next round</button>
				{:else}
					<p>Waiting for {room.players[room.turn].name} to start the next round.</p>
				{/if}
			{/if}
		</div>

		<div>
			<PlayerList players={room.players} turn={room.turn} phase={room.phase} />
		</div>
	</div>
{/if}

<style>
	.error {
		padding: var(--space-2) var(--space-3);
		border: 2px solid var(--color-danger);
		border-radius: var(--radius);
		background-color: var(--color-surface);
		color: var(--color-danger);
	}

	.code {
		font-size: var(--text-lg);
		letter-spacing: 0.15em;
	}

	.names {
		margin-bottom: var(--space-3);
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
