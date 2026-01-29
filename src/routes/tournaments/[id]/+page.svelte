<script lang="ts">
	import Card from '$lib/components/UI/Card.svelte';
	import StatusBadge from '$lib/components/UI/StatusBadge.svelte';
	import SingleElimBracket from '$lib/components/Bracket/SingleElimBracket.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.tournament?.name || 'Tournament'} - Tournament Brackets</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
	{#if data.tournament}
		<!-- Tournament header -->
		<div class="mb-8">
			<div class="flex items-center gap-4 mb-2">
				<h1 class="text-3xl font-bold">{data.tournament.name}</h1>
				<StatusBadge status={data.tournament.status} />
			</div>
			<div class="text-text-muted">
				<span>{data.tournament.game_name}</span>
				<span class="mx-2">•</span>
				<span>{data.tournament.format.replace('_', ' ')}</span>
				<span class="mx-2">•</span>
				<span>Best of {data.tournament.best_of}</span>
				<span class="mx-2">•</span>
				<span>{data.tournament.player_count} players</span>
			</div>
			{#if data.tournament.description}
				<p class="mt-4 text-text-muted">{data.tournament.description}</p>
			{/if}
		</div>

		<!-- Bracket -->
		{#if data.matches && data.matches.length > 0}
			<Card padding="lg" class="mb-8">
				<h2 class="text-xl font-semibold mb-4">Bracket</h2>
				<SingleElimBracket matches={data.matches} showStations={true} />
			</Card>
		{:else if data.tournament.status === 'registration'}
			<Card class="text-center py-12 mb-8">
				<p class="text-xl text-text-muted mb-4">Tournament is in registration</p>
				<p class="text-text-muted">Bracket will be generated when the tournament starts</p>
				<a href="/signup" class="text-primary hover:underline mt-4 inline-block">
					Sign up now →
				</a>
			</Card>
		{:else}
			<Card class="text-center py-12 mb-8">
				<p class="text-text-muted">No bracket available</p>
			</Card>
		{/if}

		<!-- Registered players -->
		{#if data.players && data.players.length > 0}
			<Card>
				<h2 class="text-xl font-semibold mb-4">
					Players ({data.players.length})
				</h2>
				<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
					{#each data.players as player}
						<div class="bg-background rounded-lg px-3 py-2">
							<div class="font-medium">{player.player_nickname}</div>
							{#if player.team_name}
								<div class="text-sm text-text-muted">{player.team_name}</div>
							{/if}
						</div>
					{/each}
				</div>
			</Card>
		{/if}
	{:else}
		<Card class="text-center py-12">
			<p class="text-xl text-text-muted">Tournament not found</p>
		</Card>
	{/if}
</div>
