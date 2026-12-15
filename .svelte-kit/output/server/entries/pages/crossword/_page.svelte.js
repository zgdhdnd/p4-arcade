import { a as ensure_array_like, d as attr, i as derived, n as attr_style, o as head, p as escape_html } from "../../../chunks/server2.js";
// src/lib/components/crossword/CrosswordGrid.svelte
function CrosswordGrid($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { cells, size } = $$props;
		let letters = {};
		const openCells = derived(() => cells.filter((cell) => cell.answer));
		const filled = derived(() => openCells().filter((cell) => letters[cell.id]).length);
		const solved = derived(() => openCells().every((cell) => letters[cell.id] === cell.answer));
		$$renderer.push(`<form class="play svelte-1lt4cgb" aria-label="Crossword grid"><div class="board svelte-1lt4cgb"${attr_style("", { "--size": size })}><!--[-->`);
		const each_array = ensure_array_like(cells);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let cell = each_array[$$index];
			if (cell.answer) {
				$$renderer.push(`<!--[0--><label class="cell svelte-1lt4cgb">`);
				if (cell.number) $$renderer.push(`<!--[0--><span class="cell__num svelte-1lt4cgb" aria-hidden="true">${escape_html(cell.number)}</span>`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> <input type="text" maxlength="2" autocomplete="off" autocapitalize="characters" spellcheck="false"${attr("value", letters[cell.id] ?? "")}${attr("aria-label", cell.label)} class="svelte-1lt4cgb"/></label>`);
			} else $$renderer.push(`<!--[-1--><div class="cell cell--block svelte-1lt4cgb"></div>`);
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></div> <p class="progress svelte-1lt4cgb">${escape_html(filled())} of ${escape_html(openCells().length)} squares filled</p> <div class="status svelte-1lt4cgb" role="status">`);
		if (solved()) $$renderer.push(`<!--[0--><p class="solved svelte-1lt4cgb"><strong>Solved!</strong> Every letter is right.</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <button class="button button--secondary" type="button">Clear grid</button></form>`);
	});
}
// src/lib/components/crossword/ClueList.svelte
function ClueList($$renderer, $$props) {
	let { id, heading, clues } = $$props;
	$$renderer.push(`<section${attr("aria-labelledby", id)}><h3${attr("id", id)}>${escape_html(heading)}</h3> <ol class="svelte-152dm4s"><!--[-->`);
	const each_array = ensure_array_like(clues);
	for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
		let clue = each_array[$$index_1];
		$$renderer.push(`<li${attr("value", clue.number)} class="svelte-152dm4s"><!--[-->`);
		const each_array_1 = ensure_array_like(clue.text.split("`"));
		for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
			let part = each_array_1[i];
			if (i % 2 === 1) $$renderer.push(`<!--[0--><code>${escape_html(part)}</code>`);
			else $$renderer.push(`<!--[-1-->${escape_html(part)}`);
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></li>`);
	}
	$$renderer.push(`<!--]--></ol></section>`);
}
// src/lib/components/crossword/RevealSolution.svelte
function RevealSolution($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { across, down } = $$props;
		const list = (clues) => clues.map((clue) => `${clue.number} ${clue.answer}`).join(" · ");
		$$renderer.push(`<details class="reveal svelte-o4h90t"><summary class="svelte-o4h90t">Reveal the solution</summary> <h4>Across</h4> <p>${escape_html(list(across))}</p> <h4>Down</h4> <p>${escape_html(list(down))}</p></details>`);
	});
}
var across = [
	{
		number: 1,
		row: 0,
		col: 1,
		answer: "SRC",
		text: "Attribute that tells an `<img>` which file to load"
	},
	{
		number: 4,
		row: 1,
		col: 0,
		answer: "BOARD",
		text: "Chess or checkers surface"
	},
	{
		number: 6,
		row: 2,
		col: 0,
		answer: "ALTER",
		text: "Modify, as a tailor does a hem"
	},
	{
		number: 7,
		row: 3,
		col: 0,
		answer: "DAISY",
		text: "Flower in a game of \"loves me, loves me not\""
	},
	{
		number: 8,
		row: 4,
		col: 1,
		answer: "ROT",
		text: "Bit ___ (slow decay of code nobody maintains)"
	}
];
var down = [
	{
		number: 1,
		row: 0,
		col: 1,
		answer: "SOLAR",
		text: "Kind of panel on a sunny rooftop"
	},
	{
		number: 2,
		row: 0,
		col: 2,
		answer: "RATIO",
		text: "`aspect-___`, the CSS property that keeps these squares square"
	},
	{
		number: 3,
		row: 0,
		col: 3,
		answer: "CREST",
		text: "Peak of a wave"
	},
	{
		number: 4,
		row: 1,
		col: 0,
		answer: "BAD",
		text: "HTTP 400: \"___ Request\""
	},
	{
		number: 5,
		row: 1,
		col: 4,
		answer: "DRY",
		text: "\"Don't Repeat Yourself,\" for short"
	}
];
function buildCell(id) {
	const row = Math.floor(id / 5);
	const col = id % 5;
	const acrossClue = across.find((clue) => clue.row === row && col >= clue.col && col < clue.col + clue.answer.length);
	const downClue = down.find((clue) => clue.col === col && row >= clue.row && row < clue.row + clue.answer.length);
	if (!acrossClue || !downClue) return {
		id,
		answer: ""
	};
	const startsHere = [acrossClue, downClue].find((clue) => clue.row === row && clue.col === col);
	return {
		id,
		answer: acrossClue.answer[col - acrossClue.col],
		number: startsHere?.number,
		label: `Row ${row + 1}, column ${col + 1}, ${acrossClue.number} Across, ${downClue.number} Down`
	};
}
var cells = Array.from({ length: 25 }, (_, id) => buildCell(id));
// src/routes/crossword/+page.svelte
function _page($$renderer) {
	head("11dqyhr", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Jake Chen · Crossword</title>`);
		});
	});
	$$renderer.push(`<p class="eyebrow">Game 1 · Mini crossword</p> <h1>Dev Mini</h1> <p class="lead">Five by five, mostly about the web. Tap a square and type. Tab moves forward, Shift + Tab goes
	back.</p> <section class="puzzle svelte-11dqyhr" aria-labelledby="puzzle-heading"><h2 id="puzzle-heading" class="visually-hidden">Puzzle</h2> `);
	CrosswordGrid($$renderer, {
		cells,
		size: 5
	});
	$$renderer.push(`<!----> <div class="clues">`);
	ClueList($$renderer, {
		id: "across-heading",
		heading: "Across",
		clues: across
	});
	$$renderer.push(`<!----> `);
	ClueList($$renderer, {
		id: "down-heading",
		heading: "Down",
		clues: down
	});
	$$renderer.push(`<!----> `);
	RevealSolution($$renderer, {
		across,
		down
	});
	$$renderer.push(`<!----></div></section>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map