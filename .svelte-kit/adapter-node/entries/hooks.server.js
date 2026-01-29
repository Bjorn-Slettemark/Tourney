import { g as getSessionCookieName, e as getSession, f as getAdminById } from "../chunks/auth.js";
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
export {
  handle
};
