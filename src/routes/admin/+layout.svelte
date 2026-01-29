<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();

	const isLoginPage = $derived($page.url.pathname === '/admin/login');

	const adminNavLinks = [
		{ href: '/admin', label: 'Dashboard', exact: true },
		{ href: '/admin/tournaments', label: 'Tournaments' },
		{ href: '/admin/players', label: 'Players' },
		{ href: '/admin/stations', label: 'Stations' }
	];

	async function handleLogout() {
		await fetch('/api/admin/logout', { method: 'POST' });
		goto('/admin/login');
	}

	function isActive(href: string, exact: boolean = false): boolean {
		if (exact) {
			return $page.url.pathname === href;
		}
		return $page.url.pathname.startsWith(href);
	}
</script>

{#if isLoginPage}
	{@render children()}
{:else}
	<div class="min-h-screen flex">
		<!-- Sidebar -->
		<aside class="w-64 bg-surface border-r border-surface-light flex flex-col">
			<!-- Admin header -->
			<div class="p-4 border-b border-surface-light">
				<a href="/" class="flex items-center gap-2 text-text-muted hover:text-text-primary">
					<span>←</span>
					<span class="text-sm">Back to Site</span>
				</a>
				<h1 class="mt-3 text-xl font-bold">Admin Panel</h1>
			</div>

			<!-- Navigation -->
			<nav class="flex-1 p-4">
				<ul class="space-y-1">
					{#each adminNavLinks as link}
						<li>
							<a
								href={link.href}
								class="block px-4 py-2 rounded-lg transition-colors {isActive(
									link.href,
									link.exact
								)
									? 'bg-primary text-white'
									: 'text-text-muted hover:text-text-primary hover:bg-surface-light'}"
							>
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
			</nav>

			<!-- Logout -->
			<div class="p-4 border-t border-surface-light">
				<button
					onclick={handleLogout}
					class="w-full px-4 py-2 text-left rounded-lg text-red-400 hover:bg-red-900/20 transition-colors"
				>
					Logout
				</button>
			</div>
		</aside>

		<!-- Main content -->
		<main class="flex-1 p-6 overflow-auto">
			{@render children()}
		</main>
	</div>
{/if}
