<script lang="ts">
	import { onMount } from 'svelte';
	import { LIARS_DICE } from '@jakechen/arcade-core';
	import BidForm from './components/BidForm.svelte';
	import CurrentBid from './components/CurrentBid.svelte';
	import Die from './components/Die.svelte';
	import PlayerList from './components/PlayerList.svelte';
	import Reveal from './components/Reveal.svelte';
	import { Connection } from './connection.svelte.ts';

	const connection = new Connection();
	let name = $state('');
	let code = $state('');

	const room = $derived(connection.room);
	const isHost = $derived(room !== null && room.players[room.you].name === room.host);
	const myTurn = $derived(room !== null && room.phase !== 'setup' && room.turn === room.you);
	const myDice = $derived(room ? room.players[room.you].dice.filter((die) => die !== null) : []);
	const diceInPlay = $derived(room ? room.players.reduce((total, player) => total + player.dice.length, 0) : 0);
	const away = $derived(
		room ? room.players.filter((player) => !player.connected && (room.phase === 'setup' || player.dice.length > 0)) : []
	);

	const title = $derived.by(() => {
		if (connection.status === 'loggedOut') return 'Play online';
		if (!room) return `Hello${connection.name ? `, ${connection.name}` : ''}`;
		if (room.phase === 'setup') return `Room ${room.code}`;
		const player = room.players[room.turn].name;
		if (room.phase === 'finished') return myTurn ? 'You win!' : `${player} wins!`;
		if (room.phase === 'reveal') return 'The reveal';
		return myTurn ? 'Your turn' : `${player}'s turn`;
	});

	onMount(() => {
		connection.start();
		return () => connection.stop();
	});

	function login(event: SubmitEvent) {
		event.preventDefault();
		connection.login(name);
	}

	function join(event: SubmitEvent) {
		event.preventDefault();
		connection.send({ type: 'joinRoom', payload: { code } });
	}

	function leave() {
		const playing = room !== null && room.phase === 'bidding' && myDice.length > 0;
		if (!playing || confirm('Leave this game? It will stop for everyone.')) connection.send({ type: 'leaveRoom', payload: {} });
	}
</script>

<main>
	<p class="eyebrow">Liar's Dice online{room && room.phase !== 'setup' ? ` · Room ${room.code} · Round ${room.round}` : ''}</p>
	<h1 aria-live="polite">{title}</h1>

	<div role="alert">
		{#if connection.error}<p class="message error">{connection.error}</p>{/if}
	</div>
	<div role="status">
		{#if connection.status === 'connecting'}<p class="message">Connecting…</p>{/if}
		{#if room?.notice}<p class="message">{room.notice}</p>{/if}
		{#each away as player (player.name)}
			<p class="message">{player.name} lost connection. Waiting 30 seconds for them to come back.</p>
		{/each}
	</div>

	{#if connection.status === 'loggedOut'}
		<form class="felt row" onsubmit={login}>
			<label for="name">Your name</label>
			<input id="name" maxlength="20" autocomplete="off" required bind:value={name} />
			<button class="button" type="submit">Connect</button>
		</form>
		<p><a href="./">Play on one computer instead</a></p>
	{:else if !room}
		{#if connection.status === 'online'}
			<div class="felt row">
				<button class="button" type="button" onclick={() => connection.send({ type: 'createRoom', payload: {} })}>
					Make a room
				</button>
				<form class="row" onsubmit={join}>
					<label for="code">Room code</label>
					<input id="code" class="code" maxlength="4" autocomplete="off" required bind:value={code} />
					<button class="button button--secondary" type="submit">Join</button>
				</form>
			</div>
		{/if}
	{:else}
		{#if room.phase === 'setup'}
			<div class="felt">
				<p>Tell your friends this code: <strong class="code">{room.code}</strong></p>
				<ul class="names">
					{#each room.players as player, i (player.name)}
						<li>{player.name}{i === room.you ? ' (you)' : ''}{player.name === room.host ? ' · host' : ''}</li>
					{/each}
				</ul>
				{#if room.players.length < LIARS_DICE.minPlayers}
					<p>You need at least {LIARS_DICE.minPlayers} players to start.</p>
				{:else if isHost}
					<button class="button" type="button" onclick={() => connection.send({ type: 'start', payload: {} })}>Start game</button>
				{:else}
					<p>Waiting for {room.host} to start the game.</p>
				{/if}
			</div>
		{:else}
			<div class="layout">
				<div class="felt table">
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
								onbid={(bid) => connection.send({ type: 'bid', payload: bid })}
								onchallenge={() => connection.send({ type: 'challenge', payload: {} })}
							/>
						{:else}
							<p>Waiting for {room.players[room.turn].name} to bid or call liar.</p>
						{/if}
					{:else}
						<Reveal players={room.players} result={room.result} />
						{#if room.phase === 'finished'}
							{#if isHost}
								<button class="button" type="button" onclick={() => connection.send({ type: 'newGame', payload: {} })}>
									Play again
								</button>
							{:else}
								<p>Waiting for {room.host} to start another game.</p>
							{/if}
						{:else if myTurn}
							<button class="button" type="button" onclick={() => connection.send({ type: 'nextRound', payload: {} })}>
								Next round
							</button>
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
		<p><button class="button button--secondary" type="button" onclick={leave}>Leave room</button></p>
	{/if}
</main>

<style>
	main {
		max-width: 72rem;
		margin: 0 auto;
		padding: var(--space-4) var(--space-3);
	}

	.message {
		padding: var(--space-2) var(--space-3);
		border: 2px solid var(--color-border);
		border-radius: var(--radius);
		background-color: var(--color-surface);
	}

	.error {
		border-color: var(--color-danger);
		color: var(--color-danger);
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3);
	}

	label {
		font-weight: 700;
	}

	input {
		width: 14rem;
		max-width: 100%;
		min-height: var(--tap);
		padding: 0 var(--space-3);
		border: 2px solid var(--color-text-muted);
		border-radius: var(--radius);
		font: inherit;
	}

	.code {
		letter-spacing: 0.15em;
		text-transform: uppercase;
	}

	input.code {
		width: 8rem;
	}

	strong.code {
		font-size: var(--text-lg);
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
