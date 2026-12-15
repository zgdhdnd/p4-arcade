<script lang="ts" module>
	export type Mark = 'miss' | 'hit' | 'sunk';
</script>

<script lang="ts">
	import { cubicOut, elasticOut } from 'svelte/easing';

	let { mark }: { mark: Mark } = $props();

	function splash(_node: Element) {
		return {
			duration: 450,
			easing: cubicOut,
			css: (t: number) => `transform: scale(${0.2 + 0.8 * t}); opacity: ${t};`
		};
	}

	function burst(_node: Element) {
		return {
			duration: 500,
			easing: elasticOut,
			css: (t: number) => `transform: scale(${2 - t}) rotate(${(1 - t) * 90}deg); opacity: ${Math.min(1, t * 2)};`
		};
	}

	function shake(_node: Element) {
		return {
			duration: 600,
			css: (t: number) => `transform: translateX(${Math.sin(t * Math.PI * 6) * (1 - t) * 20}%);`
		};
	}
</script>

{#if mark === 'miss'}
	<svg class="mark" viewBox="0 0 20 20" aria-hidden="true" in:splash>
		<circle cx="10" cy="10" r="5.5" fill="none" stroke="currentColor" stroke-width="2.5" />
		<circle cx="10" cy="10" r="1.5" fill="currentColor" />
	</svg>
{:else if mark === 'hit'}
	<svg class="mark" viewBox="0 0 20 20" aria-hidden="true" in:burst>
		<path d="M5 5 L15 15 M15 5 L5 15" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
	</svg>
{:else}
	<svg class="mark" viewBox="0 0 20 20" aria-hidden="true" in:shake>
		<rect x="2.5" y="2.5" width="15" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="2" />
		<path d="M6.5 6.5 L13.5 13.5 M13.5 6.5 L6.5 13.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
	</svg>
{/if}

<style>
	.mark {
		display: block;
		width: 80%;
		height: 80%;
	}
</style>
