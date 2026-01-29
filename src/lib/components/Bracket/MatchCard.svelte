<script lang="ts">
	import StatusBadge from '$lib/components/UI/StatusBadge.svelte';
	import type { Match } from '$lib/server/db';

	interface Props {
		match: Match & {
			team1_name?: string;
			team2_name?: string;
			team1_seed?: number;
			team2_seed?: number;
			winner_name?: string;
			station_name?: string;
		};
		width?: number;
		height?: number;
		onclick?: () => void;
		showStation?: boolean;
	}

	let {
		match,
		width = 180,
		height = 70,
		onclick,
		showStation = false
	}: Props = $props();

	const isComplete = $derived(match.status === 'completed');
	const isLive = $derived(match.status === 'in_progress');
	const isReady = $derived(match.status === 'ready');
</script>

<g class="match-card cursor-pointer" {onclick}>
	<!-- Background -->
	<rect
		{width}
		{height}
		rx="8"
		class="fill-surface stroke-surface-light"
		class:stroke-live={isLive}
		class:stroke-completed={isComplete}
		stroke-width={isLive ? 2 : 1}
	/>

	<!-- Team 1 -->
	<g transform="translate(8, 8)">
		{#if match.team1_name}
			<text
				class="fill-text-primary text-xs"
				class:font-bold={match.winner_id === match.team1_id}
			>
				{#if match.team1_seed}
					<tspan class="fill-text-muted">{match.team1_seed}.</tspan>
				{/if}
				{match.team1_name}
			</text>
		{:else}
			<text class="fill-text-muted text-xs italic">TBD</text>
		{/if}
	</g>

	<!-- Score or Status -->
	{#if isComplete || isLive}
		<text x={width - 30} y="18" class="fill-text-primary text-xs text-right">
			{match.score_team1}
		</text>
	{/if}

	<!-- Divider -->
	<line x1="8" y1={height / 2} x2={width - 8} y2={height / 2} class="stroke-surface-light" />

	<!-- Team 2 -->
	<g transform="translate(8, {height - 12})">
		{#if match.team2_name}
			<text
				class="fill-text-primary text-xs"
				class:font-bold={match.winner_id === match.team2_id}
			>
				{#if match.team2_seed}
					<tspan class="fill-text-muted">{match.team2_seed}.</tspan>
				{/if}
				{match.team2_name}
			</text>
		{:else}
			<text class="fill-text-muted text-xs italic">TBD</text>
		{/if}
	</g>

	<!-- Score -->
	{#if isComplete || isLive}
		<text x={width - 30} y={height - 12} class="fill-text-primary text-xs text-right">
			{match.score_team2}
		</text>
	{/if}

	<!-- Status indicator -->
	{#if isLive}
		<circle cx={width - 12} cy={height / 2} r="4" class="fill-live animate-pulse" />
	{/if}

	<!-- Station -->
	{#if showStation && match.station_name}
		<text x={width / 2} y={height + 14} text-anchor="middle" class="fill-text-muted text-xs">
			{match.station_name}
		</text>
	{/if}
</g>

<style>
	.match-card:hover rect {
		stroke: #6366f1;
	}
</style>
