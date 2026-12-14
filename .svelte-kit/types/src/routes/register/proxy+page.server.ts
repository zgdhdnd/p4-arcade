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
		const username = String(form.get('username') ?? '');
		const password = String(form.get('password') ?? '');

		const { status, data } = await api<{
			user: User;
			token: string;
			issues?: { field: string; message: string }[];
		}>('/api/auth/signup', { method: 'POST', body: { email, username, password } });

		if (status !== 201) {
			const fieldErrors = Object.fromEntries((data.issues ?? []).map((issue) => [issue.field, issue.message]));
			const message = data.issues?.length ? 'Please fix the fields marked below.' : (data.error ?? 'Could not create the account.');
			return fail(status, { email, username, fieldErrors, message });
		}

		saveSession(cookies, data.token);
		redirect(303, safeRedirect(url.searchParams.get('redirectTo')));
	}
};
;null as any as Actions;