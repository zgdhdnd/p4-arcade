<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';

	interface Props extends HTMLInputAttributes {
		label: string;
		name: string;
		hint?: string;
		error?: string;
	}

	let { label, name, hint, error, ...input }: Props = $props();
	const describedBy = $derived([hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(' ') || undefined);
</script>

<div class="field">
	<label for={name}>{label}</label>
	<input id={name} {name} aria-invalid={error ? 'true' : undefined} aria-describedby={describedBy} {...input} />
	{#if hint}<p class="hint" id="{name}-hint">{hint}</p>{/if}
	{#if error}<p class="error" id="{name}-error">{error}</p>{/if}
</div>

<style>
	.field {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		margin-bottom: var(--space-3);
	}

	label {
		font-weight: 700;
	}

	input {
		min-height: var(--tap);
		padding: 0 var(--space-3);
		border: 2px solid var(--color-border);
		border-radius: var(--radius);
		background-color: var(--color-surface);
		color: var(--color-text);
		font: inherit;
	}

	input:focus-visible {
		border-color: var(--color-accent);
	}

	input[aria-invalid='true'] {
		border-color: var(--color-danger);
	}

	.hint,
	.error {
		margin: 0;
		font-size: var(--text-sm);
	}

	.hint {
		color: var(--color-text-muted);
	}

	.error {
		color: var(--color-danger);
	}
</style>
