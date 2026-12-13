<script lang="ts">
	import '../app.css';
	import { navigating } from '$app/state';
	import SiteHeader from '#lib/components/layout/SiteHeader.svelte';
	import SiteFooter from '#lib/components/layout/SiteFooter.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
</script>

<a class="skip-link" href="#main">Skip to content</a>
<SiteHeader user={data.user} />

<!-- Shown while the next page's data is loading, which is easy to see with network throttling. -->
{#if navigating.to}
	<div class="loading" role="status">
		<span class="bar" aria-hidden="true"></span>
		<span class="visually-hidden">Loading…</span>
	</div>
{/if}

<main id="main" class="container" tabindex="-1" aria-busy={navigating.to ? 'true' : undefined}>
	{@render children()}
</main>
<SiteFooter />

<style>
	.skip-link {
		position: absolute;
		top: var(--space-2);
		left: var(--space-2);
		z-index: 20;
		padding: var(--space-2) var(--space-3);
		border-radius: var(--radius);
		background-color: var(--color-accent);
		color: #ffffff;
		font-weight: 700;
		transform: translateY(-200%);
	}

	.skip-link:focus {
		transform: none;
	}

	main:focus {
		outline: none;
	}

	.loading {
		position: fixed;
		top: 0;
		right: 0;
		left: 0;
		z-index: 30;
		height: 4px;
		overflow: hidden;
		background-color: var(--color-accent-soft);
	}

	.bar {
		display: block;
		width: 40%;
		height: 100%;
		background-color: var(--color-accent);
		animation: slide 1s ease-in-out infinite;
	}

	@keyframes slide {
		from {
			transform: translateX(-100%);
		}
		to {
			transform: translateX(250%);
		}
	}
</style>
