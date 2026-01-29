import type { Match } from '$lib/server/db';

export interface MatchPosition {
	match: Match & {
		team1_name?: string;
		team2_name?: string;
		team1_seed?: number;
		team2_seed?: number;
		winner_name?: string;
	};
	x: number;
	y: number;
	width: number;
	height: number;
	round: number;
}

export interface BracketLayout {
	positions: MatchPosition[];
	width: number;
	height: number;
	rounds: number;
}

const MATCH_WIDTH = 180;
const MATCH_HEIGHT = 70;
const HORIZONTAL_GAP = 50;
const VERTICAL_GAP = 20;
const PADDING = 20;

/**
 * Calculate positions for single elimination bracket
 */
export function calculateSingleElimLayout(
	matches: (Match & {
		team1_name?: string;
		team2_name?: string;
		team1_seed?: number;
		team2_seed?: number;
		winner_name?: string;
	})[]
): BracketLayout {
	if (matches.length === 0) {
		return { positions: [], width: 0, height: 0, rounds: 0 };
	}

	// Group matches by round
	const roundMatches: Map<number, typeof matches> = new Map();
	let maxRound = 0;

	for (const match of matches) {
		if (!roundMatches.has(match.round)) {
			roundMatches.set(match.round, []);
		}
		roundMatches.get(match.round)!.push(match);
		maxRound = Math.max(maxRound, match.round);
	}

	const positions: MatchPosition[] = [];

	// Calculate positions for each round
	for (let round = 1; round <= maxRound; round++) {
		const roundMatchList = roundMatches.get(round) || [];
		const matchesInRound = roundMatchList.length;

		// Calculate vertical spacing for this round
		// Later rounds have fewer matches but need more spacing
		const totalHeight =
			matchesInRound * MATCH_HEIGHT + (matchesInRound - 1) * VERTICAL_GAP;
		const roundHeight = Math.pow(2, round - 1) * (MATCH_HEIGHT + VERTICAL_GAP) - VERTICAL_GAP;

		const effectiveHeight = Math.max(totalHeight, roundHeight);
		const spacing = matchesInRound > 1 ? effectiveHeight / matchesInRound : 0;

		for (let i = 0; i < matchesInRound; i++) {
			const match = roundMatchList[i];
			const x = PADDING + (round - 1) * (MATCH_WIDTH + HORIZONTAL_GAP);

			// Center matches vertically within their round
			const baseY = PADDING;
			const matchSpacing = spacing || MATCH_HEIGHT + VERTICAL_GAP;
			const roundOffset =
				round > 1 ? (Math.pow(2, round - 1) - 1) * ((MATCH_HEIGHT + VERTICAL_GAP) / 2) : 0;
			const y = baseY + roundOffset + i * matchSpacing * Math.pow(2, round - 1);

			positions.push({
				match,
				x,
				y,
				width: MATCH_WIDTH,
				height: MATCH_HEIGHT,
				round
			});
		}
	}

	// Calculate total dimensions
	const width = PADDING * 2 + maxRound * MATCH_WIDTH + (maxRound - 1) * HORIZONTAL_GAP;
	const maxY = Math.max(...positions.map((p) => p.y + p.height));
	const height = maxY + PADDING;

	return { positions, width, height, rounds: maxRound };
}

/**
 * Generate SVG path for connector between matches
 */
export function getConnectorPath(
	fromPos: MatchPosition,
	toPos: MatchPosition
): string {
	const fromX = fromPos.x + fromPos.width;
	const fromY = fromPos.y + fromPos.height / 2;
	const toX = toPos.x;
	const toY = toPos.y + toPos.height / 2;

	const midX = (fromX + toX) / 2;

	return `M ${fromX} ${fromY} H ${midX} V ${toY} H ${toX}`;
}

/**
 * Get round name for display
 */
export function getRoundName(round: number, totalRounds: number): string {
	const roundsFromEnd = totalRounds - round;

	switch (roundsFromEnd) {
		case 0:
			return 'Final';
		case 1:
			return 'Semi-Final';
		case 2:
			return 'Quarter-Final';
		default:
			return `Round ${round}`;
	}
}
