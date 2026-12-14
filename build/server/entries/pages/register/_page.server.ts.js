import { a as redirect, n as fail } from "../../../chunks/exports.js";
import { a as saveSession, i as safeRedirect, n as api } from "../../../chunks/api.js";
// src/routes/register/+page.server.ts
var load = ({ locals, url }) => {
	if (locals.user) redirect(303, safeRedirect(url.searchParams.get("redirectTo")));
};
var actions = { default: async ({ request, cookies, url }) => {
	const form = await request.formData();
	const email = String(form.get("email") ?? "");
	const username = String(form.get("username") ?? "");
	const password = String(form.get("password") ?? "");
	const { status, data } = await api("/api/auth/signup", {
		method: "POST",
		body: {
			email,
			username,
			password
		}
	});
	if (status !== 201) {
		const fieldErrors = Object.fromEntries((data.issues ?? []).map((issue) => [issue.field, issue.message]));
		const message = data.issues?.length ? "Please fix the fields marked below." : data.error ?? "Could not create the account.";
		return fail(status, {
			email,
			username,
			fieldErrors,
			message
		});
	}
	saveSession(cookies, data.token);
	redirect(303, safeRedirect(url.searchParams.get("redirectTo")));
} };
export { actions, load };

//# sourceMappingURL=_page.server.ts.js.map