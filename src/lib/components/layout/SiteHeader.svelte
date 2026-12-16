<script lang="ts">
	import { page } from '$app/state';
	import { asset, resolve } from '$app/paths';

	interface Props {
		user: { id: string; username: string } | null;
	}

	let { user }: Props = $props();

	const links = [
		{ route: '/', label: 'Home' },
		{ route: '/crossword', label: 'Crossword' },
		{ route: '/2048', label: '2048' },
		{ route: '/games/battleship', label: 'Battleship' },
		{ route: '/games/liars-dice', label: "Liar's Dice" },
		{ route: '/high-score', label: 'High Scores' },
		{ route: '/chat', label: 'Chat' },
		{ route: '/about', label: 'About' },
		{ route: '/contact', label: 'Contact' }
	] as const;

	const isCurrent = (route: string) =>
		route === '/' ? page.route.id === '/' : (page.route.id ?? '').startsWith(route);

	const returnTo = $derived(`?redirectTo=${encodeURIComponent(page.url.pathname)}`);
</script>

<header class="site-header">
	<a class="brand" href={resolve('/')}>
		<img src={asset('images/favicon.svg')} width="32" height="32" alt="" />
		<span class="brand-text">Jake Chen's Arcade</span>
	</a>

	<nav class="site-nav" aria-label="Main">
		<ul class="nav-list">
			{#each links as link (link.route)}
				<li>
					<a class="nav-link" href={resolve(link.route)} aria-current={isCurrent(link.route) ? 'page' : undefined}>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="account">
		{#if user}
			<span class="username">
				<span class="visually-hidden">Logged in as</span>
				{user.username}
			</span>
			<form method="POST" action={resolve('/logout')}>
				<button class="link-button" type="submit">Log out</button>
			</form>
		{:else}
			<a class="account-link" href="{resolve('/login')}{returnTo}">Log in</a>
			<a class="account-link register" href="{resolve('/register')}{returnTo}">Register</a>
		{/if}
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 10;
		display: flex;
		align-items: center;
		gap: var(--space-3);
		padding: var(--space-2) var(--space-3);
		border-bottom: 1px solid var(--color-border);
		background-color: var(--color-bg);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		min-height: var(--tap);
		color: var(--color-text);
		font-size: var(--text-lg);
		font-weight: 700;
		text-decoration: none;
	}

	.site-nav {
		margin-left: auto;
	}

	.nav-list {
		display: flex;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.nav-link {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: var(--tap);
		padding: 0 var(--space-2);
		color: var(--color-text-muted);
		text-decoration: none;
		transition: color 0.15s;
	}

	.nav-link:hover,
	.nav-link[aria-current='page'] {
		color: var(--color-accent);
	}

	.nav-link[aria-current='page']::after {
		content: '';
		position: absolute;
		right: var(--space-2);
		bottom: 4px;
		left: var(--space-2);
		height: 3px;
		background-color: var(--color-accent);
	}

	.account {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		padding-left: var(--space-3);
		border-left: 1px solid var(--color-border);
		white-space: nowrap;
	}

	.username {
		font-weight: 700;
	}

	.account-link,
	.link-button {
		display: inline-flex;
		align-items: center;
		min-height: var(--tap);
		padding: 0 var(--space-2);
		border: 0;
		background: none;
		color: var(--color-accent);
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}

	.register {
		border: 2px solid var(--color-accent);
		border-radius: 999px;
		padding: 0 var(--space-3);
		min-height: 2.25rem;
	}

	@media (max-width: 84rem) {
		:global(body) {
			padding-bottom: 3.5rem;
		}

		.account {
			margin-left: auto;
			padding-left: 0;
			border-left: 0;
		}

		.site-nav {
			position: fixed;
			right: 0;
			bottom: 0;
			left: 0;
			border-top: 1px solid var(--color-border);
			background-color: var(--color-surface);
		}

		.nav-list li {
			flex: 1;
			min-width: 0;
		}

		.nav-link {
			min-height: 3.5rem;
			padding: 0;
			font-size: 0.8rem;
		}

		.nav-link[aria-current='page']::after {
			top: 0;
			bottom: auto;
			left: 25%;
			right: 25%;
		}
	}

	@media (max-width: 36rem) {
		:global(body) {
			padding-bottom: 6rem;
		}

		.nav-list {
			display: grid;
			grid-template-columns: repeat(5, 1fr);
		}

		.nav-link {
			min-height: 3rem;
			font-size: 0.75rem;
			text-align: center;
		}

		.nav-link[aria-current='page']::after {
			top: auto;
			bottom: 6px;
		}

		.brand-text {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip: rect(0 0 0 0);
			white-space: nowrap;
		}
	}
</style>
