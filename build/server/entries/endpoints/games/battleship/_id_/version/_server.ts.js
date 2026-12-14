import { i as json, t as error } from "../../../../../../chunks/exports.js";
import { n as api } from "../../../../../../chunks/api.js";
// src/routes/games/battleship/[id]/version/+server.ts
var GET = async ({ locals, params }) => {
	const { ok, status, data } = await api(`/api/games/${encodeURIComponent(params.id)}`, { token: locals.token });
	if (!ok) error(status, data.error ?? "Could not check the game.");
	return json({ version: data.game.version });
};
export { GET };

//# sourceMappingURL=_server.ts.js.map