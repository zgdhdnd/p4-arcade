<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const rankOf = (wins: number) => 1 + data.scores.filter((score) => score.wins > wins).length;
</script>

<svelte:head>
	<title>Jake Chen · High Scores</title>
</svelte:head>

<p class="eyebrow">Hall of fame</p>
<h1>High Scores</h1>
<p class="lead">The players who have won the most games of Battleship and Liar's Dice.</p>

{#if data.scores.length === 0}
	<p class="empty">Nobody has won a game yet. You could be the first!</p>
{:else}
	<table>
		<thead>
			<tr>
				<th scope="col">Rank</th>
				<th scope="col">Player</th>
				<th scope="col" class="wins">Games won</th>
			</tr>
		</thead>
		<tbody>
			{#each data.scores as score (score.id)}
				<tr class:you={score.id === data.user?.id}>
					<td>{rankOf(score.wins)}</td>
					<th scope="row">{score.username}{score.id === data.user?.id ? ' (you)' : ''}</th>
					<td class="wins">{score.wins}</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}

<style>
	table {
		width: 100%;
		max-width: 40rem;
		border: 1px solid var(--color-border);
		border-collapse: collapse;
		background-color: var(--color-surface);
	}

	th,
	td {
		padding: var(--space-2) var(--space-3);
		border-bottom: 1px solid var(--color-border);
		text-align: left;
		overflow-wrap: anywhere;
	}

	thead th {
		background-color: var(--color-accent-soft);
		overflow-wrap: normal;
	}

	.wins {
		text-align: right;
	}

	.you {
		background-color: var(--color-accent-soft);
	}

	.empty {
		padding: var(--space-3);
		border: 1px dashed var(--color-border);
		border-radius: var(--radius);
		color: var(--color-text-muted);
	}
</style>
