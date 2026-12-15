import { json } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';
import type { RequestHandler } from './$types';

const WAKE_MS = 90_000;

export const GET: RequestHandler = async () => {
	const { ok } = await api('/', { timeoutMs: WAKE_MS });
	return json({ ok }, { status: ok ? 200 : 503 });
};
