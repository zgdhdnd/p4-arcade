import { error, json } from '@sveltejs/kit';
import type { RoomView } from '#lib/liars-dice/types.js';
import { api } from '#lib/server/api.js';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ locals, params }) => {
	const { ok, status, data } = await api<{ room: RoomView }>(`/api/liars-dice/${encodeURIComponent(params.code)}`, {
		token: locals.token
	});
	if (!ok) error(status, data.error ?? 'Could not check the room.');
	return json({ version: data.room.version });
};
