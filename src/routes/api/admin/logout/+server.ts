import { json, type RequestHandler } from '@sveltejs/kit';
import { deleteSession, getSessionCookieName } from '$lib/server/auth';

export const POST: RequestHandler = async ({ cookies }) => {
	const sessionId = cookies.get(getSessionCookieName());

	if (sessionId) {
		deleteSession(sessionId);
	}

	cookies.delete(getSessionCookieName(), { path: '/' });

	return json({ success: true });
};
