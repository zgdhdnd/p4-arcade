<script lang="ts">
	import { page } from '$app/state';
	import { LIARS_DICE, type RoomState } from '@jakechen/arcade-core';

	let { room, onstart }: { room: RoomState; onstart: () => void } = $props();

	let copied = $state(false);
	const link = $derived(`${page.url.origin}${page.url.pathname}`);
	const ready = $derived(room.players.filter((player) => player.connected).length >= LIARS_DICE.minPlayers);

	async function copy() {
		try {
			await navigator.clipboard.writeText(link);
			copied = true;
		} catch {
			copied = false;
		}
	}
</script>

<section class="waiting" aria-labelledby="invite-heading">
	<h2 id="invite-heading">Invite your friends</h2>
	<p>Room code <strong class="code">{room.id}</strong></p>
	<p class="link">{link}</p>
	<div class="buttons">
		<button class="button button--secondary" type="button" onclick={copy}>Copy link</button>
		<button class="button start" type="button" aria-disabled={!ready} onclick={() => ready && onstart()}>Start game</button>
	</div>
	<p class="note" role="status">{copied ? 'Link copied.' : ''}</p>
	<p class="note">
		The game needs {LIARS_DICE.minPlayers} to {LIARS_DICE.maxPlayers} connected players. Once it starts, nobody else can join, but anyone can watch.
	</p>
</section>

<style>
	.waiting {
		padding: var(--space-3);
		border: 1px solid var(--felt-line);
		border-radius: var(--radius);
		background-color: var(--felt);
	}

	.code {
		font-size: var(--text-xl);
		letter-spacing: 0.1em;
	}

	.link {
		overflow-wrap: anywhere;
	}

	.buttons {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.note {
		margin-bottom: 0;
		color: var(--color-text-muted);
		font-size: var(--text-sm);
	}

	.start[aria-disabled='true'] {
		border-color: var(--color-text-muted);
		background-color: var(--color-text-muted);
		cursor: not-allowed;
	}
</style>
