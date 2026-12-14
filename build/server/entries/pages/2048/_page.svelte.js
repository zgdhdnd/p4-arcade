import { a as derived, f as attr, h as escape_html, n as attr_style, o as ensure_array_like, s as head, t as attr_class, u as stringify } from "../../../chunks/server2.js";
import "../../../chunks/index-server.js";
import { createBoard, hasMoves, seededRng, slide, spawn } from "@jakechen/arcade-core";
// src/lib/game/game2048.svelte.ts
var STORAGE_KEY = "arcade-2048";
function boardFrom(tiles) {
	const board = createBoard();
	for (const tile of tiles) board[tile.row][tile.col] = tile.value;
	return board;
}
function loadGame() {
	try {
		return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
	} catch {
		return null;
	}
}
/**
* The game shared by every 2048 component. The rules come from arcade-core;
* this class adds tile ids for the keyed each block, the scores, the seed and saving.
*/
var Game2048 = class {
	tiles = [];
	score = 0;
	best = 0;
	seed = 0;
	keepPlaying = false;
	#board = derived(() => boardFrom(this.tiles));
	get board() {
		return this.#board();
	}
	set board($$value) {
		return this.#board($$value);
	}
	#won = derived(() => this.board.flat().some((value) => value >= 2048));
	get won() {
		return this.#won();
	}
	set won($$value) {
		return this.#won($$value);
	}
	#over = derived(() => this.tiles.length > 0 && !hasMoves(this.board));
	get over() {
		return this.#over();
	}
	set over($$value) {
		return this.#over($$value);
	}
	#showWin = derived(() => this.won && !this.keepPlaying);
	get showWin() {
		return this.#showWin();
	}
	set showWin($$value) {
		return this.#showWin($$value);
	}
	#status = derived(() => {
		if (this.showWin) return `You made 2048! Score ${this.score}.`;
		if (this.over) return `Game over. Final score ${this.score}.`;
		return `Score ${this.score}.`;
	});
	get status() {
		return this.#status();
	}
	set status($$value) {
		return this.#status($$value);
	}
	#nextId = 1;
	#spawns = 0;
	start() {
		if (this.tiles.length > 0) return;
		const saved = loadGame();
		if (!saved) {
			this.newGame();
			return;
		}
		this.score = saved.score;
		this.best = saved.best;
		this.seed = saved.seed;
		this.#spawns = saved.spawns;
		this.keepPlaying = saved.keepPlaying;
		this.#addTiles(saved.board);
	}
	newGame(seed = Math.floor(Math.random() * 1e6)) {
		this.tiles = [];
		this.score = 0;
		this.seed = seed;
		this.keepPlaying = false;
		this.#spawns = 0;
		this.#spawnTile();
		this.#spawnTile();
		this.#save();
	}
	continueAfterWin() {
		this.keepPlaying = true;
		this.#save();
	}
	move(direction) {
		if (this.over || this.showWin) return;
		const result = slide(this.board, direction);
		if (!result.changed) return;
		this.tiles = result.moves.filter((move) => !move.merged).map(({ from, to }) => {
			return {
				...this.tiles.find((t) => t.row === from[0] && t.col === from[1]),
				row: to[0],
				col: to[1],
				value: result.board[to[0]][to[1]]
			};
		});
		this.score += result.score;
		this.best = Math.max(this.best, this.score);
		this.#spawnTile();
		this.#save();
	}
	/** Each spawn gets its own generator, so a saved game only needs the seed and a count. */
	#spawnTile() {
		this.#addTiles(spawn(this.board, seededRng(this.seed + this.#spawns)));
		this.#spawns += 1;
	}
	/** Adds a tile for every number in `board` that isn't on the current board. */
	#addTiles(board) {
		const current = this.board;
		board.forEach((row, r) => {
			row.forEach((value, c) => {
				if (value !== current[r][c]) {
					this.tiles.push({
						id: this.#nextId,
						value,
						row: r,
						col: c
					});
					this.#nextId += 1;
				}
			});
		});
	}
	#save() {
		const saved = {
			board: this.board,
			score: this.score,
			best: this.best,
			seed: this.seed,
			spawns: this.#spawns,
			keepPlaying: this.keepPlaying
		};
		localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
	}
};
var game = new Game2048();
// src/lib/components/game2048/Board.svelte
function Board($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { tiles, onswipe, children } = $$props;
		$$renderer.push(`<div class="board svelte-lnl835"><div class="grid svelte-lnl835" aria-hidden="true"><!--[-->`);
		const each_array = ensure_array_like({ length: 16 });
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) $$renderer.push(`<div class="cell svelte-lnl835"></div>`);
		$$renderer.push(`<!--]--></div> <ul class="tiles svelte-lnl835" aria-label="Tiles on the board"><!--[-->`);
		const each_array_1 = ensure_array_like(tiles);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let tile = each_array_1[$$index_1];
			$$renderer.push(`<li class="tile svelte-lnl835"${attr("aria-label", `${stringify(tile.value)} at row ${stringify(tile.row + 1)}, column ${stringify(tile.col + 1)}`)}${attr_style("", {
				"--row": tile.row,
				"--col": tile.col
			})}><!---->`);
			$$renderer.push(`<span${attr_class("face svelte-lnl835", void 0, { "light": tile.value >= 64 })}${attr_style("", {
				"background-color": `var(--tile-${stringify(tile.value <= 2048 ? tile.value : "super")})`,
				"--digits": String(tile.value).length
			})}>${escape_html(tile.value)}</span>`);
			$$renderer.push(`<!----></li>`);
		}
		$$renderer.push(`<!--]--></ul> `);
		children($$renderer);
		$$renderer.push(`<!----></div>`);
	});
}
// src/lib/components/game2048/ScoreBox.svelte
function ScoreBox($$renderer, $$props) {
	let { label, value } = $$props;
	$$renderer.push(`<div class="score svelte-1i5kd16"><span class="label svelte-1i5kd16">${escape_html(label)}</span> <span class="value svelte-1i5kd16">${escape_html(value)}</span></div>`);
}
// src/lib/components/game2048/ArrowPad.svelte
function ArrowPad($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { onmove } = $$props;
		const arrows = [
			{
				direction: "up",
				symbol: "↑"
			},
			{
				direction: "left",
				symbol: "←"
			},
			{
				direction: "down",
				symbol: "↓"
			},
			{
				direction: "right",
				symbol: "→"
			}
		];
		$$renderer.push(`<div class="pad svelte-cgodyj" role="group" aria-label="Move tiles"><!--[-->`);
		const each_array = ensure_array_like(arrows);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let arrow = each_array[$$index];
			$$renderer.push(`<button type="button"${attr("aria-label", `Move ${stringify(arrow.direction)}`)} class="svelte-cgodyj"${attr_style("", { "grid-area": arrow.direction })}>${escape_html(arrow.symbol)}</button>`);
		}
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/lib/components/game2048/GameOverlay.svelte
function GameOverlay($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { title, message, children } = $$props;
		$$renderer.push(`<div class="overlay svelte-nclc6b"><h2 class="svelte-nclc6b">${escape_html(title)}</h2> <p class="svelte-nclc6b">${escape_html(message)}</p> <div class="actions svelte-nclc6b">`);
		children($$renderer);
		$$renderer.push(`<!----></div></div>`);
	});
}
// src/lib/components/game2048/SeedForm.svelte
function SeedForm($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { seed, onplay } = $$props;
		$$renderer.push(`<form><p class="svelte-149yb16">This game's seed: <strong>${escape_html(seed)}</strong></p> <label for="seed-input" class="svelte-149yb16">Replay a seed</label> <div class="row svelte-149yb16"><input id="seed-input" type="number" min="0" step="1" required=""${attr("value", null)} class="svelte-149yb16"/> <button class="button button--secondary" type="submit">Play</button></div></form>`);
	});
}
// src/routes/2048/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		head("12zdomv", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Jake Chen · 2048</title>`);
			});
		});
		$$renderer.push(`<p class="eyebrow">Game 2 · Sliding puzzle</p> <h1>2048</h1> <p class="lead">Use the arrow keys (or swipe) to slide every tile at once. Two equal tiles merge into their sum.
	Reach 2048 to win.</p> <div class="game svelte-12zdomv"><div class="scores svelte-12zdomv">`);
		ScoreBox($$renderer, {
			label: "Score",
			value: game.score
		});
		$$renderer.push(`<!----> `);
		ScoreBox($$renderer, {
			label: "Best",
			value: game.best
		});
		$$renderer.push(`<!----></div> `);
		Board($$renderer, {
			tiles: game.tiles,
			onswipe: (direction) => game.move(direction),
			children: ($$renderer) => {
				if (game.showWin) {
					$$renderer.push("<!--[0-->");
					GameOverlay($$renderer, {
						title: "You made 2048!",
						message: "Keep going for a bigger tile?",
						children: ($$renderer) => {
							$$renderer.push(`<button class="button" type="button">Keep playing</button> <button class="button button--secondary" type="button">New game</button>`);
						},
						$$slots: { default: true }
					});
				} else if (game.over) {
					$$renderer.push("<!--[1-->");
					GameOverlay($$renderer, {
						title: "Game over",
						message: `No moves left. Final score ${stringify(game.score)}.`,
						children: ($$renderer) => {
							$$renderer.push(`<button class="button" type="button">Try again</button>`);
						},
						$$slots: { default: true }
					});
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		ArrowPad($$renderer, { onmove: (direction) => game.move(direction) });
		$$renderer.push(`<!----> <button class="button" type="button">New game</button> `);
		SeedForm($$renderer, {
			seed: game.seed,
			onplay: (seed) => game.newGame(seed)
		});
		$$renderer.push(`<!----></div> <p class="visually-hidden" aria-live="polite">${escape_html(game.status)}</p>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map