import { t as error } from "./exports.js";
import { t as dynamic_private_env } from "./config.js";
// .svelte-kit/generated/build/env/private/server.js
var API_URL = dynamic_private_env.API_URL;
// src/lib/server/api.ts
var TIMEOUT_MS = 8e3;
var SOCKET_URL = `${API_URL.replace(/^http/, "ws")}/ws`;
async function api(path, { method = "GET", body, token, timeoutMs = TIMEOUT_MS } = {}) {
	const headers = { Accept: "application/json" };
	if (body !== void 0) headers["Content-Type"] = "application/json";
	if (token) headers.Authorization = `Bearer ${token}`;
	let response;
	try {
		response = await fetch(`${API_URL}${path}`, {
			method,
			headers,
			body: body === void 0 ? void 0 : JSON.stringify(body),
			signal: AbortSignal.timeout(timeoutMs)
		});
	} catch {
		error(503, "The game server is not responding. It may be waking up, so try again in a minute.");
	}
	const data = await response.json().catch(() => ({}));
	return {
		status: response.status,
		ok: response.ok,
		data
	};
}
var SESSION_COOKIE = "session";
function saveSession(cookies, token) {
	cookies.set(SESSION_COOKIE, token, {
		path: "/",
		httpOnly: true,
		sameSite: "lax",
		maxAge: 604800
	});
}
function clearSession(cookies) {
	cookies.delete(SESSION_COOKIE, { path: "/" });
}
function safeRedirect(target, fallback = "/") {
	return target && target.startsWith("/") && !target.startsWith("//") ? target : fallback;
}
export { safeRedirect as a, clearSession as i, SOCKET_URL as n, saveSession as o, api as r, SESSION_COOKIE as t };

//# sourceMappingURL=api.js.map