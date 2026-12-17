import { a as redirect, n as fail } from "../../../chunks/exports.js";
import { a as safeRedirect, o as saveSession, r as api } from "../../../chunks/api.js";
// src/routes/login/+page.server.ts
var load = ({ locals, url }) => {
	if (locals.user) redirect(303, safeRedirect(url.searchParams.get("redirectTo")));
};
var actions = { default: async ({ request, cookies, url }) => {
	const form = await request.formData();
	const email = String(form.get("email") ?? "");
	const password = String(form.get("password") ?? "");
	const { status, data } = await api("/api/auth/login", {
		method: "POST",
		body: {
			email,
			password
		}
	});
	if (status !== 200) return fail(status, {
		email,
		message: data.error ?? "Could not log in."
	});
	saveSession(cookies, data.token);
	redirect(303, safeRedirect(url.searchParams.get("redirectTo")));
} };
export { actions, load };

//# sourceMappingURL=_page.server.ts.js.map