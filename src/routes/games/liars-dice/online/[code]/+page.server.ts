import { error, redirect } from '@sveltejs/kit';
import type { RoomView } from '#lib/liars-dice/types.js';
import { api } from '#lib/server/api.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	if (!locals.user) redirect(303, `/login?redirectTo=/games/liars-dice/online/${encodeURIComponent(params.code)}`);
	const { ok, status, data } = await api<{ room: RoomView }>(`/api/liars-dice/${encodeURIComponent(params.code)}`, {
		token: locals.token
	});
	if (!ok) error(status, data.error ?? 'Could not load this room.');
	return { room: data.room };
};
