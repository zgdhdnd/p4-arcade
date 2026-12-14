import { a as redirect } from "../../../chunks/exports.js";
import { n as api, r as clearSession } from "../../../chunks/api.js";
// src/routes/logout/+page.server.ts
var load = () => {
	redirect(303, "/");
};
var actions = { default: async ({ locals, cookies }) => {
	if (locals.token) await api("/api/auth/logout", {
		method: "POST",
		token: locals.token
	});
	clearSession(cookies);
	redirect(303, "/");
} };
export { actions, load };

//# sourceMappingURL=_page.server.ts.js.map