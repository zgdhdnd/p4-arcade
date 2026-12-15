import { n as api, r as clearSession } from "../chunks/api.js";
// src/hooks.server.ts
var SESSION_CHECK_MS = 3e3;
var handle = async ({ event, resolve }) => {
	const token = event.cookies.get("session") ?? null;
	event.locals.user = null;
	event.locals.token = null;
	if (token && event.url.pathname !== "/wake") try {
		const { status, data } = await api("/api/auth/me", {
			token,
			timeoutMs: SESSION_CHECK_MS
		});
		if (status === 200) {
			event.locals.user = data.user;
			event.locals.token = token;
		} else if (status === 401) clearSession(event.cookies);
	} catch {
		event.locals.token = token;
	}
	return resolve(event);
};
export { handle };

//# sourceMappingURL=hooks.server.js.map