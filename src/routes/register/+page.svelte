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
	<title>Jake Chen · Create an account</title>
</svelte:head>

<AuthPanel title="Create an account" message={form?.message}>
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
		<FormField
			label="Email"
			name="email"
			type="email"
			autocomplete="email"
			required
			value={form?.email ?? ''}
			error={form?.fieldErrors?.email}
		/>
		<FormField
			label="Username"
			name="username"
			autocomplete="username"
			required
			minlength={2}
			maxlength={20}
			hint="Shown to other players. 2 to 20 characters."
			value={form?.username ?? ''}
			error={form?.fieldErrors?.username}
		/>
		<FormField
			label="Password"
			name="password"
			type="password"
			autocomplete="new-password"
			required
			minlength={8}
			hint="At least 8 characters."
			error={form?.fieldErrors?.password}
		/>
		<button class="button" type="submit" disabled={submitting}>
			{submitting ? 'Creating account…' : 'Create account'}
		</button>
	</form>

	{#snippet footer()}
		Already have an account? <a href="{resolve('/login')}{page.url.search}">Log in</a>
	{/snippet}
</AuthPanel>
