import Database from 'better-sqlite3';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Database file location
const DB_PATH = process.env.DATABASE_PATH || join(process.cwd(), 'data', 'tournament.db');

// Create database connection
const db = new Database(DB_PATH);

// Enable foreign keys and WAL mode for better performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Initialize schema
export function initializeDatabase() {
	const schemaPath = join(__dirname, 'schema.sql');
	const schema = readFileSync(schemaPath, 'utf-8');
	db.exec(schema);
}

// Export the database instance
export default db;

// Type definitions for database entities
export interface Admin {
	id: number;
	username: string;
	password_hash: string;
	created_at: string;
}

export interface Game {
	id: number;
	name: string;
	slug: string;
	icon: string | null;
	default_team_size: number;
	supports_teams: boolean;
	description: string | null;
}

export interface Tournament {
	id: number;
	name: string;
	game_id: number;
	format: 'single_elim' | 'double_elim' | 'round_robin' | 'swiss';
	status: 'registration' | 'in_progress' | 'completed' | 'cancelled';
	team_size: number;
	best_of: number;
	max_players: number | null;
	description: string | null;
	rules: string | null;
	scheduled_start: string | null;
	actual_start: string | null;
	completed_at: string | null;
	created_at: string;
}

export interface Player {
	id: number;
	name: string;
	nickname: string;
	created_at: string;
}

export interface Team {
	id: number;
	tournament_id: number;
	name: string;
	seed: number | null;
	created_at: string;
}

export interface TeamMember {
	id: number;
	team_id: number;
	player_id: number;
}

export interface TournamentPlayer {
	id: number;
	tournament_id: number;
	player_id: number;
	team_id: number | null;
	seed: number | null;
	checked_in: boolean;
	registered_at: string;
}

export interface Station {
	id: number;
	name: string;
	location: string | null;
	game_types: string | null; // JSON array
	is_available: boolean;
}

export interface Match {
	id: number;
	tournament_id: number;
	round: number;
	match_number: number;
	bracket_type: 'winners' | 'losers' | 'grand_final';
	team1_id: number | null;
	team2_id: number | null;
	winner_id: number | null;
	score_team1: number;
	score_team2: number;
	result_type: 'pending' | 'normal' | 'bye' | 'forfeit' | 'dq';
	station_id: number | null;
	scheduled_time: string | null;
	status: 'pending' | 'ready' | 'in_progress' | 'completed';
	next_match_id: number | null;
	loser_next_match_id: number | null;
	created_at: string;
	updated_at: string;
}

export interface MatchGame {
	id: number;
	match_id: number;
	game_number: number;
	winner_id: number | null;
	score_team1: number | null;
	score_team2: number | null;
	completed_at: string | null;
}

export interface AdminLog {
	id: number;
	admin_id: number;
	action: string;
	entity_type: string | null;
	entity_id: number | null;
	old_value: string | null;
	new_value: string | null;
	created_at: string;
}
