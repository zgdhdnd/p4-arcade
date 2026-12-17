<script lang="ts">
	import type { RoomState } from '@jakechen/arcade-core';

	let { room }: { room: RoomState } = $props();

	const playing = $derived(room.status !== 'lobby');
</script>

<section aria-labelledby="players-heading">
	<h2 id="players-heading">Players</h2>
	<ul class="players">
		{#each room.players as player (player.id)}
			<li class="player" class:turn={playing && room.turn === player.id} class:away={!player.connected}>
				<span class="name">
					{player.username}
					{#if player.id === room.you?.id}<span class="note">(you)</span>{/if}
				</span>
				{#if playing}
					<span class="dice">
						{#each { length: player.diceCount }, i (i)}<span class="cup" aria-hidden="true"></span>{/each}
						<span class="note">
							{player.diceCount === 0 ? 'Out' : `${player.diceCount} ${player.diceCount === 1 ? 'die' : 'dice'}`}
						</span>
					</span>
				{/if}
				<span class="note presence">
					<span class="dot" class:on={player.connected} aria-hidden="true"></span>
					{player.connected ? 'Connected' : 'Disconnected'}
				</span>
				{#if playing && room.turn === player.id}
					<span class="badge">{room.status === 'reveal' ? 'Next' : 'Turn'}</span>
				{/if}
			</li>
		{/each}
	</ul>
</section>

<style>
	.players {
		display: grid;
		gap: var(--space-2);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.player {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: center;
		gap: 0 var(--space-2);
		padding: var(--space-2) var(--space-3);
		border: 1px solid var(--color-border);
		border-left-width: 4px;
		border-radius: var(--radius);
		background-color: var(--color-surface);
	}

	.away {
		border-style: dashed;
	}

	.turn {
		border-left-color: var(--felt-dark);
		background-color: var(--felt);
	}

	.name {
		font-weight: 700;
		overflow-wrap: anywhere;
	}

	.note {
		color: var(--color-text-muted);
		font-size: var(--text-sm);
		font-weight: 400;
	}

	.dice {
		display: flex;
		align-items: center;
		justify-self: end;
		gap: 3px;
	}

	.cup {
		width: 0.75rem;
		height: 0.75rem;
		border-radius: 3px;
		background-color: var(--felt-dark);
	}

	.dice .note {
		margin-left: var(--space-1);
	}

	.presence {
		display: flex;
		grid-column: 1;
		align-items: center;
		gap: var(--space-1);
	}

	.dot {
		width: 0.625rem;
		height: 0.625rem;
		border: 2px solid var(--color-text-muted);
		border-radius: 50%;
	}

	.dot.on {
		border-color: var(--color-success);
		background-color: var(--color-success);
	}

	.badge {
		justify-self: end;
		padding: 0 var(--space-2);
		border-radius: 999px;
		background-color: var(--felt-dark);
		color: #ffffff;
		font-size: var(--text-sm);
		font-weight: 700;
	}
</style>
