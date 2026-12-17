import { a as redirect, n as fail, t as error } from "../../../../chunks/exports.js";
import { r as api } from "../../../../chunks/api.js";
// src/routes/games/battleship/+page.server.ts
var load = async ({ locals }) => {
	const { ok, status, data } = await api("/api/games", { token: locals.token });
	if (!ok) error(status, data.error ?? "Could not load the games.");
	return {
		waiting: data.waiting,
		mine: data.mine,
		finished: data.finished
	};
};
var requireLogin = (locals) => {
	if (!locals.user) redirect(303, "/login?redirectTo=/games/battleship");
	return locals.token;
};
var actions = {
	create: async ({ locals }) => {
		const token = requireLogin(locals);
		const { ok, status, data } = await api("/api/games", {
			method: "POST",
			token
		});
		if (!ok) return fail(status, { message: data.error ?? "Could not create a game." });
		redirect(303, `/games/battleship/${data.game.id}`);
	},
	join: async ({ locals, request }) => {
		const token = requireLogin(locals);
		const gameId = String((await request.formData()).get("gameId") ?? "");
		const { ok, status, data } = await api(`/api/games/${encodeURIComponent(gameId)}/players`, {
			method: "POST",
			token
		});
		if (!ok) return fail(status, { message: data.error ?? "Could not join that game." });
		redirect(303, `/games/battleship/${gameId}`);
	}
};
export { actions, load };

//# sourceMappingURL=_page.server.ts.js.map