import { j as json } from './index-wpIsICWW.js';
import { c as authenticateAdmin, d as createSession, g as getSessionCookieName, e as getSessionMaxAge } from './auth-DzmVDZlz.js';
import 'bcrypt';
import './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const POST = async ({ request, cookies }) => {
  try {
    const { username, password } = await request.json();
    if (!username || !password) {
      return json({ error: "Username and password are required" }, { status: 400 });
    }
    const admin = await authenticateAdmin(username, password);
    if (!admin) {
      return json({ error: "Invalid username or password" }, { status: 401 });
    }
    const sessionId = createSession(admin.id);
    cookies.set(getSessionCookieName(), sessionId, {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      maxAge: getSessionMaxAge()
    });
    return json({
      success: true,
      admin: {
        id: admin.id,
        username: admin.username
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    return json({ error: "An error occurred during login" }, { status: 500 });
  }
};

export { POST };
//# sourceMappingURL=_server.ts-BPgcEOR_.js.map
