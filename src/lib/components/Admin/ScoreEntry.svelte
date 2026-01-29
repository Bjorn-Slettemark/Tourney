<script lang="ts">
	import Button from '$lib/components/UI/Button.svelte';
	import Modal from '$lib/components/UI/Modal.svelte';
	import Select from '$lib/components/UI/Select.svelte';
	import type { Match } from '$lib/server/db';

	interface Props {
		match: Match & {
			team1_name?: string;
			team2_name?: string;
			station_name?: string;
		};
		bestOf: number;
		open?: boolean;
		onclose?: () => void;
		onsave?: (data: SaveData) => void;
	}

	interface SaveData {
		winner_id: number;
		score_team1: number;
		score_team2: number;
		result_type: string;
	}

	let { match, bestOf, open = $bindable(false), onclose, onsave }: Props = $props();

	let score_team1 = $state(match.score_team1);
	let score_team2 = $state(match.score_team2);
	let result_type = $state(match.result_type || 'normal');
	let loading = $state(false);

	const maxWins = $derived(Math.ceil(bestOf / 2));

	const winner_id = $derived.by(() => {
		if (result_type === 'forfeit' || result_type === 'dq') {
			// For forfeit/DQ, lower score wins (opponent gets the win)
			return score_team1 >= score_team2 ? match.team1_id : match.team2_id;
		}
		if (score_team1 >= maxWins) return match.team1_id;
		if (score_team2 >= maxWins) return match.team2_id;
		return null;
	});

	const canComplete = $derived(
		(winner_id !== null || result_type === 'bye') &&
			match.team1_id &&
			match.team2_id
	);

	function incrementScore(team: 1 | 2) {
		if (team === 1 && score_team1 < maxWins) {
			score_team1++;
		} else if (team === 2 && score_team2 < maxWins) {
			score_team2++;
		}
	}

	function decrementScore(team: 1 | 2) {
		if (team === 1 && score_team1 > 0) {
			score_team1--;
		} else if (team === 2 && score_team2 > 0) {
			score_team2--;
		}
	}

	async function handleSave() {
		if (!canComplete || !winner_id) return;

		loading = true;
		try {
			onsave?.({
				winner_id,
				score_team1,
				score_team2,
				result_type
			});
		} finally {
			loading = false;
		}
	}

	function handleClose() {
		open = false;
		onclose?.();
	}

	// Reset state when match changes
	$effect(() => {
		if (match) {
			score_team1 = match.score_team1;
			score_team2 = match.score_team2;
			result_type = match.result_type || 'normal';
		}
	});
</script>

<Modal bind:open title="Match #{match.match_number} - Score Entry" {onclose}>
	<div class="space-y-6">
		<!-- Match info -->
		<div class="text-center text-sm text-text-muted">
			Round {match.round} • Best of {bestOf}
			{#if match.station_name}
				• Station: {match.station_name}
			{/if}
		</div>

		<!-- Score entry -->
		<div class="flex items-center justify-center gap-8">
			<!-- Team 1 -->
			<div class="text-center">
				<div class="text-lg font-medium mb-2">{match.team1_name || 'TBD'}</div>
				<div class="flex items-center gap-2">
					<button
						onclick={() => decrementScore(1)}
						class="w-10 h-10 rounded-lg bg-surface-light hover:bg-surface text-xl"
						disabled={score_team1 <= 0}
					>
						-
					</button>
					<div
						class="w-16 h-16 flex items-center justify-center text-3xl font-bold bg-background rounded-lg"
						class:text-completed={winner_id === match.team1_id}
					>
						{score_team1}
					</div>
					<button
						onclick={() => incrementScore(1)}
						class="w-10 h-10 rounded-lg bg-surface-light hover:bg-surface text-xl"
						disabled={score_team1 >= maxWins}
					>
						+
					</button>
				</div>
			</div>

			<!-- VS -->
			<div class="text-2xl text-text-muted font-bold">VS</div>

			<!-- Team 2 -->
			<div class="text-center">
				<div class="text-lg font-medium mb-2">{match.team2_name || 'TBD'}</div>
				<div class="flex items-center gap-2">
					<button
						onclick={() => decrementScore(2)}
						class="w-10 h-10 rounded-lg bg-surface-light hover:bg-surface text-xl"
						disabled={score_team2 <= 0}
					>
						-
					</button>
					<div
						class="w-16 h-16 flex items-center justify-center text-3xl font-bold bg-background rounded-lg"
						class:text-completed={winner_id === match.team2_id}
					>
						{score_team2}
					</div>
					<button
						onclick={() => incrementScore(2)}
						class="w-10 h-10 rounded-lg bg-surface-light hover:bg-surface text-xl"
						disabled={score_team2 >= maxWins}
					>
						+
					</button>
				</div>
			</div>
		</div>

		<!-- Series score indicator -->
		<div class="text-center text-text-muted">
			Series: {score_team1} - {score_team2}
			{#if winner_id}
				<span class="text-completed ml-2">
					Winner: {winner_id === match.team1_id ? match.team1_name : match.team2_name}
				</span>
			{/if}
		</div>

		<!-- Result type -->
		<Select label="Result Type" bind:value={result_type}>
			<option value="normal">Normal</option>
			<option value="forfeit">Forfeit</option>
			<option value="dq">Disqualification</option>
		</Select>

		<!-- Actions -->
		<div class="flex justify-end gap-3 pt-4 border-t border-surface-light">
			<Button variant="secondary" onclick={handleClose}>Cancel</Button>
			<Button
				variant="success"
				onclick={handleSave}
				disabled={!canComplete}
				{loading}
			>
				Complete Match
			</Button>
		</div>
	</div>
</Modal>
