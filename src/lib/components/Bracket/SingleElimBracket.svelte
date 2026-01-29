<script lang="ts">
	import { calculateSingleElimLayout, getConnectorPath, getRoundName } from '$lib/utils/bracketLayout';
	import MatchCard from './MatchCard.svelte';
	import type { Match } from '$lib/server/db';

	interface Props {
		matches: (Match & {
			team1_name?: string;
			team2_name?: string;
			team1_seed?: number;
			team2_seed?: number;
			winner_name?: string;
			station_name?: string;
		})[];
		onMatchClick?: (match: Match) => void;
		showStations?: boolean;
	}

	let { matches, onMatchClick, showStations = false }: Props = $props();

	const layout = $derived(calculateSingleElimLayout(matches));

	// Build next match lookup for connectors
	const nextMatchPositions = $derived(() => {
		const lookup = new Map<number, (typeof layout.positions)[0]>();
		for (const pos of layout.positions) {
			lookup.set(pos.match.id, pos);
		}
		return lookup;
	});
</script>

{#if matches.length === 0}
	<div class="text-center py-12 text-text-muted">
		<p>No bracket generated yet</p>
	</div>
{:else}
	<div class="overflow-auto">
		<svg
			width={layout.width}
			height={layout.height + 40}
			class="min-w-full"
		>
			<!-- Round headers -->
			{#each Array.from({ length: layout.rounds }, (_, i) => i + 1) as round}
				<text
					x={20 + (round - 1) * 230 + 90}
					y="16"
					text-anchor="middle"
					class="fill-text-muted text-sm font-medium"
				>
					{getRoundName(round, layout.rounds)}
				</text>
			{/each}

			<g transform="translate(0, 30)">
				<!-- Connectors -->
				{#each layout.positions as pos}
					{#if pos.match.next_match_id}
						{@const nextPos = nextMatchPositions().get(pos.match.next_match_id)}
						{#if nextPos}
							<path
								d={getConnectorPath(pos, nextPos)}
								fill="none"
								class="stroke-surface-light"
								stroke-width="2"
							/>
						{/if}
					{/if}
				{/each}

				<!-- Match cards -->
				{#each layout.positions as pos}
					<g transform="translate({pos.x}, {pos.y})">
						<MatchCard
							match={pos.match}
							width={pos.width}
							height={pos.height}
							onclick={() => onMatchClick?.(pos.match)}
							showStation={showStations}
						/>
					</g>
				{/each}
			</g>
		</svg>
	</div>
{/if}
