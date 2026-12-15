// @ts-nocheck
import { redirect } from '@sveltejs/kit';
import { api, clearSession } from '#lib/server/api.js';
import type { Actions, PageServerLoad } from './$types';

export const load = () => {
	redirect(303, '/');
};

export const actions = {
	default: async ({ locals, cookies }: import('./$types').RequestEvent) => {
		if (locals.token) {
			await api('/api/auth/logout', { method: 'POST', token: locals.token });
		}
		clearSession(cookies);
		redirect(303, '/');
	}
};
;null as any as PageServerLoad;;null as any as Actions;