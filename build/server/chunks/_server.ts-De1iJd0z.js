import { j as json } from './index-wpIsICWW.js';
import { d as db } from './index3-udmEhse4.js';
import { d as deleteTeamsForTournament, f as formTeamsSnakeDraft } from './teams-CSGItPEz.js';
import { l as logAdminAction } from './auth-DzmVDZlz.js';
import 'better-sqlite3';
import 'url';
import 'path';
import 'bcrypt';

function generateSingleElimBracket(tournamentId) {
  const teams = db.prepare(
    `
		SELECT * FROM teams 
		WHERE tournament_id = ? 
		ORDER BY seed ASC, created_at ASC
	`
  ).all(tournamentId);
  if (teams.length < 2) {
    throw new Error("Need at least 2 teams to generate a bracket");
  }
  const rounds = Math.ceil(Math.log2(teams.length));
  const bracketSize = Math.pow(2, rounds);
  bracketSize - teams.length;
  const seedPositions = generateSeedPositions$1(bracketSize);
  const bracketPositions = new Array(bracketSize).fill(null);
  for (let i = 0; i < teams.length; i++) {
    const position = seedPositions[i];
    bracketPositions[position] = teams[i];
  }
  const matches = [];
  let matchNumber = 1;
  const round1Matches = [];
  for (let i = 0; i < bracketSize; i += 2) {
    const team1 = bracketPositions[i];
    const team2 = bracketPositions[i + 1];
    const isBye = !team1 || !team2;
    const byeWinner = team1 || team2;
    round1Matches.push({
      tournament_id: tournamentId,
      round: 1,
      match_number: matchNumber++,
      bracket_type: "winners",
      team1_id: team1?.id || null,
      team2_id: team2?.id || null,
      winner_id: isBye ? byeWinner?.id || null : null,
      score_team1: 0,
      score_team2: 0,
      result_type: isBye ? "bye" : "pending",
      station_id: null,
      scheduled_time: null,
      status: isBye ? "completed" : team1 && team2 ? "ready" : "pending",
      next_match_id: null,
      loser_next_match_id: null
    });
  }
  matches.push(...round1Matches);
  for (let round = 2; round <= rounds; round++) {
    const matchesInRound = bracketSize / Math.pow(2, round);
    for (let i = 0; i < matchesInRound; i++) {
      matches.push({
        tournament_id: tournamentId,
        round,
        match_number: matchNumber++,
        bracket_type: round === rounds ? "grand_final" : "winners",
        team1_id: null,
        team2_id: null,
        winner_id: null,
        score_team1: 0,
        score_team2: 0,
        result_type: "pending",
        station_id: null,
        scheduled_time: null,
        status: "pending",
        next_match_id: null,
        loser_next_match_id: null
      });
    }
  }
  const insertStmt = db.prepare(`
		INSERT INTO matches (
			tournament_id, round, match_number, bracket_type,
			team1_id, team2_id, winner_id, score_team1, score_team2,
			result_type, station_id, scheduled_time, status,
			next_match_id, loser_next_match_id
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
	`);
  const insertedIds = [];
  for (const match of matches) {
    const result = insertStmt.run(
      match.tournament_id,
      match.round,
      match.match_number,
      match.bracket_type,
      match.team1_id,
      match.team2_id,
      match.winner_id,
      match.score_team1,
      match.score_team2,
      match.result_type,
      match.station_id,
      match.scheduled_time,
      match.status,
      match.next_match_id,
      match.loser_next_match_id
    );
    insertedIds.push(result.lastInsertRowid);
  }
  let matchIndex = 0;
  for (let round = 1; round < rounds; round++) {
    const matchesInRound = bracketSize / Math.pow(2, round);
    for (let i = 0; i < matchesInRound; i++) {
      const currentMatchId = insertedIds[matchIndex + i];
      const nextRoundStartIndex = matchIndex + matchesInRound;
      const nextMatchIndex = nextRoundStartIndex + Math.floor(i / 2);
      const nextMatchId = insertedIds[nextMatchIndex];
      db.prepare("UPDATE matches SET next_match_id = ? WHERE id = ?").run(
        nextMatchId,
        currentMatchId
      );
    }
    matchIndex += matchesInRound;
  }
  for (const match of matches) {
    if (match.result_type === "bye" && match.winner_id) {
      const dbMatch = db.prepare(
        "SELECT * FROM matches WHERE tournament_id = ? AND round = ? AND match_number = ?"
      ).get(tournamentId, match.round, match.match_number);
      if (dbMatch.next_match_id) {
        advanceWinnerToNextMatch(dbMatch.id, match.winner_id);
      }
    }
  }
  return db.prepare("SELECT * FROM matches WHERE tournament_id = ? ORDER BY round, match_number").all(tournamentId);
}
function generateSeedPositions$1(bracketSize) {
  if (bracketSize === 2) return [0, 1];
  const positions = [];
  const halfSize = bracketSize / 2;
  const leftPositions = generateSeedPositions$1(halfSize);
  const rightPositions = generateSeedPositions$1(halfSize);
  for (let i = 0; i < halfSize; i++) {
    positions.push(leftPositions[i] * 2);
    positions.push(rightPositions[i] * 2 + 1);
  }
  return positions;
}
function advanceWinnerToNextMatch(matchId, winnerId) {
  const match = db.prepare("SELECT * FROM matches WHERE id = ?").get(matchId);
  if (!match.next_match_id) return;
  const nextMatch = db.prepare("SELECT * FROM matches WHERE id = ?").get(match.next_match_id);
  if (!nextMatch.team1_id) {
    db.prepare("UPDATE matches SET team1_id = ? WHERE id = ?").run(winnerId, match.next_match_id);
  } else if (!nextMatch.team2_id) {
    db.prepare("UPDATE matches SET team2_id = ? WHERE id = ?").run(winnerId, match.next_match_id);
  }
  const updated = db.prepare("SELECT * FROM matches WHERE id = ?").get(match.next_match_id);
  if (updated.team1_id && updated.team2_id) {
    db.prepare("UPDATE matches SET status = 'ready' WHERE id = ?").run(match.next_match_id);
  }
}
function generateDoubleElimBracket(tournamentId) {
  const teams = db.prepare(
    `
		SELECT * FROM teams 
		WHERE tournament_id = ? 
		ORDER BY seed ASC, created_at ASC
	`
  ).all(tournamentId);
  if (teams.length < 2) {
    throw new Error("Need at least 2 teams to generate a bracket");
  }
  const winnersRounds = Math.ceil(Math.log2(teams.length));
  const bracketSize = Math.pow(2, winnersRounds);
  const seedPositions = generateSeedPositions(bracketSize);
  const bracketPositions = new Array(bracketSize).fill(null);
  for (let i = 0; i < teams.length; i++) {
    const position = seedPositions[i];
    bracketPositions[position] = teams[i];
  }
  const insertStmt = db.prepare(`
		INSERT INTO matches (
			tournament_id, round, match_number, bracket_type,
			team1_id, team2_id, winner_id, score_team1, score_team2,
			result_type, station_id, scheduled_time, status,
			next_match_id, loser_next_match_id
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
	`);
  const insertedMatches = [];
  let globalMatchNumber = 1;
  for (let round = 1; round <= winnersRounds; round++) {
    const matchesInRound = bracketSize / Math.pow(2, round);
    for (let i = 0; i < matchesInRound; i++) {
      let team1Id = null;
      let team2Id = null;
      let isBye = false;
      let byeWinnerId = null;
      if (round === 1) {
        const pos1 = i * 2;
        const pos2 = i * 2 + 1;
        team1Id = bracketPositions[pos1]?.id || null;
        team2Id = bracketPositions[pos2]?.id || null;
        isBye = !team1Id || !team2Id;
        byeWinnerId = team1Id || team2Id;
      }
      const result = insertStmt.run(
        tournamentId,
        round,
        globalMatchNumber++,
        "winners",
        team1Id,
        team2Id,
        isBye ? byeWinnerId : null,
        0,
        0,
        isBye ? "bye" : "pending",
        null,
        null,
        isBye ? "completed" : team1Id && team2Id ? "ready" : "pending",
        null,
        null
      );
      insertedMatches.push({
        id: result.lastInsertRowid,
        round,
        bracketType: "winners",
        matchNumber: globalMatchNumber - 1
      });
    }
  }
  const losersRounds = 2 * (winnersRounds - 1);
  for (let round = 1; round <= losersRounds; round++) {
    const matchesInRound = Math.ceil(bracketSize / Math.pow(2, Math.ceil((round + 1) / 2) + 1));
    for (let i = 0; i < matchesInRound; i++) {
      const result = insertStmt.run(
        tournamentId,
        round,
        globalMatchNumber++,
        "losers",
        null,
        null,
        null,
        0,
        0,
        "pending",
        null,
        null,
        "pending",
        null,
        null
      );
      insertedMatches.push({
        id: result.lastInsertRowid,
        round,
        bracketType: "losers",
        matchNumber: globalMatchNumber - 1
      });
    }
  }
  const grandFinalResult = insertStmt.run(
    tournamentId,
    1,
    // Grand final is its own "round"
    globalMatchNumber++,
    "grand_final",
    null,
    null,
    null,
    0,
    0,
    "pending",
    null,
    null,
    "pending",
    null,
    null
  );
  insertedMatches.push({
    id: grandFinalResult.lastInsertRowid,
    round: 1,
    bracketType: "grand_final",
    matchNumber: globalMatchNumber - 1
  });
  const winnersMatches = insertedMatches.filter((m) => m.bracketType === "winners");
  const losersMatches = insertedMatches.filter((m) => m.bracketType === "losers");
  const grandFinal = insertedMatches.find((m) => m.bracketType === "grand_final");
  let winnersIndex = 0;
  for (let round = 1; round < winnersRounds; round++) {
    const matchesInRound = bracketSize / Math.pow(2, round);
    for (let i = 0; i < matchesInRound; i++) {
      const currentMatch = winnersMatches[winnersIndex + i];
      const nextRoundStartIndex = winnersIndex + matchesInRound;
      const nextMatchIndex = nextRoundStartIndex + Math.floor(i / 2);
      const nextMatch = winnersMatches[nextMatchIndex];
      const loserMatchIndex = (round - 1) * 2;
      const loserMatch = losersMatches[loserMatchIndex + Math.floor(i / 2)];
      db.prepare("UPDATE matches SET next_match_id = ?, loser_next_match_id = ? WHERE id = ?").run(
        nextMatch?.id || null,
        loserMatch?.id || null,
        currentMatch.id
      );
    }
    winnersIndex += matchesInRound;
  }
  if (winnersMatches.length > 0 && grandFinal) {
    const finalWinners = winnersMatches[winnersMatches.length - 1];
    db.prepare("UPDATE matches SET next_match_id = ? WHERE id = ?").run(
      grandFinal.id,
      finalWinners.id
    );
  }
  if (losersMatches.length > 0 && grandFinal) {
    const finalLosers = losersMatches[losersMatches.length - 1];
    db.prepare("UPDATE matches SET next_match_id = ? WHERE id = ?").run(
      grandFinal.id,
      finalLosers.id
    );
  }
  for (const match of winnersMatches) {
    const dbMatch = db.prepare("SELECT * FROM matches WHERE id = ?").get(match.id);
    if (dbMatch.result_type === "bye" && dbMatch.winner_id && dbMatch.next_match_id) {
      advanceWinner(dbMatch.id, dbMatch.winner_id);
    }
  }
  return db.prepare("SELECT * FROM matches WHERE tournament_id = ? ORDER BY bracket_type, round, match_number").all(tournamentId);
}
function generateSeedPositions(bracketSize) {
  if (bracketSize === 2) return [0, 1];
  const positions = [];
  const halfSize = bracketSize / 2;
  const leftPositions = generateSeedPositions(halfSize);
  const rightPositions = generateSeedPositions(halfSize);
  for (let i = 0; i < halfSize; i++) {
    positions.push(leftPositions[i] * 2);
    positions.push(rightPositions[i] * 2 + 1);
  }
  return positions;
}
function advanceWinner(matchId, winnerId) {
  const match = db.prepare("SELECT * FROM matches WHERE id = ?").get(matchId);
  if (!match.next_match_id) return;
  const nextMatch = db.prepare("SELECT * FROM matches WHERE id = ?").get(match.next_match_id);
  if (!nextMatch.team1_id) {
    db.prepare("UPDATE matches SET team1_id = ? WHERE id = ?").run(winnerId, match.next_match_id);
  } else if (!nextMatch.team2_id) {
    db.prepare("UPDATE matches SET team2_id = ? WHERE id = ?").run(winnerId, match.next_match_id);
  }
  const updated = db.prepare("SELECT * FROM matches WHERE id = ?").get(match.next_match_id);
  if (updated.team1_id && updated.team2_id) {
    db.prepare("UPDATE matches SET status = 'ready' WHERE id = ?").run(match.next_match_id);
  }
}
function generateRoundRobinBracket(tournamentId) {
  const teams = db.prepare(
    `
		SELECT * FROM teams 
		WHERE tournament_id = ? 
		ORDER BY seed ASC, created_at ASC
	`
  ).all(tournamentId);
  if (teams.length < 2) {
    throw new Error("Need at least 2 teams to generate a bracket");
  }
  const insertStmt = db.prepare(`
		INSERT INTO matches (
			tournament_id, round, match_number, bracket_type,
			team1_id, team2_id, winner_id, score_team1, score_team2,
			result_type, station_id, scheduled_time, status,
			next_match_id, loser_next_match_id
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
	`);
  const teamList = [...teams];
  if (teamList.length % 2 !== 0) {
    teamList.push({ id: -1 });
  }
  const n = teamList.length;
  const rounds = n - 1;
  const matchesPerRound = n / 2;
  let matchNumber = 1;
  for (let round = 1; round <= rounds; round++) {
    for (let match = 0; match < matchesPerRound; match++) {
      const home = match;
      const away = n - 1 - match;
      const team1 = teamList[home];
      const team2 = teamList[away];
      if (team1.id === -1 || team2.id === -1) {
        continue;
      }
      insertStmt.run(
        tournamentId,
        round,
        matchNumber++,
        "round_robin",
        team1.id,
        team2.id,
        null,
        0,
        0,
        "pending",
        null,
        null,
        "ready",
        // All round robin matches start as ready
        null,
        null
      );
    }
    const last = teamList.pop();
    teamList.splice(1, 0, last);
  }
  return db.prepare("SELECT * FROM matches WHERE tournament_id = ? ORDER BY round, match_number").all(tournamentId);
}
function generateSwissRound(tournamentId, roundNumber = 1) {
  const teams = db.prepare(
    `
		SELECT t.*, 
			COALESCE((
				SELECT SUM(CASE WHEN m.winner_id = t.id THEN 1 ELSE 0 END)
				FROM matches m 
				WHERE m.tournament_id = t.tournament_id 
				AND (m.team1_id = t.id OR m.team2_id = t.id)
				AND m.status = 'completed'
			), 0) as score
		FROM teams t
		WHERE t.tournament_id = ?
		ORDER BY score DESC, seed ASC
	`
  ).all(tournamentId);
  if (teams.length < 2) {
    throw new Error("Need at least 2 teams to generate a round");
  }
  const previousMatches = db.prepare(
    `
		SELECT team1_id, team2_id FROM matches 
		WHERE tournament_id = ? AND bracket_type = 'swiss'
	`
  ).all(tournamentId);
  const opponentMap = /* @__PURE__ */ new Map();
  for (const team of teams) {
    opponentMap.set(team.id, /* @__PURE__ */ new Set());
  }
  for (const match of previousMatches) {
    if (match.team1_id && match.team2_id) {
      opponentMap.get(match.team1_id)?.add(match.team2_id);
      opponentMap.get(match.team2_id)?.add(match.team1_id);
    }
  }
  const pairs = [];
  const paired = /* @__PURE__ */ new Set();
  for (const team of teams) {
    if (paired.has(team.id)) continue;
    let bestOpponent = null;
    for (const opponent of teams) {
      if (opponent.id === team.id) continue;
      if (paired.has(opponent.id)) continue;
      if (opponentMap.get(team.id)?.has(opponent.id)) continue;
      if (!bestOpponent || Math.abs(opponent.score - team.score) < Math.abs(bestOpponent.score - team.score)) {
        bestOpponent = opponent;
      }
    }
    if (bestOpponent) {
      pairs.push([team, bestOpponent]);
      paired.add(team.id);
      paired.add(bestOpponent.id);
    }
  }
  const byeTeam = teams.find((t) => !paired.has(t.id));
  const insertStmt = db.prepare(`
		INSERT INTO matches (
			tournament_id, round, match_number, bracket_type,
			team1_id, team2_id, winner_id, score_team1, score_team2,
			result_type, station_id, scheduled_time, status,
			next_match_id, loser_next_match_id
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
	`);
  let matchNumber = 1;
  const existingCount = db.prepare("SELECT COUNT(*) as count FROM matches WHERE tournament_id = ? AND round = ?").get(tournamentId, roundNumber);
  matchNumber = existingCount.count + 1;
  for (const [team1, team2] of pairs) {
    insertStmt.run(
      tournamentId,
      roundNumber,
      matchNumber++,
      "swiss",
      team1.id,
      team2.id,
      null,
      0,
      0,
      "pending",
      null,
      null,
      "ready",
      null,
      null
    );
  }
  if (byeTeam) {
    insertStmt.run(
      tournamentId,
      roundNumber,
      matchNumber++,
      "swiss",
      byeTeam.id,
      null,
      byeTeam.id,
      // Bye team wins by default
      1,
      0,
      "bye",
      null,
      null,
      "completed",
      null,
      null
    );
  }
  return db.prepare("SELECT * FROM matches WHERE tournament_id = ? AND round = ? ORDER BY match_number").all(tournamentId, roundNumber);
}
const POST = async ({ params, request, locals }) => {
  if (!locals.admin) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const tournament = db.prepare("SELECT * FROM tournaments WHERE id = ?").get(params.id);
    if (!tournament) {
      return json({ error: "Tournament not found" }, { status: 404 });
    }
    if (tournament.status !== "registration") {
      return json(
        { error: "Can only generate bracket for tournaments in registration status" },
        { status: 400 }
      );
    }
    const body = await request.json().catch(() => ({}));
    const { useSeeds = false, regenerate = false } = body;
    const existingTeams = db.prepare("SELECT COUNT(*) as count FROM teams WHERE tournament_id = ?").get(params.id);
    if (existingTeams.count > 0 && !regenerate) {
      return json(
        { error: "Teams already exist. Set regenerate=true to recreate." },
        { status: 400 }
      );
    }
    if (regenerate) {
      db.prepare("DELETE FROM matches WHERE tournament_id = ?").run(params.id);
      deleteTeamsForTournament(parseInt(params.id));
    }
    const playerCount = db.prepare("SELECT COUNT(*) as count FROM tournament_players WHERE tournament_id = ?").get(params.id);
    if (playerCount.count < 2) {
      return json({ error: "Need at least 2 players to generate a bracket" }, { status: 400 });
    }
    const teams = formTeamsSnakeDraft({
      tournamentId: parseInt(params.id),
      teamSize: tournament.team_size,
      useSeeds
    });
    let matches;
    switch (tournament.format) {
      case "single_elim":
        matches = generateSingleElimBracket(parseInt(params.id));
        break;
      case "double_elim":
        matches = generateDoubleElimBracket(parseInt(params.id));
        break;
      case "round_robin":
        matches = generateRoundRobinBracket(parseInt(params.id));
        break;
      case "swiss":
        matches = generateSwissRound(parseInt(params.id), 1);
        break;
      default:
        return json({ error: `Unknown format: ${tournament.format}` }, { status: 400 });
    }
    db.prepare(
      "UPDATE tournaments SET status = 'in_progress', actual_start = CURRENT_TIMESTAMP WHERE id = ?"
    ).run(params.id);
    logAdminAction(
      locals.admin.id,
      "generate_bracket",
      "tournament",
      parseInt(params.id),
      { status: "registration" },
      { status: "in_progress", teams: teams.length, matches: matches.length }
    );
    return json({
      success: true,
      teams,
      matches,
      message: `Generated bracket with ${teams.length} teams and ${matches.length} matches`
    });
  } catch (error) {
    console.error("Error generating bracket:", error);
    return json(
      { error: error instanceof Error ? error.message : "Failed to generate bracket" },
      { status: 500 }
    );
  }
};

export { POST };
//# sourceMappingURL=_server.ts-De1iJd0z.js.map
