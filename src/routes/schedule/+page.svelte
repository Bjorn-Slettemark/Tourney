<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import Card from '$lib/components/UI/Card.svelte';
	import Input from '$lib/components/UI/Input.svelte';
	import Button from '$lib/components/UI/Button.svelte';
	import StatusBadge from '$lib/components/UI/StatusBadge.svelte';

	let nickname = $state('');
	let loading = $state(false);
	let error = $state('');
	let schedule = $state<{
		player: { name: string; nickname: string };
		matches: Array<{
			id: number;
			tournament_name: string;
			game_name: string;
			round: number;
			status: string;
			team_name: string;
			opponent_name: string | null;
			station_name: string | null;
			station_location: string | null;
			scheduled_time: string | null;
		}>;
		registrations: Array<{
			tournament_id: number;
			tournament_name: string;
			game_name: string;
			status: string;
			team_name: string | null;
		}>;
	} | null>(null);

	// Check for nickname in URL on mount
	onMount(() => {
		const urlNickname = $page.url.searchParams.get('nickname');
		if (urlNickname) {
			nickname = urlNickname;
			handleSearch();
		}
	});

	async function handleSearch(e?: SubmitEvent) {
		e?.preventDefault();

		if (!nickname.trim()) {
			error = 'Please enter your nickname';
			return;
		}

		loading = true;
		error = '';

		try {
			const response = await fetch(`/api/schedule/${encodeURIComponent(nickname.trim())}`);
			const data = await response.json();

			if (!response.ok) {
				error = data.error || 'Player not found';
				schedule = null;
				return;
			}

			schedule = data;
		} catch (err) {
			error = 'An error occurred. Please try again.';
			schedule = null;
		} finally {
			loading = false;
		}
	}

	const liveMatches = $derived(schedule?.matches.filter((m) => m.status === 'in_progress') || []);
	const readyMatches = $derived(schedule?.matches.filter((m) => m.status === 'ready') || []);
	const upcomingMatches = $derived(schedule?.matches.filter((m) => m.status === 'pending') || []);
</script>

<svelte:head>
	<title>My Schedule - Tournament Brackets</title>
</svelte:head>

<div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
	<h1 class="text-3xl font-bold mb-6">📅 My Schedule</h1>

	<Card class="mb-6">
		<form onsubmit={handleSearch} class="flex gap-4">
			<Input
				placeholder="Enter your nickname"
				bind:value={nickname}
				class="flex-1"
			/>
			<Button type="submit" {loading}>Search</Button>
		</form>
	</Card>

	{#if error}
		<Card class="mb-6">
			<div class="text-center text-red-400 py-4">{error}</div>
		</Card>
	{/if}

	{#if schedule}
		<div class="mb-6">
			<p class="text-xl">
				Hello, <span class="font-bold text-primary">{schedule.player.nickname}</span>!
			</p>
		</div>

		<!-- Live matches (urgent) -->
		{#if liveMatches.length > 0}
			<div class="mb-6">
				{#each liveMatches as match}
					<Card class="border-2 border-live animate-pulse">
						<div class="flex items-center gap-2 mb-2">
							<StatusBadge status="live" />
							<span class="font-bold">NOW - {match.tournament_name}</span>
						</div>
						<p class="text-lg">
							Match: Round {match.round} vs
							<span class="font-medium">{match.opponent_name || 'TBD'}</span>
						</p>
						{#if match.station_name}
							<p class="text-upcoming font-medium mt-2">
								📍 Station: {match.station_name}
								{#if match.station_location}({match.station_location}){/if}
							</p>
						{/if}
						<p class="text-red-400 font-medium mt-2">⚠️ Please head to your station now!</p>
					</Card>
				{/each}
			</div>
		{/if}

		<!-- Ready matches -->
		{#if readyMatches.length > 0}
			<div class="mb-6 space-y-3">
				<h2 class="text-xl font-semibold flex items-center gap-2">
					<span class="text-upcoming">⏰</span> Ready to Play
				</h2>
				{#each readyMatches as match}
					<Card>
						<div class="flex items-center justify-between">
							<div>
								<div class="font-medium">{match.tournament_name}</div>
								<div class="text-sm text-text-muted">
									Round {match.round} vs {match.opponent_name || 'TBD'}
								</div>
								{#if match.station_name}
									<div class="text-sm text-upcoming mt-1">
										Station: {match.station_name}
									</div>
								{/if}
							</div>
							<StatusBadge status="upcoming" size="sm" />
						</div>
					</Card>
				{/each}
			</div>
		{/if}

		<!-- Upcoming matches -->
		{#if upcomingMatches.length > 0}
			<div class="mb-6 space-y-3">
				<h2 class="text-xl font-semibold">Upcoming Matches</h2>
				{#each upcomingMatches as match}
					<Card class="opacity-80">
						<div class="flex items-center justify-between">
							<div>
								<div class="font-medium">{match.tournament_name}</div>
								<div class="text-sm text-text-muted">
									Round {match.round} - Opponent TBD
								</div>
								{#if match.scheduled_time}
									<div class="text-sm text-text-muted">
										Scheduled: {new Date(match.scheduled_time).toLocaleString()}
									</div>
								{/if}
							</div>
							<StatusBadge status="pending" size="sm" />
						</div>
					</Card>
				{/each}
			</div>
		{/if}

		<!-- Tournament registrations -->
		{#if schedule.registrations.length > 0}
			<div class="space-y-3">
				<h2 class="text-xl font-semibold">Your Tournaments</h2>
				{#each schedule.registrations as reg}
					<Card>
						<div class="flex items-center justify-between">
							<div>
								<a
									href="/tournaments/{reg.tournament_id}"
									class="font-medium hover:text-primary"
								>
									{reg.tournament_name}
								</a>
								<div class="text-sm text-text-muted">{reg.game_name}</div>
								{#if reg.team_name}
									<div class="text-sm text-text-muted">Team: {reg.team_name}</div>
								{/if}
							</div>
							<StatusBadge status={reg.status} size="sm" />
						</div>
					</Card>
				{/each}
			</div>
		{/if}

		{#if !liveMatches.length && !readyMatches.length && !upcomingMatches.length && !schedule.registrations.length}
			<Card class="text-center py-8">
				<p class="text-text-muted">No matches or registrations found</p>
			</Card>
		{/if}
	{/if}
</div>
