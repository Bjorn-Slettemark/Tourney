// @ts-nocheck
import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load = async ({ locals, url }: Parameters<LayoutServerLoad>[0]) => {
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
