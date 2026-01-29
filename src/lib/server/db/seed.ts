import { mkdirSync } from 'fs';
import { dirname } from 'path';
import db, { initializeDatabase } from './index.js';
import bcrypt from 'bcrypt';

// Ensure data directory exists
const dbPath = process.env.DATABASE_PATH || 'data/tournament.db';
mkdirSync(dirname(dbPath), { recursive: true });

// Initialize database schema
initializeDatabase();

console.log('Database initialized successfully!');

// Seed games (SQLite uses 0/1 for booleans)
const games = [
	{
		name: 'Mario Kart',
		slug: 'mario-kart',
		default_team_size: 1,
		supports_teams: 0,
		description: 'Nintendo racing game'
	},
	{
		name: 'Counter-Strike 2',
		slug: 'cs2',
		default_team_size: 5,
		supports_teams: 1,
		description: 'Tactical FPS'
	},
	{
		name: 'Super Smash Bros',
		slug: 'smash-bros',
		default_team_size: 1,
		supports_teams: 0,
		description: 'Nintendo fighting game'
	},
	{
		name: 'FIFA',
		slug: 'fifa',
		default_team_size: 1,
		supports_teams: 1,
		description: 'Football/Soccer simulation'
	},
	{
		name: 'Chess',
		slug: 'chess',
		default_team_size: 1,
		supports_teams: 0,
		description: 'Classic strategy board game'
	}
];

const insertGame = db.prepare(`
    INSERT OR IGNORE INTO games (name, slug, default_team_size, supports_teams, description)
    VALUES (@name, @slug, @default_team_size, @supports_teams, @description)
`);

for (const game of games) {
	insertGame.run(game);
}
console.log(`Seeded ${games.length} games`);

// Create default admin account
const defaultAdminPassword = 'admin123'; // Change this in production!
const passwordHash = bcrypt.hashSync(defaultAdminPassword, 10);

const insertAdmin = db.prepare(`
    INSERT OR IGNORE INTO admins (username, password_hash)
    VALUES (@username, @password_hash)
`);

insertAdmin.run({ username: 'admin', password_hash: passwordHash });
console.log('Created default admin account (username: admin, password: admin123)');

console.log('\nDatabase seeding completed!');
