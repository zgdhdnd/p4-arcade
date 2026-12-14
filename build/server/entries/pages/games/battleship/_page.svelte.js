import { pt as resolve } from "../../../../chunks/internal.js";
import { a as derived, f as attr, h as escape_html, o as ensure_array_like, s as head, t as attr_class, u as stringify } from "../../../../chunks/server2.js";
import "../../../../chunks/forms.js";
import "../../../../chunks/paths.js";
// src/lib/components/battleship/GameList.svelte
function GameList($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		/** Shown when the list is empty. */
		/** The logged-in user's id, if any. */
		/** Offer a Join button instead of a link to watch. */
		let { id, title, games, empty, userId, joinable = false } = $$props;
		let joining = null;
		function describe(game) {
			const [first, second] = game.players;
			if (game.status === "waiting") return `${first.username} is waiting for an opponent`;
			const names = `${first.username} vs ${second?.username}`;
			if (game.status === "finished") return `${names}: ${game.players.find((player) => player.id === game.winner)?.username} won`;
			if (game.status === "placing") return `${names}: placing ships`;
			return game.turn === userId ? `${names}: your turn` : `${names}: in progress`;
		}
		$$renderer.push(`<section${attr("aria-labelledby", id)} class="svelte-94hezb"><h2${attr("id", id)}>${escape_html(title)}</h2> `);
		if (games.length === 0) $$renderer.push(`<!--[0--><p class="empty svelte-94hezb">${escape_html(empty)}</p>`);
		else {
			$$renderer.push(`<!--[-1--><ul class="games svelte-94hezb"><!--[-->`);
			const each_array = ensure_array_like(games);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let game = each_array[$$index];
				$$renderer.push(`<li${attr_class("game svelte-94hezb", void 0, { "your-turn": game.status === "playing" && game.turn === userId })}><span>${escape_html(describe(game))}</span> `);
				if (joinable && userId) $$renderer.push(`<!--[0--><form method="POST" action="?/join"><input type="hidden" name="gameId"${attr("value", game.id)}/> <button class="button" type="submit"${attr("disabled", false, true)}>${escape_html(joining === game.id ? "Joining…" : "Join")}</button></form>`);
				else if (!joinable) $$renderer.push(`<!--[1--><a class="button button--secondary"${attr("href", resolve("/games/battleship/[id]", { id: game.id }))}>${escape_html(game.status === "finished" ? "View" : "Open")}</a>`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></li>`);
			}
			$$renderer.push(`<!--]--></ul>`);
		}
		$$renderer.push(`<!--]--></section>`);
	});
}
// src/routes/games/battleship/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data, form } = $$props;
		let creating = false;
		const userId = derived(() => data.user?.id ?? null);
		const active = derived(() => data.mine.filter((game) => game.status !== "finished"));
		head("1m5sgx9", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Jake Chen · Battleship</title>`);
			});
		});
		$$renderer.push(`<p class="eyebrow">Game 3 · Two players</p> <h1>Battleship</h1> <p class="lead">Hide five ships, then take turns firing at your opponent's ten-by-ten board. Sink their whole fleet
	first to win.</p> `);
		if (data.user) $$renderer.push(`<!--[0--><form method="POST" action="?/create"><button class="button" type="submit"${attr("disabled", creating, true)}>${escape_html("Start a new game")}</button></form>`);
		else $$renderer.push(`<!--[-1--><p class="login-note svelte-1m5sgx9"><a${attr("href", `${stringify(resolve("/login"))}?redirectTo=/games/battleship`)}>Log in</a> or <a${attr("href", `${stringify(resolve("/register"))}?redirectTo=/games/battleship`)}>create an account</a> to start or join a game.
		Anyone can watch a game once it's over.</p>`);
		$$renderer.push(`<!--]--> `);
		if (form?.message) $$renderer.push(`<!--[0--><p class="error svelte-1m5sgx9" role="alert">${escape_html(form.message)}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (data.user) {
			$$renderer.push("<!--[0-->");
			GameList($$renderer, {
				id: "mine-heading",
				title: "Your games",
				games: active(),
				userId: userId(),
				empty: "You aren't in any games yet. Start one, or join one below."
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		GameList($$renderer, {
			id: "waiting-heading",
			title: "Waiting for an opponent",
			games: data.waiting,
			userId: userId(),
			joinable: true,
			empty: "Nobody is waiting right now. Start a game and share the link with a friend."
		});
		$$renderer.push(`<!----> `);
		GameList($$renderer, {
			id: "finished-heading",
			title: "Finished games",
			games: data.finished,
			userId: userId(),
			empty: "No games have finished yet."
		});
		$$renderer.push(`<!---->`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map