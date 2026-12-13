import { json } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ locals, params, request }) => {
	const body = await request.json().catch(() => null);
	const { ok, status, data } = await api(`/api/liars-dice/${encodeURIComponent(params.code)}/actions`, {
		method: 'POST',
		token: locals.token,
		body
	});
	return json({ error: ok ? null : (data.error ?? 'That did not work.') }, { status });
};
