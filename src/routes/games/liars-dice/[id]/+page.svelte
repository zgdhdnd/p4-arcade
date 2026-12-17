<script lang="ts">
	import { untrack } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import BidForm from '#lib/components/liars-dice/BidForm.svelte';
	import Countdown from '#lib/components/liars-dice/Countdown.svelte';
	import Die from '#lib/components/liars-dice/Die.svelte';
	import LastRound from '#lib/components/liars-dice/LastRound.svelte';
	import PlayerList from '#lib/components/liars-dice/PlayerList.svelte';
	import Standings from '#lib/components/liars-dice/Standings.svelte';
	import WaitingRoom from '#lib/components/liars-dice/WaitingRoom.svelte';
	import { RoomConnection } from '#lib/liars-dice/connection.svelte.js';
	import { nameOf, statusText } from '#lib/liars-dice/text.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let connection = $state.raw<RoomConnection | null>(null);

	const id = $derived(data.id);
	const live = $derived(data.finished === null);
	const watchUrl = $derived(data.watchUrl);
	const loginLink = $derived(`?redirectTo=${encodeURIComponent(resolve('/games/liars-dice/[id]', { id }))}`);
	const room = $derived(connection?.room ?? null);
	const finished = $derived(room?.status === 'finished');
	const playing = $derived(room !== null && room.status !== 'lobby' && room.status !== 'finished');
	const inPlay = $derived(room?.players.some((player) => player.id === room.you?.id && player.diceCount > 0) ?? false);
	const myTurn = $derived(room?.status === 'bidding' && room.turn === room.you?.id);

	const heading = $derived.by(() => {
		if (data.finished || finished) return 'Game over';
		return room && room.status !== 'lobby' ? `Round ${room.round}` : 'Waiting room';
	});

	$effect(() => {
		if (!live) return;
		const current = new RoomConnection(id, watchUrl);
		connection = current;
		untrack(() => current.open());
		return () => current.stop();
	});

	async function leave() {
		if (room?.status !== 'lobby' && inPlay && !confirm('Leave the game? You will lose all your dice.')) return;
		connection?.leave();
		await goto(resolve('/games/liars-dice'));
	}
</script>

<svelte:head>
	<title>Jake Chen · Liar's Dice · {id}</title>
</svelte:head>

<p class="eyebrow"><a href={resolve('/games/liars-dice')}>Liar's Dice</a> · Room {id}</p>
<h1>{heading}</h1>

{#if data.finished && !room}
	<Standings game={data.finished} />
{:else if connection?.ended}
	<p class="error" role="alert">{connection.ended}</p>
	<p><a class="button" href={resolve('/games/liars-dice')}>Back to Liar's Dice</a></p>
{:else if !connection || !room}
	<p class="status" role="status">Connecting to the room…</p>
	<noscript><p>Liar's Dice is played live, so it needs JavaScript.</p></noscript>
{:else}
	<div class="status" class:your-turn={myTurn} class:over={finished}>
		<p aria-live="polite">{statusText(room)}</p>
		{#if connection.online && connection.deadline !== null}<Countdown deadline={connection.deadline} />{/if}
	</div>

	<div role="status">
		{#if !connection.online && !finished}<p class="error">Connection lost. Reconnecting…</p>{/if}
	</div>
	<div role="alert">
		{#if connection.problem}<p class="error">{connection.problem}</p>{/if}
	</div>

	{#if !room.you && !finished}
		<p class="watching">
			<strong>You're watching.</strong>
			Everyone's dice stay hidden until someone calls liar.
			{#if room.status === 'lobby' && !data.user}
				<a href="{resolve('/login')}{loginLink}">Log in</a> to join this room.
			{/if}
		</p>
	{/if}

	<div class="layout">
		<div class="table-area">
			{#if room.status === 'lobby' && room.you}
				<WaitingRoom {room} onstart={() => connection?.start()} />
			{/if}

			{#if room.status === 'reveal' && room.lastRound}
				<LastRound {room} result={room.lastRound} />
			{/if}

			{#if playing}
				<section class="felt" aria-labelledby="table-heading">
					<h2 id="table-heading">The table</h2>
					{#if room.bid}
						<p class="current">
							<strong>{room.bid.quantity} ×</strong>
							<span class="big-die"><Die face={room.bid.face} /></span>
							<span>bid by {nameOf(room, room.bid.playerId)}</span>
						</p>
					{:else}
						<p class="current">No bid yet.</p>
					{/if}

					{#if room.you && inPlay}
						<h3>Your dice</h3>
						{#if room.you.dice.length > 0}
							<ul class="hand">
								{#each room.you.dice as die, i (i)}
									<li><Die face={die} /></li>
								{/each}
							</ul>
						{:else}
							<p>You'll roll new dice when the next round starts.</p>
						{/if}

						<BidForm
							{room}
							active={myTurn && connection.online}
							onbid={(bid) => connection?.bid(bid)}
							onchallenge={() => connection?.challenge()}
						/>
					{:else if room.you}
						<p>You're out of dice, but you can stay and watch.</p>
					{/if}
				</section>
			{/if}

			{#if room.status !== 'reveal' && room.lastRound}
				<LastRound {room} result={room.lastRound} />
			{/if}
		</div>

		<div>
			<PlayerList {room} />
			<p class="leave">
				{#if finished}
					<a class="button" href={resolve('/games/liars-dice')}>Back to Liar's Dice</a>
				{:else if !room.you}
					<a class="button button--secondary" href={resolve('/games/liars-dice')}>Stop watching</a>
				{:else}
					<button class="button button--secondary" type="button" onclick={leave}>
						{room.status === 'lobby' ? 'Leave room' : 'Leave game'}
					</button>
				{/if}
			</p>
		</div>
	</div>
{/if}

<style>
	.eyebrow a {
		color: inherit;
	}

	.status {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		margin: var(--space-3) 0;
		padding: var(--space-3);
		border: 1px solid var(--color-border);
		border-left: 6px solid var(--color-text-muted);
		border-radius: var(--radius);
		background-color: var(--color-surface);
	}

	.status p {
		flex: 1 1 14rem;
		margin: 0;
		font-size: var(--text-lg);
		font-weight: 700;
	}

	.your-turn {
		border-left-color: var(--color-accent);
		background-color: var(--color-accent-soft);
	}

	.over {
		border-left-color: var(--color-success);
	}

	.error {
		padding: var(--space-2) var(--space-3);
		border: 2px solid var(--color-danger);
		border-radius: var(--radius);
		background-color: var(--color-surface);
		color: var(--color-danger);
	}

	.watching {
		margin: 0 0 var(--space-3);
		padding: var(--space-2) var(--space-3);
		border: 1px dashed var(--color-text-muted);
		border-radius: var(--radius);
		background-color: var(--color-surface);
	}

	.layout,
	.table-area {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		align-content: start;
		gap: var(--space-4);
	}

	.felt {
		margin: 0;
		padding: var(--space-3);
		border: 1px solid var(--felt-line);
		border-radius: var(--radius);
		background-color: var(--felt);
	}

	.current {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2);
		min-height: 3rem;
		margin: 0 0 var(--space-2);
		font-size: var(--text-lg);
	}

	.big-die {
		width: 2.5rem;
	}

	.hand {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 3rem));
		gap: var(--space-2);
		margin: 0 0 var(--space-3);
		padding: 0;
		list-style: none;
	}

	.leave {
		margin-top: var(--space-3);
	}

	@media (min-width: 56rem) {
		.layout {
			grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
		}
	}
</style>
