import { json } from "@sveltejs/kit";
import { a as authenticateAdmin, c as createSession, g as getSessionCookieName, b as getSessionMaxAge } from "../../../../../chunks/auth.js";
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
export {
  POST
};
