import { g as getSessionCookieName, a as getSession, b as getAdminById } from './auth-DzmVDZlz.js';
import 'bcrypt';
import './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const handle = async ({ event, resolve }) => {
  const sessionId = event.cookies.get(getSessionCookieName());
  if (sessionId) {
    const session = getSession(sessionId);
    if (session) {
      const admin = getAdminById(session.adminId);
      if (admin) {
        event.locals.admin = {
          id: admin.id,
          username: admin.username
        };
      }
    }
  }
  return resolve(event);
};

export { handle };
//# sourceMappingURL=hooks.server-DW5fpaib.js.map
