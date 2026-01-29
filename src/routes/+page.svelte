<script lang="ts">
	import Card from '$lib/components/UI/Card.svelte';
	import StatusBadge from '$lib/components/UI/StatusBadge.svelte';
	import Button from '$lib/components/UI/Button.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Tournament Brackets - Local LAN Events</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
	<!-- Hero -->
	<div class="text-center mb-12">
		<h1 class="text-4xl font-bold mb-4">🎮 Tournament Brackets</h1>
		<p class="text-xl text-text-muted">Local LAN Tournament Management</p>
		<div class="mt-6">
			<a href="/signup">
				<Button size="lg">Sign Up for Tournaments</Button>
			</a>
		</div>
	</div>

	<!-- Live Now -->
	{#if data.liveTournaments && data.liveTournaments.length > 0}
		<section class="mb-10">
			<h2 class="text-2xl font-bold mb-4 flex items-center gap-2">
				<span class="relative flex h-3 w-3">
					<span
						class="animate-ping absolute inline-flex h-full w-full rounded-full bg-live opacity-75"
					></span>
					<span class="relative inline-flex rounded-full h-3 w-3 bg-live"></span>
				</span>
				Live Now
			</h2>
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
				{#each data.liveTournaments as tournament}
					<Card class="hover:ring-2 hover:ring-live transition-all">
						<div class="flex items-start justify-between mb-3">
							<h3 class="text-lg font-semibold">{tournament.name}</h3>
							<StatusBadge status="live" size="sm" />
						</div>
						<p class="text-text-muted mb-2">{tournament.game_name}</p>
						<p class="text-sm text-text-muted mb-4">
							{tournament.player_count} players • {tournament.format.replace('_', ' ')}
						</p>
						<a href="/tournaments/{tournament.id}" class="text-primary hover:underline">
							View Bracket →
						</a>
					</Card>
				{/each}
			</div>
		</section>
	{/if}

	<!-- Upcoming -->
	{#if data.upcomingTournaments && data.upcomingTournaments.length > 0}
		<section class="mb-10">
			<h2 class="text-2xl font-bold mb-4">⏰ Upcoming</h2>
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
				{#each data.upcomingTournaments as tournament}
					<Card class="hover:ring-2 hover:ring-upcoming transition-all">
						<div class="flex items-start justify-between mb-3">
							<h3 class="text-lg font-semibold">{tournament.name}</h3>
							<StatusBadge status="registration" size="sm" />
						</div>
						<p class="text-text-muted mb-2">{tournament.game_name}</p>
						<p class="text-sm text-text-muted mb-2">
							{tournament.player_count}/{tournament.max_players || '∞'} players
						</p>
						{#if tournament.scheduled_start}
							<p class="text-sm text-upcoming mb-4">
								Starts: {new Date(tournament.scheduled_start).toLocaleString()}
							</p>
						{/if}
						<a href="/signup" class="text-primary hover:underline"> Sign Up → </a>
					</Card>
				{/each}
			</div>
		</section>
	{/if}

	<!-- Completed -->
	{#if data.completedTournaments && data.completedTournaments.length > 0}
		<section class="mb-10">
			<h2 class="text-2xl font-bold mb-4">🏆 Completed</h2>
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
				{#each data.completedTournaments as tournament}
					<Card class="opacity-80">
						<div class="flex items-start justify-between mb-3">
							<h3 class="text-lg font-semibold">{tournament.name}</h3>
							<StatusBadge status="completed" size="sm" />
						</div>
						<p class="text-text-muted mb-2">{tournament.game_name}</p>
						{#if tournament.winner_name}
							<p class="text-completed font-medium mb-4">🏆 Winner: {tournament.winner_name}</p>
						{/if}
						<a href="/tournaments/{tournament.id}" class="text-primary hover:underline">
							View Results →
						</a>
					</Card>
				{/each}
			</div>
		</section>
	{/if}

	<!-- No tournaments -->
	{#if (!data.liveTournaments || data.liveTournaments.length === 0) && (!data.upcomingTournaments || data.upcomingTournaments.length === 0) && (!data.completedTournaments || data.completedTournaments.length === 0)}
		<Card class="text-center py-12">
			<p class="text-xl text-text-muted mb-4">No tournaments yet</p>
			<p class="text-text-muted">Check back later or ask an admin to create one!</p>
		</Card>
	{/if}
</div>
