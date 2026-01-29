<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import SingleElimBracket from '$lib/components/Bracket/SingleElimBracket.svelte';
	import StatusBadge from '$lib/components/UI/StatusBadge.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let tournaments = $state(data.tournaments || []);
	let matchesByTournament = $state<Record<number, unknown[]>>(data.matchesByTournament || {});
	let lastUpdate = $state(new Date().toLocaleTimeString());
	let connected = $state(false);

	let eventSource: EventSource | null = null;
	let pollInterval: ReturnType<typeof setInterval> | null = null;

	onMount(() => {
		// Try SSE first
		connectSSE();

		// Fallback polling every 10 seconds
		pollInterval = setInterval(refreshData, 10000);
	});

	onDestroy(() => {
		if (eventSource) {
			eventSource.close();
		}
		if (pollInterval) {
			clearInterval(pollInterval);
		}
	});

	function connectSSE() {
		if (typeof window === 'undefined') return;

		eventSource = new EventSource('/api/events');

		eventSource.onopen = () => {
			connected = true;
		};

		eventSource.onmessage = async (event) => {
			try {
				const data = JSON.parse(event.data);
				if (data.type === 'init' || data.type === 'update') {
					await refreshData();
				}
			} catch (error) {
				console.error('SSE error:', error);
			}
		};

		eventSource.onerror = () => {
			connected = false;
			// Reconnect after 5 seconds
			setTimeout(connectSSE, 5000);
		};
	}

	async function refreshData() {
		try {
			const response = await fetch('/api/display');
			const result = await response.json();

			if (result.tournaments) {
				tournaments = result.tournaments;
			}
			if (result.matchesByTournament) {
				matchesByTournament = result.matchesByTournament;
			}

			lastUpdate = new Date().toLocaleTimeString();
		} catch (error) {
			console.error('Refresh error:', error);
		}
	}
</script>

<svelte:head>
	<title>Tournament Display</title>
	<style>
		body {
			overflow: hidden;
		}
	</style>
</svelte:head>

<div class="min-h-screen bg-background text-text-primary p-6">
	<!-- Header -->
	<header class="flex items-center justify-between mb-6">
		<h1 class="text-display-title">🎮 TOURNAMENT OVERVIEW</h1>
		<div class="flex items-center gap-4 text-sm">
			<span class="text-text-muted">Last update: {lastUpdate}</span>
			<div class="flex items-center gap-2">
				<div
					class="w-2 h-2 rounded-full {connected ? 'bg-completed' : 'bg-red-500'}"
				></div>
				<span class="text-text-muted">{connected ? 'Live' : 'Reconnecting...'}</span>
			</div>
		</div>
	</header>

	{#if tournaments.length === 0}
		<div class="flex items-center justify-center h-[calc(100vh-200px)]">
			<div class="text-center">
				<p class="text-display-title text-text-muted">No Live Tournaments</p>
				<p class="text-display-match text-text-muted mt-4">Waiting for tournaments to start...</p>
			</div>
		</div>
	{:else}
		<!-- Tournament grid -->
		<div
			class="grid gap-6"
			style="grid-template-columns: repeat({Math.min(tournaments.length, 2)}, 1fr);"
		>
			{#each tournaments as tournament}
				{@const matches = matchesByTournament[tournament.id] || []}
				{@const liveMatches = matches.filter((m) => m.status === 'in_progress')}
				{@const readyMatches = matches.filter((m) => m.status === 'ready')}

				<div class="bg-surface rounded-2xl p-6">
					<!-- Tournament header -->
					<div class="flex items-center justify-between mb-4">
						<div>
							<h2 class="text-display-match font-bold">{tournament.name}</h2>
							<p class="text-display-player text-text-muted">{tournament.game_name}</p>
						</div>
						<StatusBadge status={tournament.status} />
					</div>

					<!-- Live matches highlight -->
					{#if liveMatches.length > 0}
						<div class="bg-live/10 border-2 border-live rounded-xl p-4 mb-4">
							<div class="flex items-center gap-2 mb-3">
								<span class="relative flex h-3 w-3">
									<span
										class="animate-ping absolute inline-flex h-full w-full rounded-full bg-live opacity-75"
									></span>
									<span class="relative inline-flex rounded-full h-3 w-3 bg-live"></span>
								</span>
								<span class="text-live font-bold text-display-player">LIVE NOW</span>
							</div>
							{#each liveMatches as match}
								<div class="bg-background/50 rounded-lg p-3 mb-2 last:mb-0">
									<div class="flex items-center justify-between">
										<span class="text-display-player font-medium">
											{match.team1_name || 'TBD'} vs {match.team2_name || 'TBD'}
										</span>
										<span class="text-display-player font-bold">
											{match.score_team1} - {match.score_team2}
										</span>
									</div>
									{#if match.station_name}
										<p class="text-sm text-text-muted mt-1">
											Station: {match.station_name}
										</p>
									{/if}
								</div>
							{/each}
						</div>
					{/if}

					<!-- Next up -->
					{#if readyMatches.length > 0}
						<div class="mb-4">
							<p class="text-text-muted text-sm mb-2">NEXT UP:</p>
							{#each readyMatches.slice(0, 2) as match}
								<div class="bg-background rounded-lg p-2 mb-1 text-sm">
									{match.team1_name || 'TBD'} vs {match.team2_name || 'TBD'}
									{#if match.station_name}
										<span class="text-text-muted">• {match.station_name}</span>
									{/if}
								</div>
							{/each}
						</div>
					{/if}

					<!-- Mini bracket -->
					<div class="overflow-auto max-h-96">
						<SingleElimBracket {matches} showStations={false} />
					</div>
				</div>
			{/each}
		</div>

		<!-- Upcoming tournaments footer -->
		{#if data.upcomingTournaments && data.upcomingTournaments.length > 0}
			<footer class="fixed bottom-0 left-0 right-0 bg-surface border-t border-surface-light p-4">
				<div class="flex items-center gap-8">
					<span class="text-text-muted font-medium">COMING UP:</span>
					{#each data.upcomingTournaments.slice(0, 4) as upcoming}
						<span class="text-display-player">
							{upcoming.name}
							{#if upcoming.scheduled_start}
								<span class="text-text-muted">
									@ {new Date(upcoming.scheduled_start).toLocaleTimeString([], {
										hour: '2-digit',
										minute: '2-digit'
									})}
								</span>
							{/if}
							<span class="text-text-muted">({upcoming.player_count} players)</span>
						</span>
					{/each}
				</div>
			</footer>
		{/if}
	{/if}
</div>
