<script lang="ts">
	import { WILD, type Face } from '@jakechen/arcade-core';

	let { face, highlight = false }: { face: Face; highlight?: boolean } = $props();

	const pips: Record<Face, [number, number][]> = {
		1: [],
		2: [[6, 6], [18, 18]],
		3: [[6, 6], [12, 12], [18, 18]],
		4: [[6, 6], [18, 6], [6, 18], [18, 18]],
		5: [[6, 6], [18, 6], [12, 12], [6, 18], [18, 18]],
		6: [[6, 6], [18, 6], [6, 12], [18, 12], [6, 18], [18, 18]]
	};
	const label = $derived(face === WILD ? '1, wild' : String(face));
</script>

<svg class="die" class:wild={face === WILD} class:highlight viewBox="0 0 24 24" role="img" aria-label={label}>
	<rect x="1" y="1" width="22" height="22" rx="5" />
	{#if face === WILD}
		<path d="M12 5.5l1.9 4.2 4.6.5-3.4 3.1 1 4.5-4.1-2.3-4.1 2.3 1-4.5-3.4-3.1 4.6-.5z" />
	{/if}
	{#each pips[face] as [x, y] (`${x},${y}`)}
		<circle cx={x} cy={y} r="2.2" />
	{/each}
</svg>

<style>
	.die {
		display: block;
		width: 100%;
		max-width: 4rem;
		fill: var(--die-pip);
	}

	rect {
		fill: var(--die);
		stroke: var(--die-edge);
		stroke-width: 1;
	}

	.wild {
		fill: var(--wild);
	}

	.highlight rect {
		fill: var(--wild-bg);
		stroke: var(--wild);
		stroke-width: 2;
	}
</style>
