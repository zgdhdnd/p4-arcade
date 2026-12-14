import { pt as resolve } from "../../../../../chunks/internal.js";
import { a as derived, f as attr, h as escape_html, n as attr_style, o as ensure_array_like, s as head, t as attr_class, u as stringify } from "../../../../../chunks/server2.js";
import "../../../../../chunks/index-server.js";
import "../../../../../chunks/forms.js";
import "../../../../../chunks/navigation.js";
import "../../../../../chunks/paths.js";
import { BOARD_SIZE, FLEET, canPlaceShip, isSunk, isValidFleet, shipAt } from "@jakechen/arcade-core";
// src/lib/components/battleship/ShotMark.svelte
function ShotMark($$renderer, $$props) {
	let { mark } = $$props;
	if (mark === "miss") $$renderer.push(`<!--[0--><svg class="mark svelte-1my2kck" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="5.5" fill="none" stroke="currentColor" stroke-width="2.5"></circle><circle cx="10" cy="10" r="1.5" fill="currentColor"></circle></svg>`);
	else if (mark === "hit") $$renderer.push(`<!--[1--><svg class="mark svelte-1my2kck" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5 L15 15 M15 5 L5 15" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"></path></svg>`);
	else $$renderer.push(`<!--[-1--><svg class="mark svelte-1my2kck" viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="2.5" width="15" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="2"></rect><path d="M6.5 6.5 L13.5 13.5 M13.5 6.5 L6.5 13.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></path></svg>`);
	$$renderer.push(`<!--]-->`);
}
// src/lib/components/battleship/BattleBoard.svelte
function BattleBoard($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		/** "fleet" shows a player's own ships; "target" is the opponent's board, where you fire. */
		/** When true, each square is a button, so keyboard focus stays put between turns. */
		/** When false, the buttons are shown but can't fire (it's the opponent's turn). */
		let { board, caption, kind, interactive = false, canFire = false } = $$props;
		const columns = "ABCDEFGHIJ".split("");
		const indexes = Array.from({ length: BOARD_SIZE }, (_, i) => i);
		const rows = derived(() => indexes.map((y) => indexes.map((x) => {
			const shot = board.shots.find((s) => s.x === x && s.y === y);
			const ship = shipAt(board, x, y);
			const mark = !shot ? null : !shot.hit ? "miss" : ship && isSunk(board, ship) ? "sunk" : "hit";
			const name = `${columns[x]}${y + 1}`;
			const what = mark === "sunk" ? `sunk ${ship.name}` : mark ?? (ship ? ship.name : "open water");
			return {
				key: name,
				x,
				y,
				name,
				mark,
				ship: ship !== void 0,
				label: `${name}, ${what}`
			};
		})));
		let focusX = 0;
		let focusY = 0;
		$$renderer.push(`<form method="POST" action="?/shot"><table${attr_class(`board ${stringify(kind)}`, "svelte-1dbdbin")}${attr("aria-busy", false)}><caption class="svelte-1dbdbin">${escape_html(caption)}</caption><thead><tr><td class="svelte-1dbdbin"></td><!--[-->`);
		const each_array = ensure_array_like(columns);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let column = each_array[$$index];
			$$renderer.push(`<th scope="col" class="svelte-1dbdbin">${escape_html(column)}</th>`);
		}
		$$renderer.push(`<!--]--></tr></thead><tbody class="svelte-1dbdbin"><!--[-->`);
		const each_array_1 = ensure_array_like(rows());
		for (let y = 0, $$length = each_array_1.length; y < $$length; y++) {
			let row = each_array_1[y];
			$$renderer.push(`<tr><th scope="row" class="svelte-1dbdbin">${escape_html(y + 1)}</th><!--[-->`);
			const each_array_2 = ensure_array_like(row);
			for (let $$index_1 = 0, $$length = each_array_2.length; $$index_1 < $$length; $$index_1++) {
				let square = each_array_2[$$index_1];
				$$renderer.push(`<td class="svelte-1dbdbin">`);
				if (interactive) {
					$$renderer.push(`<!--[0--><button type="submit" name="cell"${attr("value", `${stringify(square.x)},${stringify(square.y)}`)}${attr("data-cell", `${stringify(square.x)},${stringify(square.y)}`)}${attr_class("square svelte-1dbdbin", void 0, {
						"ship": square.ship,
						"hit": square.mark === "hit"
					})}${attr("tabindex", square.x === focusX && square.y === focusY ? 0 : -1)}${attr("aria-disabled", square.mark !== null || !canFire)}${attr("aria-label", square.mark || !canFire ? square.label : `Fire at ${square.name}`)}>`);
					if (square.mark) {
						$$renderer.push("<!--[0-->");
						ShotMark($$renderer, { mark: square.mark });
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--></button>`);
				} else {
					$$renderer.push(`<!--[-1--><div${attr_class("square svelte-1dbdbin", void 0, {
						"ship": square.ship,
						"hit": square.mark === "hit" && !square.ship
					})}><span class="visually-hidden">${escape_html(square.label)}</span> `);
					if (square.mark) {
						$$renderer.push("<!--[0-->");
						ShotMark($$renderer, { mark: square.mark });
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--></div>`);
				}
				$$renderer.push(`<!--]--></td>`);
			}
			$$renderer.push(`<!--]--></tr>`);
		}
		$$renderer.push(`<!--]--></tbody></table></form>`);
	});
}
// src/lib/components/battleship/Legend.svelte
function Legend($$renderer) {
	const items = [
		{
			mark: null,
			label: "Open water"
		},
		{
			mark: null,
			label: "Your ship",
			ship: true
		},
		{
			mark: "miss",
			label: "Miss"
		},
		{
			mark: "hit",
			label: "Hit",
			hit: true
		},
		{
			mark: "sunk",
			label: "Sunk",
			ship: true
		}
	];
	$$renderer.push(`<ul class="legend svelte-1ks4lm0" aria-label="Key"><!--[-->`);
	const each_array = ensure_array_like(items);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let item = each_array[$$index];
		$$renderer.push(`<li class="svelte-1ks4lm0"><span${attr_class("swatch svelte-1ks4lm0", void 0, {
			"ship": item.ship,
			"hit": item.hit
		})}>`);
		if (item.mark) {
			$$renderer.push("<!--[0-->");
			ShotMark($$renderer, { mark: item.mark });
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></span> ${escape_html(item.label)}</li>`);
	}
	$$renderer.push(`<!--]--></ul>`);
}
// src/lib/components/battleship/ShipPlacer.svelte
function ShipPlacer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { initialShips } = $$props;
		let ships = initialShips.map((ship) => ({ ...ship }));
		let message = "Drag a ship to move it. Double-click or press R to rotate.";
		let saving = false;
		const docked = derived(() => FLEET.filter(({ name }) => !ships.some((ship) => ship.name === name)));
		const complete = derived(() => isValidFleet(ships));
		const columns = "ABCDEFGHIJ";
		const where = (ship) => `${columns[ship.x]}${ship.y + 1}, ${ship.horizontal ? "across" : "down"}`;
		const preview = derived(() => null);
		const previewFits = derived(() => preview() !== null && canPlaceShip(ships, preview()));
		$$renderer.push(`<div class="placer svelte-e0xsp0"><div class="board-area"><div class="grid svelte-e0xsp0" role="group" aria-label="Your board. Select a ship, then use the arrow keys to move it, R to rotate it, or Delete to take it off."><!--[-->`);
		const each_array = ensure_array_like(ships);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let ship = each_array[$$index];
			$$renderer.push(`<button type="button"${attr_class("ship svelte-e0xsp0", void 0, {
				"dragging": void 0 === ship.name,
				"vertical": !ship.horizontal
			})}${attr("aria-label", `${stringify(ship.name)}, ${stringify(ship.size)} squares, at ${stringify(where(ship))}`)}${attr_style("", {
				left: `${stringify(ship.x * 10)}%`,
				top: `${stringify(ship.y * 10)}%`,
				width: `${stringify((ship.horizontal ? ship.size : 1) * 10)}%`,
				height: `${stringify((ship.horizontal ? 1 : ship.size) * 10)}%`
			})}><span aria-hidden="true" class="svelte-e0xsp0">${escape_html(ship.name)}</span></button>`);
		}
		$$renderer.push(`<!--]--> `);
		if (preview()) $$renderer.push(`<!--[0--><div${attr_class("preview svelte-e0xsp0", void 0, { "bad": !previewFits() })} aria-hidden="true"${attr_style("", {
			left: `${stringify(preview().x * 10)}%`,
			top: `${stringify(preview().y * 10)}%`,
			width: `${stringify((preview().horizontal ? preview().size : 1) * 10)}%`,
			height: `${stringify((preview().horizontal ? 1 : preview().size) * 10)}%`
		})}></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></div> <div class="side"><h3 class="svelte-e0xsp0">Dock</h3> `);
		if (docked().length === 0) $$renderer.push(`<!--[0--><p class="note svelte-e0xsp0">All five ships are on the board.</p>`);
		else {
			$$renderer.push(`<!--[-1--><ul class="dock svelte-e0xsp0"><!--[-->`);
			const each_array_1 = ensure_array_like(docked());
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let ship = each_array_1[$$index_1];
				$$renderer.push(`<li><button type="button" class="docked svelte-e0xsp0"${attr("aria-label", `${stringify(ship.name)}, ${stringify(ship.size)} squares. Press Enter to put it on the board.`)}${attr_style("", { "--size": ship.size })}><span aria-hidden="true">${escape_html(ship.name)}</span></button></li>`);
			}
			$$renderer.push(`<!--]--></ul>`);
		}
		$$renderer.push(`<!--]--> <div class="tools svelte-e0xsp0"><button class="button button--secondary" type="button">Shuffle</button> <button class="button button--secondary" type="button">Clear</button></div> <p class="note svelte-e0xsp0" role="status">${escape_html(message)}</p> <form method="POST" action="?/ships"><input type="hidden" name="ships"${attr("value", JSON.stringify(ships))}/> <button class="button" type="submit"${attr("disabled", !complete() || saving, true)}>${escape_html(complete() ? "Lock in my ships" : "Place all five ships first")}</button></form></div></div>`);
	});
}
// src/routes/games/battleship/[id]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data, form } = $$props;
		const game = derived(() => data.game);
		const me = derived(() => game().players.find((player) => player.id === game().you) ?? null);
		const opponent = derived(() => me() ? game().players.find((player) => player.id !== me().id) : null);
		const myTurn = derived(() => game().status === "playing" && game().turn === me()?.id);
		const placing = derived(() => me() !== null && !me().ready && (game().status === "waiting" || game().status === "placing"));
		const showBoards = derived(() => game().status === "playing" || game().status === "finished");
		const title = derived(() => game().players.length === 2 ? `${game().players[0].username} vs ${game().players[1].username}` : `${game().players[0].username}'s game`);
		const status = derived(() => {
			const winner = game().players.find((player) => player.id === game().winner);
			if (game().status === "finished") {
				if (!me()) return `Game over. ${winner?.username} won.`;
				return winner?.id === me().id ? "You won! Every enemy ship is sunk." : `You lost. ${winner?.username} sank your whole fleet.`;
			}
			if (!me()) return "Waiting for a second player. Join to play.";
			if (game().status === "waiting") return me().ready ? "Your ships are locked in. Waiting for an opponent to join." : "Waiting for an opponent. Arrange your ships while you wait.";
			if (game().status === "placing") return me().ready ? `Waiting for ${opponent()?.username} to place their ships.` : "Place your ships, then lock them in.";
			return myTurn() ? "Your turn. Pick a square on the enemy board." : `${opponent()?.username} is taking their shot.`;
		});
		head("x3gy1h", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Jake Chen · Battleship · ${escape_html(title())}</title>`);
			});
		});
		$$renderer.push(`<p class="eyebrow svelte-x3gy1h"><a${attr("href", resolve("/games/battleship"))} class="svelte-x3gy1h">Battleship</a> · Game</p> <h1>${escape_html(title())}</h1> <div${attr_class("status svelte-x3gy1h", void 0, {
			"your-turn": myTurn(),
			"over": game().status === "finished"
		})} aria-live="polite"><p class="svelte-x3gy1h">${escape_html(status())}</p> `);
		if (game().status !== "finished" && me()) $$renderer.push(`<!--[0--><p class="poll svelte-x3gy1h">${escape_html("Updates every 15 seconds.")} <button class="link-button svelte-x3gy1h" type="button">Check now</button></p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> `);
		if (form?.message) $$renderer.push(`<!--[0--><p class="error svelte-x3gy1h" role="alert">${escape_html(form.message)}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (!me() && game().status === "waiting" && data.user) $$renderer.push(`<!--[0--><form method="POST" action="?/join"><button class="button" type="submit">Join this game</button></form>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (placing() && me()) {
			$$renderer.push(`<!--[0--><section aria-labelledby="placing-heading"><h2 id="placing-heading">Place your fleet</h2> `);
			ShipPlacer($$renderer, { initialShips: game().boards[me().id].ships });
			$$renderer.push(`<!----></section>`);
		} else if (showBoards()) {
			$$renderer.push(`<!--[1--><div class="boards svelte-x3gy1h">`);
			if (me() && opponent()) {
				$$renderer.push(`<!--[0--><section>`);
				BattleBoard($$renderer, {
					kind: "target",
					caption: `Enemy waters: your shots at ${stringify(opponent().username)}`,
					board: game().boards[opponent().id],
					interactive: game().status === "playing",
					canFire: myTurn()
				});
				$$renderer.push(`<!----></section> <section>`);
				BattleBoard($$renderer, {
					kind: "fleet",
					caption: "Your fleet",
					board: game().boards[me().id]
				});
				$$renderer.push(`<!----></section>`);
			} else {
				$$renderer.push(`<!--[-1--><!--[-->`);
				const each_array = ensure_array_like(game().players);
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let player = each_array[$$index];
					$$renderer.push(`<section>`);
					BattleBoard($$renderer, {
						kind: "fleet",
						caption: `${stringify(player.username)}'s fleet`,
						board: game().boards[player.id]
					});
					$$renderer.push(`<!----></section>`);
				}
				$$renderer.push(`<!--]-->`);
			}
			$$renderer.push(`<!--]--></div> `);
			Legend($$renderer, {});
			$$renderer.push(`<!---->`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map