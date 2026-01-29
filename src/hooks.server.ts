import type { Handle } from '@sveltejs/kit';
import { getSession, getAdminById, getSessionCookieName } from '$lib/server/auth';

export const handle: Handle = async ({ event, resolve }) => {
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
