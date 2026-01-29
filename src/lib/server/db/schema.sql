-- Tournament Bracket System Database Schema

-- Admins table for authentication
CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Games that can be played in tournaments
CREATE TABLE IF NOT EXISTS games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    icon TEXT,
    default_team_size INTEGER DEFAULT 1,
    supports_teams BOOLEAN DEFAULT FALSE,
    description TEXT
);

-- Tournaments
CREATE TABLE IF NOT EXISTS tournaments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    game_id INTEGER REFERENCES games(id),
    format TEXT NOT NULL, -- 'single_elim', 'double_elim', 'round_robin', 'swiss'
    status TEXT DEFAULT 'registration', -- 'registration', 'in_progress', 'completed', 'cancelled'
    team_size INTEGER DEFAULT 1,
    best_of INTEGER DEFAULT 1,
    max_players INTEGER,
    description TEXT,
    rules TEXT,
    scheduled_start DATETIME,
    actual_start DATETIME,
    completed_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Players (global registry)
CREATE TABLE IF NOT EXISTS players (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    nickname TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(name, nickname)
);

-- Teams within a tournament
CREATE TABLE IF NOT EXISTS teams (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tournament_id INTEGER REFERENCES tournaments(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    seed INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Team members (junction table)
CREATE TABLE IF NOT EXISTS team_members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    team_id INTEGER REFERENCES teams(id) ON DELETE CASCADE,
    player_id INTEGER REFERENCES players(id) ON DELETE CASCADE,
    UNIQUE(team_id, player_id)
);

-- Tournament players (registration and seeding)
CREATE TABLE IF NOT EXISTS tournament_players (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tournament_id INTEGER REFERENCES tournaments(id) ON DELETE CASCADE,
    player_id INTEGER REFERENCES players(id) ON DELETE CASCADE,
    team_id INTEGER REFERENCES teams(id) ON DELETE SET NULL,
    seed INTEGER,
    checked_in BOOLEAN DEFAULT FALSE,
    registered_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(tournament_id, player_id)
);

-- Gaming stations
CREATE TABLE IF NOT EXISTS stations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    location TEXT,
    game_types TEXT, -- JSON array of compatible game slugs
    is_available BOOLEAN DEFAULT TRUE
);

-- Matches within a tournament
CREATE TABLE IF NOT EXISTS matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tournament_id INTEGER REFERENCES tournaments(id) ON DELETE CASCADE,
    round INTEGER NOT NULL,
    match_number INTEGER NOT NULL,
    bracket_type TEXT DEFAULT 'winners', -- 'winners', 'losers', 'grand_final'
    team1_id INTEGER REFERENCES teams(id),
    team2_id INTEGER REFERENCES teams(id),
    winner_id INTEGER REFERENCES teams(id),
    score_team1 INTEGER DEFAULT 0,
    score_team2 INTEGER DEFAULT 0,
    result_type TEXT DEFAULT 'pending', -- 'pending', 'normal', 'bye', 'forfeit', 'dq'
    station_id INTEGER REFERENCES stations(id),
    scheduled_time DATETIME,
    status TEXT DEFAULT 'pending', -- 'pending', 'ready', 'in_progress', 'completed'
    next_match_id INTEGER REFERENCES matches(id),
    loser_next_match_id INTEGER REFERENCES matches(id), -- For double elim
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Individual games within a match (for Best-of-N)
CREATE TABLE IF NOT EXISTS match_games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    match_id INTEGER REFERENCES matches(id) ON DELETE CASCADE,
    game_number INTEGER NOT NULL,
    winner_id INTEGER REFERENCES teams(id),
    score_team1 INTEGER,
    score_team2 INTEGER,
    completed_at DATETIME,
    UNIQUE(match_id, game_number)
);

-- Admin action log for accountability
CREATE TABLE IF NOT EXISTS admin_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    admin_id INTEGER REFERENCES admins(id),
    action TEXT NOT NULL, -- 'update_score', 'add_player', 'remove_player', etc.
    entity_type TEXT, -- 'match', 'tournament', 'player', 'team'
    entity_id INTEGER,
    old_value TEXT, -- JSON of previous state
    new_value TEXT, -- JSON of new state
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_tournaments_status ON tournaments(status);
CREATE INDEX IF NOT EXISTS idx_tournaments_game_id ON tournaments(game_id);
CREATE INDEX IF NOT EXISTS idx_matches_tournament_id ON matches(tournament_id);
CREATE INDEX IF NOT EXISTS idx_matches_status ON matches(status);
CREATE INDEX IF NOT EXISTS idx_tournament_players_tournament_id ON tournament_players(tournament_id);
CREATE INDEX IF NOT EXISTS idx_tournament_players_player_id ON tournament_players(player_id);
CREATE INDEX IF NOT EXISTS idx_teams_tournament_id ON teams(tournament_id);
CREATE INDEX IF NOT EXISTS idx_team_members_team_id ON team_members(team_id);
CREATE INDEX IF NOT EXISTS idx_team_members_player_id ON team_members(player_id);
