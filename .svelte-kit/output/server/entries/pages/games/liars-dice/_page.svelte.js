import { pt as resolve } from "../../../../chunks/internal.js";
import { a as ensure_array_like, d as attr, l as stringify, o as head, p as escape_html } from "../../../../chunks/server2.js";
import "../../../../chunks/forms.js";
import "../../../../chunks/paths.js";
import { LIARS_DICE } from "@jakechen/arcade-core";
// src/routes/games/liars-dice/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data, form } = $$props;
		let busy = false;
		const loginLink = `?redirectTo=${encodeURIComponent("/games/liars-dice")}`;
		head("d89w7s", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Jake Chen · Liar's Dice</title>`);
			});
		});
		$$renderer.push(`<p class="eyebrow">Game 4 · ${escape_html(LIARS_DICE.minPlayers)} to ${escape_html(LIARS_DICE.maxPlayers)} players, live</p> <h1>Liar's Dice</h1> <p class="lead">Roll in secret, bid on everyone's dice, and catch your friends bluffing. Be the last one holding dice to win.</p> `);
		if (data.user) $$renderer.push(`<!--[0--><div class="choices svelte-d89w7s"><form class="choice svelte-d89w7s" method="POST" action="?/create"><h2>Start a room</h2> <p>You'll get a link and a code to share.</p> <button class="button" type="submit"${attr("disabled", busy, true)}>Create a room</button></form> <form class="choice svelte-d89w7s" method="POST" action="?/join"><h2>Join a room</h2> <label for="code" class="svelte-d89w7s">Room code</label> <div class="code-row svelte-d89w7s"><input id="code" name="code"${attr("value", form?.code ?? "")} autocomplete="off" autocapitalize="characters" maxlength="6" required="" class="svelte-d89w7s"/> <button class="button" type="submit"${attr("disabled", busy, true)}>Join</button></div></form></div>`);
		else $$renderer.push(`<!--[-1--><p class="choice svelte-d89w7s"><a${attr("href", `${stringify(resolve("/login"))}${loginLink}`)}>Log in</a> or <a${attr("href", `${stringify(resolve("/register"))}${loginLink}`)}>create an account</a> to
		play. You can watch live games without an account.</p>`);
		$$renderer.push(`<!--]--> `);
		if (form?.message) $$renderer.push(`<!--[0--><p class="error svelte-d89w7s" role="alert">${escape_html(form.message)}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (data.mine.length > 0) {
			$$renderer.push(`<!--[0--><section aria-labelledby="mine-heading" class="svelte-d89w7s"><h2 id="mine-heading">Your games</h2> <ul class="games svelte-d89w7s"><!--[-->`);
			const each_array = ensure_array_like(data.mine);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let room = each_array[$$index];
				$$renderer.push(`<li class="svelte-d89w7s"><span>Room ${escape_html(room.id)}: ${escape_html(room.players.join(", "))}</span> <a class="button button--secondary"${attr("href", resolve("/games/liars-dice/[id]", { id: room.id }))}>Rejoin<span class="visually-hidden"> room ${escape_html(room.id)}</span></a></li>`);
			}
			$$renderer.push(`<!--]--></ul></section>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <section aria-labelledby="live-heading" class="svelte-d89w7s"><h2 id="live-heading">Live games</h2> `);
		if (data.live.length === 0) $$renderer.push(`<!--[0--><p class="empty svelte-d89w7s">No other games are being played right now.</p>`);
		else {
			$$renderer.push(`<!--[-1--><ul class="games svelte-d89w7s"><!--[-->`);
			const each_array_1 = ensure_array_like(data.live);
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let room = each_array_1[$$index_1];
				$$renderer.push(`<li class="svelte-d89w7s"><span>Room ${escape_html(room.id)}: ${escape_html(room.players.join(", "))}</span> <a class="button button--secondary"${attr("href", resolve("/games/liars-dice/[id]", { id: room.id }))}>Watch<span class="visually-hidden"> room ${escape_html(room.id)}</span></a></li>`);
			}
			$$renderer.push(`<!--]--></ul>`);
		}
		$$renderer.push(`<!--]--></section> <section aria-labelledby="rules-heading" class="svelte-d89w7s"><h2 id="rules-heading">How to play</h2> <ol class="rules svelte-d89w7s"><li>Everyone rolls ${escape_html(LIARS_DICE.dicePerPlayer)} dice and looks only at their own.</li> <li>On your turn, bid how many dice on the whole table show a face, such as "4 dice showing 3". Ones are wild, so they count too.</li> <li>Each bid has to raise the last one: more dice, or the same number of a higher face.</li> <li>Don't believe the last bid? Call liar. Everyone reveals. If there are enough dice, you lose one. If not, the bidder does.</li> <li>The loser starts the next round. Take longer than 45 seconds on a turn and you lose a die.</li></ol></section> <section aria-labelledby="finished-heading" class="svelte-d89w7s"><h2 id="finished-heading">Finished games</h2> `);
		if (data.finished.length === 0) $$renderer.push(`<!--[0--><p class="empty svelte-d89w7s">No games have finished yet.</p>`);
		else {
			$$renderer.push(`<!--[-1--><ul class="games svelte-d89w7s"><!--[-->`);
			const each_array_2 = ensure_array_like(data.finished);
			for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
				let game = each_array_2[$$index_2];
				$$renderer.push(`<li class="svelte-d89w7s"><span>${escape_html(game.players[0].username)} beat ${escape_html(game.players.slice(1).map((player) => player.username).join(", "))}</span> <a class="button button--secondary"${attr("href", resolve("/games/liars-dice/[id]", { id: game.id }))}>View<span class="visually-hidden"> game ${escape_html(game.id)}</span></a></li>`);
			}
			$$renderer.push(`<!--]--></ul>`);
		}
		$$renderer.push(`<!--]--></section>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map