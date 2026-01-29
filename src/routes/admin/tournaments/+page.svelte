<script lang="ts">
	import Card from '$lib/components/UI/Card.svelte';
	import Button from '$lib/components/UI/Button.svelte';
	import StatusBadge from '$lib/components/UI/StatusBadge.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Tournament Management - Admin</title>
</svelte:head>

<div>
	<div class="flex items-center justify-between mb-6">
		<h1 class="text-3xl font-bold">Tournaments</h1>
		<a href="/admin/tournaments/new">
			<Button>+ Create Tournament</Button>
		</a>
	</div>

	{#if data.tournaments && data.tournaments.length > 0}
		<div class="space-y-4">
			{#each data.tournaments as tournament}
				<Card class="flex items-center justify-between">
					<div>
						<div class="flex items-center gap-3">
							<h3 class="text-lg font-semibold">{tournament.name}</h3>
							<StatusBadge status={tournament.status} size="sm" />
						</div>
						<div class="text-sm text-text-muted mt-1">
							{tournament.game_name} • {tournament.format.replace('_', ' ')} • Best of
							{tournament.best_of}
						</div>
						<div class="text-sm text-text-muted">
							{tournament.player_count} players
							{#if tournament.max_players}/ {tournament.max_players} max{/if}
						</div>
					</div>
					<div class="flex items-center gap-2">
						<a href="/admin/tournaments/{tournament.id}">
							<Button variant="secondary" size="sm">Edit</Button>
						</a>
						{#if tournament.status === 'in_progress' || tournament.status === 'completed'}
							<a href="/admin/tournaments/{tournament.id}/bracket">
								<Button size="sm">Bracket</Button>
							</a>
						{/if}
						<a href="/admin/tournaments/{tournament.id}/players">
							<Button variant="secondary" size="sm">Players</Button>
						</a>
					</div>
				</Card>
			{/each}
		</div>
	{:else}
		<Card class="text-center py-12">
			<p class="text-text-muted mb-4">No tournaments created yet</p>
			<a href="/admin/tournaments/new">
				<Button>Create Your First Tournament</Button>
			</a>
		</Card>
	{/if}
</div>
