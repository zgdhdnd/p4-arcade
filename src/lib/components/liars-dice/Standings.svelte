<script lang="ts">
	import type { FinishedGame } from '@jakechen/arcade-core';

	let { game }: { game: FinishedGame } = $props();

	const date = $derived(new Date(game.finishedAt).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' }));
</script>

<p class="lead">{game.players[0].username} won after {game.rounds} {game.rounds === 1 ? 'round' : 'rounds'}, on {date}.</p>
<h2>Final standings</h2>
<ol>
	{#each game.players as player (player.id)}
		<li>{player.username}</li>
	{/each}
</ol>
