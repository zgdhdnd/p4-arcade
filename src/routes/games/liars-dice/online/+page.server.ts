import { error, fail, redirect } from '@sveltejs/kit';
import type { RoomView } from '#lib/liars-dice/types.js';
import { api } from '#lib/server/api.js';
import type { Actions, PageServerLoad } from './$types';

const LOBBY = '/games/liars-dice/online';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) return { rooms: [] };
	const { ok, status, data } = await api<{ rooms: RoomView[] }>('/api/liars-dice', { token: locals.token });
	if (!ok) error(status, data.error ?? 'Could not load your rooms.');
	return { rooms: data.rooms };
};

export const actions: Actions = {
	create: async ({ locals }) => {
		if (!locals.user) redirect(303, `/login?redirectTo=${LOBBY}`);
		const { ok, status, data } = await api<{ room: RoomView }>('/api/liars-dice', { method: 'POST', token: locals.token });
		if (!ok) return fail(status, { message: data.error ?? 'Could not make a room.' });
		redirect(303, `${LOBBY}/${data.room.code}`);
	},

	join: async ({ locals, request }) => {
		if (!locals.user) redirect(303, `/login?redirectTo=${LOBBY}`);
		const code = String((await request.formData()).get('code') ?? '').trim();
		if (!code) return fail(400, { message: 'Type a room code first.' });
		const { ok, status, data } = await api<{ room: RoomView }>(`/api/liars-dice/${encodeURIComponent(code)}/players`, {
			method: 'POST',
			token: locals.token
		});
		if (!ok) return fail(status, { message: status === 400 ? 'A room code has 6 letters or numbers.' : data.error });
		redirect(303, `${LOBBY}/${data.room.code}`);
	}
};
