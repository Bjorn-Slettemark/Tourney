import bcrypt from 'bcrypt';
import db, { type Admin } from './db/index.js';

const SALT_ROUNDS = 10;
const SESSION_COOKIE_NAME = 'admin_session';
const SESSION_MAX_AGE = 8 * 60 * 60; // 8 hours in seconds

// In-memory session store (for simplicity in local LAN environment)
// In production, you might want to use a database table
const sessions = new Map<string, { adminId: number; expiresAt: number }>();

export function generateSessionId(): string {
	const bytes = new Uint8Array(32);
	crypto.getRandomValues(bytes);
	return Array.from(bytes)
		.map((b) => b.toString(16).padStart(2, '0'))
		.join('');
}

export async function hashPassword(password: string): Promise<string> {
	return bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
	return bcrypt.compare(password, hash);
}

export function createSession(adminId: number): string {
	const sessionId = generateSessionId();
	const expiresAt = Date.now() + SESSION_MAX_AGE * 1000;
	sessions.set(sessionId, { adminId, expiresAt });
	return sessionId;
}

export function getSession(sessionId: string): { adminId: number } | null {
	const session = sessions.get(sessionId);
	if (!session) return null;

	if (Date.now() > session.expiresAt) {
		sessions.delete(sessionId);
		return null;
	}

	return { adminId: session.adminId };
}

export function deleteSession(sessionId: string): void {
	sessions.delete(sessionId);
}

export function getAdminById(id: number): Admin | null {
	const stmt = db.prepare('SELECT * FROM admins WHERE id = ?');
	return stmt.get(id) as Admin | null;
}

export function getAdminByUsername(username: string): Admin | null {
	const stmt = db.prepare('SELECT * FROM admins WHERE username = ?');
	return stmt.get(username) as Admin | null;
}

export async function authenticateAdmin(
	username: string,
	password: string
): Promise<Admin | null> {
	const admin = getAdminByUsername(username);
	if (!admin) return null;

	const valid = await verifyPassword(password, admin.password_hash);
	if (!valid) return null;

	return admin;
}

export function getSessionCookieName(): string {
	return SESSION_COOKIE_NAME;
}

export function getSessionMaxAge(): number {
	return SESSION_MAX_AGE;
}

// Log admin action for accountability
export function logAdminAction(
	adminId: number,
	action: string,
	entityType?: string,
	entityId?: number,
	oldValue?: unknown,
	newValue?: unknown
): void {
	const stmt = db.prepare(`
		INSERT INTO admin_log (admin_id, action, entity_type, entity_id, old_value, new_value)
		VALUES (?, ?, ?, ?, ?, ?)
	`);
	stmt.run(
		adminId,
		action,
		entityType || null,
		entityId || null,
		oldValue ? JSON.stringify(oldValue) : null,
		newValue ? JSON.stringify(newValue) : null
	);
}
