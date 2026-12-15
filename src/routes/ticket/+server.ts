import { error, json } from '@sveltejs/kit';
import { API_URL } from '$app/env/private';
import type { SocketTicket } from '#lib/liars-dice/connection.svelte.js';
import { api } from '#lib/server/api.js';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ locals }) => {
	const { ok, status, data } = await api<{ ticket: string }>('/api/liars-dice/tickets', {
		method: 'POST',
		token: locals.token
	});
	if (!ok) error(status, data.error ?? 'Could not get a ticket.');

	const body: SocketTicket = { ticket: data.ticket, url: `${API_URL.replace(/^http/, 'ws')}/ws` };
	return json(body);
};
