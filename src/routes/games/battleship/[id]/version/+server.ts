import { error, json } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';
import type { GameView } from '#lib/battleship/types.js';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ locals, params }) => {
	const { ok, status, data } = await api<{ game: GameView }>(`/api/games/${encodeURIComponent(params.id)}`, {
		token: locals.token
	});
	if (!ok) error(status, data.error ?? 'Could not check the game.');

	return json({ version: data.game.version });
};
