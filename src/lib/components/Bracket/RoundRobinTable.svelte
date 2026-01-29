<script lang="ts">
	interface Standing {
		team: { id: number; name: string; seed: number };
		wins: number;
		losses: number;
		draws: number;
		pointsFor: number;
		pointsAgainst: number;
		pointDiff: number;
		matchPoints: number;
	}

	interface Match {
		id: number;
		round: number;
		team1_id: number;
		team2_id: number;
		team1_name?: string;
		team2_name?: string;
		winner_id: number | null;
		score_team1: number;
		score_team2: number;
		status: string;
	}

	interface Props {
		standings: Standing[];
		matches: Match[];
		onMatchClick?: (match: Match) => void;
	}

	let { standings, matches, onMatchClick }: Props = $props();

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
						<th class="text-center py-2 px-3 text-text-muted text-sm">D</th>
						<th class="text-center py-2 px-3 text-text-muted text-sm">PF</th>
						<th class="text-center py-2 px-3 text-text-muted text-sm">PA</th>
						<th class="text-center py-2 px-3 text-text-muted text-sm">+/-</th>
						<th class="text-center py-2 px-3 text-text-muted text-sm">Pts</th>
					</tr>
				</thead>
				<tbody>
					{#each standings as standing, i}
						<tr class="border-b border-surface-light/50">
							<td class="py-2 px-3 text-text-muted">{i + 1}</td>
							<td class="py-2 px-3 font-medium">{standing.team.name}</td>
							<td class="py-2 px-3 text-center text-completed">{standing.wins}</td>
							<td class="py-2 px-3 text-center text-red-400">{standing.losses}</td>
							<td class="py-2 px-3 text-center text-text-muted">{standing.draws}</td>
							<td class="py-2 px-3 text-center">{standing.pointsFor}</td>
							<td class="py-2 px-3 text-center">{standing.pointsAgainst}</td>
							<td
								class="py-2 px-3 text-center {standing.pointDiff > 0
									? 'text-completed'
									: standing.pointDiff < 0
										? 'text-red-400'
										: 'text-text-muted'}"
							>
								{standing.pointDiff > 0 ? '+' : ''}{standing.pointDiff}
							</td>
							<td class="py-2 px-3 text-center font-bold">{standing.matchPoints}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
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
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</div>
</div>
