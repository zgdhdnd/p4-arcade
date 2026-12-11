import { error, fail, redirect } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';
import type { GameLists, GameView } from '#lib/battleship/types.js';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const { ok, status, data } = await api<GameLists>('/api/games', { token: locals.token });
	if (!ok) error(status, data.error ?? 'Could not load the games.');

	return { waiting: data.waiting, mine: data.mine, finished: data.finished };
};

const requireLogin = (locals: App.Locals) => {
	if (!locals.user) redirect(303, '/login?redirectTo=/games/battleship');
	return locals.token;
};

export const actions: Actions = {
	create: async ({ locals }) => {
		const token = requireLogin(locals);
		const { ok, status, data } = await api<{ game: GameView }>('/api/games', { method: 'POST', token });
		if (!ok) return fail(status, { message: data.error ?? 'Could not create a game.' });
		redirect(303, `/games/battleship/${data.game.id}`);
	},

	join: async ({ locals, request }) => {
		const token = requireLogin(locals);
		const gameId = String((await request.formData()).get('gameId') ?? '');
		const { ok, status, data } = await api(`/api/games/${encodeURIComponent(gameId)}/players`, { method: 'POST', token });
		if (!ok) return fail(status, { message: data.error ?? 'Could not join that game.' });
		redirect(303, `/games/battleship/${gameId}`);
	}
};
