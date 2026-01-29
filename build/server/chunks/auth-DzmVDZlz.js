import bcrypt from 'bcrypt';
import { d as db } from './index3-udmEhse4.js';

const SESSION_COOKIE_NAME = "admin_session";
const SESSION_MAX_AGE = 8 * 60 * 60;
const sessions = /* @__PURE__ */ new Map();
function generateSessionId() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}
function createSession(adminId) {
  const sessionId = generateSessionId();
  const expiresAt = Date.now() + SESSION_MAX_AGE * 1e3;
  sessions.set(sessionId, { adminId, expiresAt });
  return sessionId;
}
function getSession(sessionId) {
  const session = sessions.get(sessionId);
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    sessions.delete(sessionId);
    return null;
  }
  return { adminId: session.adminId };
}
function deleteSession(sessionId) {
  sessions.delete(sessionId);
}
function getAdminById(id) {
  const stmt = db.prepare("SELECT * FROM admins WHERE id = ?");
  return stmt.get(id);
}
function getAdminByUsername(username) {
  const stmt = db.prepare("SELECT * FROM admins WHERE username = ?");
  return stmt.get(username);
}
async function authenticateAdmin(username, password) {
  const admin = getAdminByUsername(username);
  if (!admin) return null;
  const valid = await verifyPassword(password, admin.password_hash);
  if (!valid) return null;
  return admin;
}
function getSessionCookieName() {
  return SESSION_COOKIE_NAME;
}
function getSessionMaxAge() {
  return SESSION_MAX_AGE;
}
function logAdminAction(adminId, action, entityType, entityId, oldValue, newValue) {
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

export { getSession as a, getAdminById as b, authenticateAdmin as c, createSession as d, getSessionMaxAge as e, deleteSession as f, getSessionCookieName as g, logAdminAction as l };
//# sourceMappingURL=auth-DzmVDZlz.js.map
