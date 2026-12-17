import { error, json } from '@sveltejs/kit';
import type { SocketTicket } from '#lib/liars-dice/connection.svelte.js';
import { api, SOCKET_URL } from '#lib/server/api.js';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ locals }) => {
	const { ok, status, data } = await api<{ ticket: string }>('/api/liars-dice/tickets', {
		method: 'POST',
		token: locals.token
	});
	if (!ok) error(status, data.error ?? 'Could not get a ticket.');

	const body: SocketTicket = { ticket: data.ticket, url: SOCKET_URL };
	return json(body);
};
