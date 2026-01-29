<script lang="ts">
	import Card from '$lib/components/UI/Card.svelte';
	import StatusBadge from '$lib/components/UI/StatusBadge.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>All Tournaments - Tournament Brackets</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
	<h1 class="text-3xl font-bold mb-6">All Tournaments</h1>

	{#if data.tournaments && data.tournaments.length > 0}
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
			{#each data.tournaments as tournament}
				<a href="/tournaments/{tournament.id}">
					<Card class="hover:ring-2 hover:ring-primary transition-all h-full">
						<div class="flex items-start justify-between mb-3">
							<h3 class="text-lg font-semibold">{tournament.name}</h3>
							<StatusBadge status={tournament.status} size="sm" />
						</div>
						<p class="text-text-muted mb-2">{tournament.game_name}</p>
						<div class="text-sm text-text-muted space-y-1">
							<p>{tournament.player_count} players • {tournament.format.replace('_', ' ')}</p>
							<p>Best of {tournament.best_of}</p>
							{#if tournament.scheduled_start}
								<p>Scheduled: {new Date(tournament.scheduled_start).toLocaleString()}</p>
							{/if}
						</div>
					</Card>
				</a>
			{/each}
		</div>
	{:else}
		<Card class="text-center py-12">
			<p class="text-xl text-text-muted">No tournaments found</p>
		</Card>
	{/if}
</div>
