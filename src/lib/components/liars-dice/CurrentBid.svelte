<script lang="ts">
	import type { PlacedBid } from '@jakechen/arcade-core';
	import type { TablePlayer } from '#lib/liars-dice/types.js';
	import Die from './Die.svelte';

	let { players, bid }: { players: TablePlayer[]; bid: PlacedBid | null } = $props();
</script>

<p class="bid">
	{#if bid}
		<span>{players[bid.player].name} bid</span>
		<strong>{bid.quantity} ×</strong>
		<span class="die"><Die face={bid.face} /></span>
	{:else}
		No bid yet this round.
	{/if}
</p>

<style>
	.bid {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2);
		margin: 0 0 var(--space-3);
		font-size: var(--text-lg);
	}

	.die {
		width: 3rem;
	}
</style>
