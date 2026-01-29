<script lang="ts">
	import Card from '$lib/components/UI/Card.svelte';
	import StatusBadge from '$lib/components/UI/StatusBadge.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Admin Dashboard - Tournament Brackets</title>
</svelte:head>

<div>
	<h1 class="text-3xl font-bold mb-6">Dashboard</h1>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
		<Card>
			<div class="text-text-muted text-sm">Active Tournaments</div>
			<div class="text-3xl font-bold mt-1">{data.stats?.activeTournaments ?? 0}</div>
		</Card>
		<Card>
			<div class="text-text-muted text-sm">Total Players</div>
			<div class="text-3xl font-bold mt-1">{data.stats?.totalPlayers ?? 0}</div>
		</Card>
		<Card>
			<div class="text-text-muted text-sm">Matches Today</div>
			<div class="text-3xl font-bold mt-1">{data.stats?.matchesToday ?? 0}</div>
		</Card>
		<Card>
			<div class="text-text-muted text-sm">Available Stations</div>
			<div class="text-3xl font-bold mt-1">{data.stats?.availableStations ?? 0}</div>
		</Card>
	</div>

	<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
		<!-- Live Tournaments -->
		<Card>
			<h2 class="text-xl font-semibold mb-4">Live Tournaments</h2>
			{#if data.liveTournaments && data.liveTournaments.length > 0}
				<ul class="space-y-3">
					{#each data.liveTournaments as tournament}
						<li class="flex items-center justify-between p-3 bg-background rounded-lg">
							<div>
								<div class="font-medium">{tournament.name}</div>
								<div class="text-sm text-text-muted">{tournament.game_name}</div>
							</div>
							<div class="flex items-center gap-2">
								<StatusBadge status="live" size="sm" />
								<a
									href="/admin/tournaments/{tournament.id}/bracket"
									class="text-primary hover:underline text-sm"
								>
									Manage →
								</a>
							</div>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="text-text-muted">No live tournaments</p>
			{/if}
		</Card>

		<!-- Recent Activity -->
		<Card>
			<h2 class="text-xl font-semibold mb-4">Recent Activity</h2>
			{#if data.recentActivity && data.recentActivity.length > 0}
				<ul class="space-y-3">
					{#each data.recentActivity as activity}
						<li class="flex items-start gap-3 p-3 bg-background rounded-lg">
							<div class="flex-1">
								<div class="text-sm">{activity.action}</div>
								<div class="text-xs text-text-muted">{activity.created_at}</div>
							</div>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="text-text-muted">No recent activity</p>
			{/if}
		</Card>
	</div>
</div>
