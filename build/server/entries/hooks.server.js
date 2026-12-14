import { n as api, r as clearSession } from "../chunks/api.js";
// src/hooks.server.ts
var handle = async ({ event, resolve }) => {
	const token = event.cookies.get("session") ?? null;
	event.locals.user = null;
	event.locals.token = null;
	if (token) try {
		const { status, data } = await api("/api/auth/me", { token });
		if (status === 200) {
			event.locals.user = data.user;
			event.locals.token = token;
		} else if (status === 401) clearSession(event.cookies);
	} catch {}
	return resolve(event);
};
export { handle };

//# sourceMappingURL=hooks.server.js.map