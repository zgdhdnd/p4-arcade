<script lang="ts">
	let { deadline }: { deadline: number } = $props();

	let now = $state(Date.now());
	const seconds = $derived(Math.max(0, Math.floor((deadline - now) / 1000)));

	$effect(() => {
		const timer = setInterval(() => (now = Date.now()), 250);
		return () => clearInterval(timer);
	});
</script>

<span class="countdown" class:low={seconds <= 10} role="timer">{seconds}s left</span>

<style>
	.countdown {
		padding: 0 var(--space-2);
		border: 1px solid var(--color-border);
		border-radius: 999px;
		background-color: var(--color-surface);
		font-size: var(--text-sm);
		font-weight: 700;
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}

	.low {
		border-color: var(--color-danger);
		color: var(--color-danger);
	}
</style>
