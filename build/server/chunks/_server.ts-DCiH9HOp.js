import { j as json } from './index-wpIsICWW.js';
import { g as getSessionCookieName, f as deleteSession } from './auth-DzmVDZlz.js';
import 'bcrypt';
import './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const POST = async ({ cookies }) => {
  const sessionId = cookies.get(getSessionCookieName());
  if (sessionId) {
    deleteSession(sessionId);
  }
  cookies.delete(getSessionCookieName(), { path: "/" });
  return json({ success: true });
};

export { POST };
//# sourceMappingURL=_server.ts-DCiH9HOp.js.map
