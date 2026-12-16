<script lang="ts">
	import { untrack } from 'svelte';
	import { resolve } from '$app/paths';
	import { ChatRoom } from '#lib/chat/connection.svelte.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const MAX_TEXT = 500;
	const NEAR_BOTTOM_PX = 40;

	let chat = $state.raw<ChatRoom | null>(null);
	let list = $state<HTMLElement | null>(null);
	let atBottom = true;
	let justSent = false;
	let firstId: string | undefined;
	let fromBottom = 0;

	const userId = $derived(data.user?.id);

	$effect(() => {
		if (!userId) return;
		const current = new ChatRoom(userId);
		chat = current;
		untrack(() => current.open());
		const stopWatching = current.stopWhenHidden();
		return () => {
			stopWatching();
			current.stop();
		};
	});

	$effect.pre(() => {
		if (!chat?.messages || !list) return;
		fromBottom = list.scrollHeight - list.scrollTop;
		atBottom = justSent || fromBottom - list.clientHeight < NEAR_BOTTOM_PX;
		justSent = false;
	});

	$effect(() => {
		const first = chat?.messages[0]?.id;
		if (!list) return;
		if (atBottom) list.scrollTop = list.scrollHeight;
		else if (first !== firstId) list.scrollTop = list.scrollHeight - fromBottom;
		firstId = first;
	});

	function send(event: SubmitEvent) {
		event.preventDefault();
		justSent = true;
		chat?.say();
	}

	const timeOf = (sentAt: string) => new Date(sentAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
</script>

<svelte:head>
	<title>Jake Chen · Chat</title>
</svelte:head>

<p class="eyebrow">Everyone's here</p>
<h1>Chat</h1>
<p class="lead">One room for all players. Messages are saved for good.</p>

{#if !data.user}
	<p class="note">You need to log in to read and send messages.</p>
	<p><a class="button" href="{resolve('/login')}?redirectTo=%2Fchat">Log in</a></p>
{:else if chat?.ended}
	<p class="error" role="alert">{chat.ended}</p>
	<p><a class="button" href="{resolve('/login')}?redirectTo=%2Fchat">Log in</a></p>
{:else if !chat || !chat.loaded}
	<p class="note" role="status">Connecting to the chat…</p>
	<noscript><p>The chat is live, so it needs JavaScript.</p></noscript>
{:else}
	<div class="messages" role="log" aria-label="Messages" bind:this={list}>
		{#if chat.more}
			<button class="button button--secondary" type="button" disabled={!chat.online} onclick={() => chat?.loadOlder()}>
				{chat.loadingOlder ? 'Loading…' : 'Show older messages'}
			</button>
		{/if}
		{#each chat.messages as message (message.id)}
			<article class:mine={message.userId === userId}>
				<p class="about">
					<strong>{message.username}{message.userId === userId ? ' (you)' : ''}</strong>
					<time datetime={message.sentAt}>{timeOf(message.sentAt)}</time>
				</p>
				<p class="text">{message.text}</p>
			</article>
		{:else}
			<p>No messages yet. Say hello!</p>
		{/each}
	</div>

	<div role="status">
		{#if !chat.online}<p class="error">Connection lost. Reconnecting…</p>{/if}
	</div>
	<div role="alert">
		{#if chat.problem}<p class="error">{chat.problem}</p>{/if}
	</div>

	<form onsubmit={send}>
		<label class="visually-hidden" for="chat-text">Your message</label>
		<input
			id="chat-text"
			type="text"
			placeholder="Write a message"
			autocomplete="off"
			maxlength={MAX_TEXT}
			readonly={chat.sending}
			bind:value={chat.draft}
		/>
		<button class="button" type="submit" disabled={!chat.online || !chat.draft.trim()}>Send</button>
	</form>
{/if}

<style>
	.messages {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		height: clamp(12rem, 100dvh - 29rem, 32rem);
		padding: var(--space-3);
		overflow-y: auto;
		overflow-anchor: none;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background-color: var(--color-surface);
	}

	.messages .button {
		flex-shrink: 0;
		align-self: center;
	}

	article {
		align-self: flex-start;
		max-width: min(85%, 36rem);
		padding: var(--space-2) var(--space-3);
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background-color: var(--color-bg);
	}

	.mine {
		align-self: flex-end;
		background-color: var(--color-accent-soft);
	}

	.messages p {
		margin: 0;
	}

	.about {
		display: flex;
		flex-wrap: wrap;
		column-gap: var(--space-2);
		align-items: baseline;
		font-size: var(--text-sm);
	}

	.about time {
		color: var(--color-text-muted);
	}

	.text {
		overflow-wrap: anywhere;
	}

	form {
		display: flex;
		gap: var(--space-2);
		margin-top: var(--space-3);
	}

	input {
		flex: 1;
		min-width: 0;
		min-height: var(--tap);
		padding: 0 var(--space-3);
		border: 1px solid var(--color-text-muted);
		border-radius: var(--radius);
		background-color: var(--color-surface);
		color: var(--color-text);
		font: inherit;
	}

	.button:disabled {
		opacity: 0.6;
		cursor: not-allowed;
		transform: none;
	}

	.note {
		padding: var(--space-3);
		border: 1px dashed var(--color-border);
		border-radius: var(--radius);
		color: var(--color-text-muted);
	}

	.error {
		padding: var(--space-2) var(--space-3);
		border: 2px solid var(--color-danger);
		border-radius: var(--radius);
		background-color: var(--color-surface);
		color: var(--color-danger);
	}
</style>
