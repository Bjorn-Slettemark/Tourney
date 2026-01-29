import { json } from "@sveltejs/kit";
import { g as getSessionCookieName, d as deleteSession } from "../../../../../chunks/auth.js";
const POST = async ({ cookies }) => {
  const sessionId = cookies.get(getSessionCookieName());
  if (sessionId) {
    deleteSession(sessionId);
  }
  cookies.delete(getSessionCookieName(), { path: "/" });
  return json({ success: true });
};
export {
  POST
};
