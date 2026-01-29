<script lang="ts">
	import '../app.css';
	import type { Snippet } from 'svelte';
	import { page } from '$app/stores';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();

	const navLinks = [
		{ href: '/', label: 'Home' },
		{ href: '/tournaments', label: 'Tournaments' },
		{ href: '/signup', label: 'Sign Up' },
		{ href: '/schedule', label: 'My Schedule' }
	];

	const isDisplayPage = $derived($page.url.pathname === '/display');
</script>

{#if isDisplayPage}
	<!-- Display page has no navigation -->
	{@render children()}
{:else}
	<div class="min-h-screen flex flex-col">
		<!-- Header -->
		<header class="bg-surface border-b border-surface-light">
			<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div class="flex items-center justify-between h-16">
					<!-- Logo -->
					<a href="/" class="flex items-center gap-2">
						<span class="text-2xl">🎮</span>
						<span class="font-bold text-lg hidden sm:inline">Tournament Brackets</span>
					</a>

					<!-- Navigation -->
					<nav class="flex items-center gap-1 sm:gap-2">
						{#each navLinks as link}
							<a
								href={link.href}
								class="px-3 py-2 rounded-lg text-sm font-medium transition-colors {$page.url
									.pathname === link.href
									? 'bg-primary text-white'
									: 'text-text-muted hover:text-text-primary hover:bg-surface-light'}"
							>
								{link.label}
							</a>
						{/each}
						<a
							href="/admin"
							class="ml-2 px-3 py-2 rounded-lg text-sm font-medium border border-surface-light text-text-muted hover:text-text-primary hover:bg-surface-light transition-colors"
						>
							Admin
						</a>
					</nav>
				</div>
			</div>
		</header>

		<!-- Main content -->
		<main class="flex-1">
			{@render children()}
		</main>

		<!-- Footer -->
		<footer class="bg-surface border-t border-surface-light py-4">
			<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-text-muted text-sm">
				Tournament Bracket System - Local LAN Events
			</div>
		</footer>
	</div>
{/if}
