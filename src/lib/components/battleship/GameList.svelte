<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import type { GameSummary } from '#lib/battleship/types.js';

	interface Props {
		id: string;
		title: string;
		games: GameSummary[];
		/** Shown when the list is empty. */
		empty: string;
		/** The logged-in user's id, if any. */
		userId: string | null;
		/** Offer a Join button instead of a link to watch. */
		joinable?: boolean;
	}

	let { id, title, games, empty, userId, joinable = false }: Props = $props();
	let joining = $state<string | null>(null);

	function describe(game: GameSummary): string {
		const [first, second] = game.players;
		if (game.status === 'waiting') return `${first.username} is waiting for an opponent`;
		const names = `${first.username} vs ${second?.username}`;
		if (game.status === 'finished') {
			const winner = game.players.find((player) => player.id === game.winner);
			return `${names}: ${winner?.username} won`;
		}
		if (game.status === 'placing') return `${names}: placing ships`;
		return game.turn === userId ? `${names}: your turn` : `${names}: in progress`;
	}
</script>

<section aria-labelledby={id}>
	<h2 {id}>{title}</h2>
	{#if games.length === 0}
		<p class="empty">{empty}</p>
	{:else}
		<ul class="games">
			{#each games as game (game.id)}
				<li class="game" class:your-turn={game.status === 'playing' && game.turn === userId}>
					<span>{describe(game)}</span>
					{#if joinable && userId}
						<form
							method="POST"
							action="?/join"
							use:enhance={() => {
								joining = game.id;
								return async ({ update }) => {
									await update();
									joining = null;
								};
							}}
						>
							<input type="hidden" name="gameId" value={game.id} />
							<button class="button" type="submit" disabled={joining !== null}>
								{joining === game.id ? 'Joining…' : 'Join'}
							</button>
						</form>
					{:else if !joinable}
						<a class="button button--secondary" href={resolve('/games/battleship/[id]', { id: game.id })}>
							{game.status === 'finished' ? 'View' : 'Open'}
						</a>
					{/if}
				</li>
			{/each}
		</ul>
	{/if}
</section>

<style>
	section {
		margin-top: var(--space-4);
	}

	.empty {
		padding: var(--space-3);
		border: 1px dashed var(--color-border);
		border-radius: var(--radius);
		color: var(--color-text-muted);
	}

	.games {
		display: grid;
		gap: var(--space-2);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.game {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		padding: var(--space-2) var(--space-3);
		border: 1px solid var(--color-border);
		border-left-width: 4px;
		border-radius: var(--radius);
		background-color: var(--color-surface);
	}

	.your-turn {
		border-left-color: var(--color-accent);
		font-weight: 700;
	}
</style>
