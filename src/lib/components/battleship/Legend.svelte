<script lang="ts">
	import ShotMark, { type Mark } from './ShotMark.svelte';

	const items: { mark: Mark | null; label: string; ship?: boolean; hit?: boolean }[] = [
		{ mark: null, label: 'Open water' },
		{ mark: null, label: 'Your ship', ship: true },
		{ mark: 'miss', label: 'Miss' },
		{ mark: 'hit', label: 'Hit', hit: true },
		{ mark: 'sunk', label: 'Sunk', ship: true }
	];
</script>

<ul class="legend" aria-label="Key">
	{#each items as item (item.label)}
		<li>
			<span class="swatch" class:ship={item.ship} class:hit={item.hit}>
				{#if item.mark}<ShotMark mark={item.mark} />{/if}
			</span>
			{item.label}
		</li>
	{/each}
</ul>

<style>
	.legend {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2) var(--space-4);
		margin: 0;
		padding: 0;
		list-style: none;
		font-size: var(--text-sm);
	}

	li {
		display: flex;
		align-items: center;
		gap: var(--space-2);
	}

	.swatch {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 1.5rem;
		height: 1.5rem;
		border-radius: 3px;
		background-color: var(--sea);
		color: var(--color-text);
	}

	.swatch.ship {
		background-color: var(--ship);
		color: #ffffff;
	}

	.swatch.hit {
		background-color: var(--hit-bg);
		color: var(--hit);
	}
</style>
