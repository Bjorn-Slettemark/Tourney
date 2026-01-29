import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, url }) => {
	// Allow access to login page without authentication
	if (url.pathname === '/admin/login') {
		return { admin: null };
	}

	// Redirect to login if not authenticated
	if (!locals.admin) {
		throw redirect(302, '/admin/login');
	}

	return {
		admin: locals.admin
	};
};
