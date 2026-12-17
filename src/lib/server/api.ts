import { error, type Cookies } from '@sveltejs/kit';
import { API_URL } from '$app/env/private';

const TIMEOUT_MS = 8_000;

export const SOCKET_URL = `${API_URL.replace(/^http/, 'ws')}/ws`;

interface ApiOptions {
	method?: 'GET' | 'POST';
	body?: unknown;
	token?: string | null;
	timeoutMs?: number;
}

export interface ApiResult<T> {
	status: number;
	ok: boolean;
	data: T & { error?: string };
}

export async function api<T = Record<string, unknown>>(
	path: string,
	{ method = 'GET', body, token, timeoutMs = TIMEOUT_MS }: ApiOptions = {}
): Promise<ApiResult<T>> {
	const headers: Record<string, string> = { Accept: 'application/json' };
	if (body !== undefined) headers['Content-Type'] = 'application/json';
	if (token) headers.Authorization = `Bearer ${token}`;

	let response: Response;
	try {
		response = await fetch(`${API_URL}${path}`, {
			method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			signal: AbortSignal.timeout(timeoutMs)
		});
	} catch {
		error(503, 'The game server is not responding. It may be waking up, so try again in a minute.');
	}

	const data = await response.json().catch(() => ({}));
	return { status: response.status, ok: response.ok, data };
}

export const SESSION_COOKIE = 'session';

export function saveSession(cookies: Cookies, token: string) {
	cookies.set(SESSION_COOKIE, token, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		maxAge: 60 * 60 * 24 * 7
	});
}

export function clearSession(cookies: Cookies) {
	cookies.delete(SESSION_COOKIE, { path: '/' });
}

export function safeRedirect(target: string | null, fallback = '/'): string {
	return target && target.startsWith('/') && !target.startsWith('//') ? target : fallback;
}
