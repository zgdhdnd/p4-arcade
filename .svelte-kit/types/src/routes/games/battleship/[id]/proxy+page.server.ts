// @ts-nocheck
import { error, fail, redirect } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';
import type { GameView } from '#lib/battleship/types.js';
import type { Actions, PageServerLoad } from './$types';

export const load = async ({ locals, params }: Parameters<PageServerLoad>[0]) => {
	const { ok, status, data } = await api<{ game: GameView }>(`/api/games/${encodeURIComponent(params.id)}`, {
		token: locals.token
	});
	if (!ok) error(status, data.error ?? 'Could not load this game.');

	return { game: data.game };
};

/** Sends one game action to the API and turns any refusal into a message for the page. */
async function send(locals: App.Locals, path: string, body?: unknown) {
	if (!locals.user) redirect(303, '/login');
	const { ok, status, data } = await api(path, { method: 'POST', token: locals.token, body });
	if (!ok) return fail(status, { message: data.error ?? 'That did not work. Please try again.' });
	return { message: null };
}

export const actions = {
	join: ({ locals, params }: import('./$types').RequestEvent) => send(locals, `/api/games/${encodeURIComponent(params.id)}/players`),

	ships: async ({ locals, params, request }: import('./$types').RequestEvent) => {
		let ships: unknown;
		try {
			ships = JSON.parse(String((await request.formData()).get('ships') ?? ''));
		} catch {
			return fail(400, { message: 'Your ship positions could not be read. Please try again.' });
		}
		return send(locals, `/api/games/${encodeURIComponent(params.id)}/ships`, { ships });
	},

	shot: async ({ locals, params, request }: import('./$types').RequestEvent) => {
		// Each square is a submit button whose value is "x,y".
		const [x, y] = String((await request.formData()).get('cell') ?? '').split(',').map(Number);
		return send(locals, `/api/games/${encodeURIComponent(params.id)}/shots`, { x, y });
	}
};
;null as any as Actions;