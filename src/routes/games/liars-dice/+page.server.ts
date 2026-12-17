import { error, fail, redirect } from '@sveltejs/kit';
import type { RoomLists, RoomLookup } from '@jakechen/arcade-core';
import { api } from '#lib/server/api.js';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const { ok, status, data } = await api<RoomLists>('/api/liars-dice', { token: locals.token });
	if (!ok) error(status, data.error ?? 'Could not load the games.');

	return { mine: data.mine, live: data.live, finished: data.finished };
};

const requireLogin = (locals: App.Locals) => {
	if (!locals.user) redirect(303, '/login?redirectTo=/games/liars-dice');
	return locals.token;
};

export const actions: Actions = {
	create: async ({ locals }) => {
		const token = requireLogin(locals);
		const { ok, status, data } = await api<{ id: string }>('/api/liars-dice', { method: 'POST', token });
		if (!ok) return fail(status, { message: data.error ?? 'Could not create a room.', code: '' });
		redirect(303, `/games/liars-dice/${data.id}`);
	},

	join: async ({ locals, request }) => {
		const token = requireLogin(locals);
		const code = String((await request.formData()).get('code') ?? '').trim().toUpperCase();
		if (!code) return fail(400, { message: 'Enter a room code.', code });

		const { ok, status, data } = await api<RoomLookup>(`/api/liars-dice/${encodeURIComponent(code)}`, { token });
		if (!ok) return fail(status, { message: data.error ?? 'Could not join that room.', code });
		redirect(303, `/games/liars-dice/${encodeURIComponent(code)}`);
	}
};
