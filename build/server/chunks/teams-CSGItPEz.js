import { d as db } from './index3-udmEhse4.js';

function formTeamsSnakeDraft(options) {
  const { tournamentId, teamSize, useSeeds = false } = options;
  const players = db.prepare(
    `
		SELECT tp.*, p.name, p.nickname
		FROM tournament_players tp
		JOIN players p ON tp.player_id = p.id
		WHERE tp.tournament_id = ?
		ORDER BY ${useSeeds ? "tp.seed ASC NULLS LAST," : ""} tp.registered_at ASC
	`
  ).all(tournamentId);
  if (players.length === 0) {
    throw new Error("No players registered for this tournament");
  }
  if (teamSize === 1) {
    return createSoloTeams(tournamentId, players);
  }
  const numTeams = Math.ceil(players.length / teamSize);
  const teamPlayers = Array.from(
    { length: numTeams },
    () => []
  );
  let direction = 1;
  let teamIndex = 0;
  for (const player of players) {
    teamPlayers[teamIndex].push(player);
    if (teamIndex === numTeams - 1 && direction === 1) {
      direction = -1;
    } else if (teamIndex === 0 && direction === -1) {
      direction = 1;
    } else {
      teamIndex += direction;
    }
  }
  const teams = [];
  const insertTeam = db.prepare(
    "INSERT INTO teams (tournament_id, name, seed) VALUES (?, ?, ?)"
  );
  const insertMember = db.prepare(
    "INSERT INTO team_members (team_id, player_id) VALUES (?, ?)"
  );
  const updateTournamentPlayer = db.prepare(
    "UPDATE tournament_players SET team_id = ? WHERE tournament_id = ? AND player_id = ?"
  );
  for (let i = 0; i < teamPlayers.length; i++) {
    const members = teamPlayers[i];
    if (members.length === 0) continue;
    const teamName = members.length === 1 ? members[0].nickname : `Team ${String.fromCharCode(65 + i)}`;
    const result = insertTeam.run(tournamentId, teamName, i + 1);
    const teamId = result.lastInsertRowid;
    for (const member of members) {
      insertMember.run(teamId, member.player_id);
      updateTournamentPlayer.run(teamId, tournamentId, member.player_id);
    }
    const team = db.prepare("SELECT * FROM teams WHERE id = ?").get(teamId);
    teams.push(team);
  }
  return teams;
}
function createSoloTeams(tournamentId, players) {
  const teams = [];
  const insertTeam = db.prepare(
    "INSERT INTO teams (tournament_id, name, seed) VALUES (?, ?, ?)"
  );
  const insertMember = db.prepare(
    "INSERT INTO team_members (team_id, player_id) VALUES (?, ?)"
  );
  const updateTournamentPlayer = db.prepare(
    "UPDATE tournament_players SET team_id = ? WHERE tournament_id = ? AND player_id = ?"
  );
  for (let i = 0; i < players.length; i++) {
    const player = players[i];
    const seed = player.seed || i + 1;
    const result = insertTeam.run(tournamentId, player.nickname, seed);
    const teamId = result.lastInsertRowid;
    insertMember.run(teamId, player.player_id);
    updateTournamentPlayer.run(teamId, tournamentId, player.player_id);
    const team = db.prepare("SELECT * FROM teams WHERE id = ?").get(teamId);
    teams.push(team);
  }
  return teams;
}
function deleteTeamsForTournament(tournamentId) {
  db.prepare("UPDATE tournament_players SET team_id = NULL WHERE tournament_id = ?").run(
    tournamentId
  );
  db.prepare("DELETE FROM teams WHERE tournament_id = ?").run(tournamentId);
}

export { deleteTeamsForTournament as d, formTeamsSnakeDraft as f };
//# sourceMappingURL=teams-CSGItPEz.js.map
