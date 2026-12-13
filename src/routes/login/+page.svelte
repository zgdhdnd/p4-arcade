<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import AuthPanel from '#lib/components/auth/AuthPanel.svelte';
	import FormField from '#lib/components/auth/FormField.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Jake Chen · Log in</title>
</svelte:head>

<AuthPanel title="Log in" message={form?.message}>
	<form
		method="POST"
		use:enhance={() => {
			submitting = true;
			return async ({ update }) => {
				await update();
				submitting = false;
			};
		}}
	>
		<FormField label="Email" name="email" type="email" autocomplete="email" required value={form?.email ?? ''} />
		<FormField label="Password" name="password" type="password" autocomplete="current-password" required />
		<button class="button" type="submit" disabled={submitting}>
			{submitting ? 'Logging in…' : 'Log in'}
		</button>
	</form>

	{#snippet footer()}
		No account yet? <a href="{resolve('/register')}{page.url.search}">Create one</a>
	{/snippet}
</AuthPanel>
