<script lang="ts">
	import Card from '$lib/components/UI/Card.svelte';
	import Button from '$lib/components/UI/Button.svelte';
	import StatusBadge from '$lib/components/UI/StatusBadge.svelte';
	import SingleElimBracket from '$lib/components/Bracket/SingleElimBracket.svelte';
	import ScoreEntry from '$lib/components/Admin/ScoreEntry.svelte';
	import type { PageData } from './$types';
	import type { Match } from '$lib/server/db';

	let { data }: { data: PageData } = $props();

	let selectedMatch = $state<(typeof data.matches)[0] | null>(null);
	let scoreEntryOpen = $state(false);
	let error = $state('');

	const readyMatches = $derived(
		data.matches.filter((m) => m.status === 'ready' && m.team1_id && m.team2_id)
	);
	const liveMatches = $derived(data.matches.filter((m) => m.status === 'in_progress'));

	function handleMatchClick(match: Match) {
		const fullMatch = data.matches.find((m) => m.id === match.id);
		if (fullMatch && fullMatch.status !== 'completed') {
			selectedMatch = fullMatch;
			scoreEntryOpen = true;
		}
	}

	async function handleSaveScore(scoreData: {
		winner_id: number;
		score_team1: number;
		score_team2: number;
		result_type: string;
	}) {
		if (!selectedMatch) return;

		error = '';

		try {
			const response = await fetch(`/api/admin/matches/${selectedMatch.id}`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(scoreData)
			});

			const result = await response.json();

			if (!response.ok) {
				error = result.error || 'Failed to save score';
				return;
			}

			// Refresh page to get updated bracket
			window.location.reload();
		} catch (err) {
			error = 'An error occurred. Please try again.';
		}
	}

	async function handleSetMatchStatus(matchId: number, status: string) {
		try {
			const response = await fetch(`/api/admin/matches/${matchId}`, {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ status })
			});

			if (!response.ok) {
				const result = await response.json();
				error = result.error || 'Failed to update match status';
				return;
			}

			window.location.reload();
		} catch (err) {
			error = 'An error occurred. Please try again.';
		}
	}
</script>

<svelte:head>
	<title>Bracket - {data.tournament?.name || 'Tournament'} - Admin</title>
</svelte:head>

{#if data.tournament}
	<div>
		<div class="flex items-center justify-between mb-6">
			<div>
				<div class="flex items-center gap-3">
					<h1 class="text-3xl font-bold">{data.tournament.name}</h1>
					<StatusBadge status={data.tournament.status} />
				</div>
				<p class="text-text-muted">
					{data.tournament.game_name} • {data.tournament.format.replace('_', ' ')} • Best of
					{data.tournament.best_of}
				</p>
			</div>
			<div class="flex gap-2">
				<a href="/admin/tournaments/{data.tournament.id}/players">
					<Button variant="secondary">Manage Players</Button>
				</a>
				<a href="/tournaments/{data.tournament.id}" target="_blank">
					<Button variant="secondary">View Public</Button>
				</a>
			</div>
		</div>

		{#if error}
			<div class="bg-red-900/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-4">
				{error}
			</div>
		{/if}

		<!-- Active matches -->
		{#if liveMatches.length > 0 || readyMatches.length > 0}
			<Card class="mb-6">
				<h2 class="text-lg font-semibold mb-3">Active Matches</h2>
				<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
					{#each liveMatches as match}
						<div class="bg-background rounded-lg p-3 border-2 border-live">
							<div class="flex items-center justify-between mb-2">
								<span class="text-sm text-text-muted">Match #{match.match_number}</span>
								<StatusBadge status="live" size="sm" />
							</div>
							<div class="font-medium">
								{match.team1_name || 'TBD'} vs {match.team2_name || 'TBD'}
							</div>
							<div class="text-sm text-text-muted">
								Score: {match.score_team1} - {match.score_team2}
							</div>
							<Button
								size="sm"
								class="mt-2 w-full"
								onclick={() => handleMatchClick(match)}
							>
								Enter Score
							</Button>
						</div>
					{/each}
					{#each readyMatches as match}
						<div class="bg-background rounded-lg p-3">
							<div class="flex items-center justify-between mb-2">
								<span class="text-sm text-text-muted">Match #{match.match_number}</span>
								<StatusBadge status="upcoming" size="sm" />
							</div>
							<div class="font-medium">
								{match.team1_name || 'TBD'} vs {match.team2_name || 'TBD'}
							</div>
							<div class="flex gap-2 mt-2">
								<Button
									size="sm"
									variant="secondary"
									onclick={() => handleSetMatchStatus(match.id, 'in_progress')}
								>
									Start
								</Button>
								<Button size="sm" onclick={() => handleMatchClick(match)}>
									Enter Score
								</Button>
							</div>
						</div>
					{/each}
				</div>
			</Card>
		{/if}

		<!-- Full bracket -->
		<Card>
			<h2 class="text-lg font-semibold mb-4">Bracket</h2>
			{#if data.matches.length > 0}
				<SingleElimBracket
					matches={data.matches}
					onMatchClick={handleMatchClick}
					showStations={true}
				/>
			{:else}
				<p class="text-text-muted text-center py-8">No bracket generated yet</p>
			{/if}
		</Card>

		<!-- Score entry modal -->
		{#if selectedMatch}
			<ScoreEntry
				match={selectedMatch}
				bestOf={data.tournament.best_of}
				bind:open={scoreEntryOpen}
				onclose={() => (selectedMatch = null)}
				onsave={handleSaveScore}
			/>
		{/if}
	</div>
{:else}
	<Card class="text-center py-12">
		<p class="text-text-muted">Tournament not found</p>
	</Card>
{/if}
