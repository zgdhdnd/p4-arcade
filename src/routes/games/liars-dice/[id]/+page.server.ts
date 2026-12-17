import { error, redirect } from '@sveltejs/kit';
import type { RoomLookup } from '@jakechen/arcade-core';
import { api, SOCKET_URL } from '#lib/server/api.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	const id = params.id.toUpperCase();
	if (id !== params.id) redirect(308, `/games/liars-dice/${encodeURIComponent(id)}`);

	const { ok, status, data } = await api<RoomLookup>(`/api/liars-dice/${encodeURIComponent(id)}`, {
		token: locals.token
	});
	if (!ok) error(status, data.error ?? 'Could not load this room.');

	return {
		id,
		finished: data.status === 'finished' ? data.game : null,
		watchUrl: data.status === 'active' && !data.canJoin ? SOCKET_URL : null
	};
};
