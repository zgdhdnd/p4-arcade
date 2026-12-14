// @ts-nocheck
import { fail, redirect } from '@sveltejs/kit';
import { api, safeRedirect, saveSession } from '#lib/server/api.js';
import type { User } from '#lib/battleship/types.js';
import type { Actions, PageServerLoad } from './$types';

export const load = ({ locals, url }: Parameters<PageServerLoad>[0]) => {
	if (locals.user) redirect(303, safeRedirect(url.searchParams.get('redirectTo')));
};

export const actions = {
	default: async ({ request, cookies, url }: import('./$types').RequestEvent) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '');
		const password = String(form.get('password') ?? '');

		const { status, data } = await api<{ user: User; token: string }>('/api/auth/login', {
			method: 'POST',
			body: { email, password }
		});
		if (status !== 200) {
			return fail(status, { email, message: data.error ?? 'Could not log in.' });
		}

		saveSession(cookies, data.token);
		redirect(303, safeRedirect(url.searchParams.get('redirectTo')));
	}
};
;null as any as Actions;