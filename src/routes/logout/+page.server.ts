import { redirect } from '@sveltejs/kit';
import { api, clearSession } from '#lib/server/api.js';
import type { Actions, PageServerLoad } from './$types';

// Logging out is a form POST from the navbar. Visiting /logout directly just goes home.
export const load: PageServerLoad = () => {
	redirect(303, '/');
};

export const actions: Actions = {
	default: async ({ locals, cookies }) => {
		if (locals.token) {
			// Ends the session on the server too, so the old cookie can't be reused.
			await api('/api/auth/logout', { method: 'POST', token: locals.token });
		}
		clearSession(cookies);
		redirect(303, '/');
	}
};
