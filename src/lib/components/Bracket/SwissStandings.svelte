<script lang="ts">
	interface Standing {
		team: { id: number; name: string; seed: number };
		wins: number;
		losses: number;
		buchholz: number;
		played: number;
	}

	interface Match {
		id: number;
		round: number;
		team1_id: number;
		team2_id: number | null;
		team1_name?: string;
		team2_name?: string;
		winner_id: number | null;
		score_team1: number;
		score_team2: number;
		status: string;
		result_type: string;
	}

	interface Props {
		standings: Standing[];
		matches: Match[];
		currentRound: number;
		totalRounds: number;
		onMatchClick?: (match: Match) => void;
		onGenerateNextRound?: () => void;
		canGenerateNextRound?: boolean;
	}

	let {
		standings,
		matches,
		currentRound,
		totalRounds,
		onMatchClick,
		onGenerateNextRound,
		canGenerateNextRound = false
	}: Props = $props();

	// Group matches by round
	const matchesByRound = $derived(() => {
		const grouped: Record<number, Match[]> = {};
		for (const match of matches) {
			if (!grouped[match.round]) {
				grouped[match.round] = [];
			}
			grouped[match.round].push(match);
		}
		return grouped;
	});

	const rounds = $derived(Object.keys(matchesByRound()).map(Number).sort((a, b) => a - b));
</script>

<div class="space-y-6">
	<!-- Progress indicator -->
	<div class="flex items-center justify-between">
		<h3 class="text-lg font-semibold">
			Round {currentRound} of {totalRounds}
		</h3>
		{#if canGenerateNextRound && currentRound < totalRounds}
			<button
				onclick={onGenerateNextRound}
				class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-indigo-600 transition-colors"
			>
				Generate Round {currentRound + 1}
			</button>
		{/if}
	</div>

	<!-- Standings table -->
	<div>
		<h3 class="text-lg font-semibold mb-3">Standings</h3>
		<div class="overflow-x-auto">
			<table class="w-full">
				<thead>
					<tr class="border-b border-surface-light">
						<th class="text-left py-2 px-3 text-text-muted text-sm">#</th>
						<th class="text-left py-2 px-3 text-text-muted text-sm">Team</th>
						<th class="text-center py-2 px-3 text-text-muted text-sm">W</th>
						<th class="text-center py-2 px-3 text-text-muted text-sm">L</th>
						<th class="text-center py-2 px-3 text-text-muted text-sm">Buchholz</th>
					</tr>
				</thead>
				<tbody>
					{#each standings as standing, i}
						<tr class="border-b border-surface-light/50">
							<td class="py-2 px-3 text-text-muted">{i + 1}</td>
							<td class="py-2 px-3 font-medium">{standing.team.name}</td>
							<td class="py-2 px-3 text-center text-completed">{standing.wins}</td>
							<td class="py-2 px-3 text-center text-red-400">{standing.losses}</td>
							<td class="py-2 px-3 text-center text-text-muted">{standing.buchholz}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p class="text-xs text-text-muted mt-2">
			Buchholz = Sum of opponents' wins (tiebreaker)
		</p>
	</div>

	<!-- Matches by round -->
	<div>
		<h3 class="text-lg font-semibold mb-3">Matches</h3>
		<div class="space-y-4">
			{#each rounds as round}
				<div>
					<h4 class="text-sm text-text-muted mb-2">Round {round}</h4>
					<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
						{#each matchesByRound()[round] as match}
							{#if match.result_type === 'bye'}
								<div class="bg-background rounded-lg p-3 opacity-60">
									<div class="flex items-center justify-between">
										<span class="font-medium">{match.team1_name || 'TBD'}</span>
										<span class="text-text-muted text-sm">BYE</span>
									</div>
								</div>
							{:else}
								<button
									onclick={() => onMatchClick?.(match)}
									class="bg-background rounded-lg p-3 text-left hover:ring-1 hover:ring-primary transition-all"
									class:opacity-60={match.status === 'completed'}
								>
									<div class="flex items-center justify-between">
										<span class:font-bold={match.winner_id === match.team1_id}>
											{match.team1_name || 'TBD'}
										</span>
										<span class="text-text-muted">{match.score_team1}</span>
									</div>
									<div class="flex items-center justify-between">
										<span class:font-bold={match.winner_id === match.team2_id}>
											{match.team2_name || 'TBD'}
										</span>
										<span class="text-text-muted">{match.score_team2}</span>
									</div>
								</button>
							{/if}
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</div>
</div>
