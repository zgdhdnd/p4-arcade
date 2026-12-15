import type { Handle } from '@sveltejs/kit/hooks';
import { api, clearSession, SESSION_COOKIE } from '#lib/server/api.js';
import type { User } from '#lib/battleship/types.js';

const SESSION_CHECK_MS = 3_000;

export const handle: Handle = async ({ event, resolve }) => {
	const token = event.cookies.get(SESSION_COOKIE) ?? null;
	event.locals.user = null;
	event.locals.token = null;

	if (token && event.url.pathname !== '/wake') {
		try {
			const { status, data } = await api<{ user: User }>('/api/auth/me', { token, timeoutMs: SESSION_CHECK_MS });
			if (status === 200) {
				event.locals.user = data.user;
				event.locals.token = token;
			} else if (status === 401) {
				clearSession(event.cookies);
			}
		} catch {
			event.locals.token = token;
		}
	}

	return resolve(event);
};
