import { redirect } from '@sveltejs/kit';
import { api, clearSession } from '#lib/server/api.js';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	redirect(303, '/');
};

export const actions: Actions = {
	default: async ({ locals, cookies }) => {
		if (locals.token) {
			await api('/api/auth/logout', { method: 'POST', token: locals.token });
		}
		clearSession(cookies);
		redirect(303, '/');
	}
};
