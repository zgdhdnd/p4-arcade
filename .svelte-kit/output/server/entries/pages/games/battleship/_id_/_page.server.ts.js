import { a as redirect, n as fail, t as error } from "../../../../../chunks/exports.js";
import { n as api } from "../../../../../chunks/api.js";
// src/routes/games/battleship/[id]/+page.server.ts
var load = async ({ locals, params }) => {
	const { ok, status, data } = await api(`/api/games/${encodeURIComponent(params.id)}`, { token: locals.token });
	if (!ok) error(status, data.error ?? "Could not load this game.");
	return { game: data.game };
};
/** Sends one game action to the API and turns any refusal into a message for the page. */
async function send(locals, path, body) {
	if (!locals.user) redirect(303, "/login");
	const { ok, status, data } = await api(path, {
		method: "POST",
		token: locals.token,
		body
	});
	if (!ok) return fail(status, { message: data.error ?? "That did not work. Please try again." });
	return { message: null };
}
var actions = {
	join: ({ locals, params }) => send(locals, `/api/games/${encodeURIComponent(params.id)}/players`),
	ships: async ({ locals, params, request }) => {
		let ships;
		try {
			ships = JSON.parse(String((await request.formData()).get("ships") ?? ""));
		} catch {
			return fail(400, { message: "Your ship positions could not be read. Please try again." });
		}
		return send(locals, `/api/games/${encodeURIComponent(params.id)}/ships`, { ships });
	},
	shot: async ({ locals, params, request }) => {
		const [x, y] = String((await request.formData()).get("cell") ?? "").split(",").map(Number);
		return send(locals, `/api/games/${encodeURIComponent(params.id)}/shots`, {
			x,
			y
		});
	}
};
export { actions, load };

//# sourceMappingURL=_page.server.ts.js.map