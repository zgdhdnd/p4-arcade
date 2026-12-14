import { a as derived, f as attr, h as escape_html, i as bind_props, m as run, o as ensure_array_like, s as head, t as attr_class, u as stringify } from "../../../../chunks/server2.js";
import "../../../../chunks/index-server.js";
import { FACES, LIARS_DICE, WILD, countDice, isLegalBid, lowestRaise, play } from "@jakechen/arcade-core";
// src/lib/liars-dice/text.ts
var diceText = (count) => `${count} ${count === 1 ? "die" : "dice"}`;
var bidText = ({ quantity, face }) => `${diceText(quantity)} showing ${face}`;
function resultText(players, { bid, challenger, loser, count }) {
	const found = count === 1 ? "There was 1" : `There were ${count}`;
	return `${players[challenger].name} called ${players[bid.player].name} a liar for bidding ${bidText(bid)}. ${found}, so ${players[loser].name} loses a die.`;
}
// src/lib/components/liars-dice/Die.svelte
function Die($$renderer, $$props) {
	let { face, highlight = false } = $$props;
	const pips = {
		1: [],
		2: [[6, 6], [18, 18]],
		3: [
			[6, 6],
			[12, 12],
			[18, 18]
		],
		4: [
			[6, 6],
			[18, 6],
			[6, 18],
			[18, 18]
		],
		5: [
			[6, 6],
			[18, 6],
			[12, 12],
			[6, 18],
			[18, 18]
		],
		6: [
			[6, 6],
			[18, 6],
			[6, 12],
			[18, 12],
			[6, 18],
			[18, 18]
		]
	};
	const label = derived(() => face === WILD ? "1, wild" : String(face));
	$$renderer.push(`<svg${attr_class("die svelte-s28hw6", void 0, {
		"wild": face === WILD,
		"highlight": highlight
	})} viewBox="0 0 24 24" role="img"${attr("aria-label", label())}><rect x="1" y="1" width="22" height="22" rx="5" class="svelte-s28hw6"></rect>`);
	if (face === WILD) $$renderer.push(`<!--[0--><path d="M12 5.5l1.9 4.2 4.6.5-3.4 3.1 1 4.5-4.1-2.3-4.1 2.3 1-4.5-3.4-3.1 4.6-.5z"></path>`);
	else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--><!--[-->`);
	const each_array = ensure_array_like(pips[face]);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let [x, y] = each_array[$$index];
		$$renderer.push(`<circle${attr("cx", x)}${attr("cy", y)} r="2.2"></circle>`);
	}
	$$renderer.push(`<!--]--></svg>`);
}
// src/lib/components/liars-dice/BidForm.svelte
function BidForm($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { lastBid, diceInPlay, onbid, onchallenge } = $$props;
		const raise = run(() => lowestRaise(lastBid, diceInPlay));
		let quantity = raise?.quantity ?? 1;
		let face = raise?.face ?? 2;
		const legal = derived(() => isLegalBid({
			quantity,
			face
		}, lastBid, diceInPlay));
		$$renderer.push(`<form novalidate="" class="svelte-12ufdav">`);
		if (raise) {
			$$renderer.push(`<!--[0--><div><label for="quantity" class="svelte-12ufdav">How many dice?</label> <div class="stepper svelte-12ufdav"><button type="button" aria-label="One fewer" class="svelte-12ufdav">−</button> <input id="quantity" type="number" min="1"${attr("max", diceInPlay)}${attr("value", quantity)} class="svelte-12ufdav"/> <button type="button" aria-label="One more" class="svelte-12ufdav">+</button></div></div> <fieldset class="svelte-12ufdav"><legend class="svelte-12ufdav">Showing which face?</legend> <div class="faces svelte-12ufdav"><!--[-->`);
			const each_array = ensure_array_like(FACES);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let option = each_array[$$index];
				$$renderer.push(`<label${attr_class("face svelte-12ufdav", void 0, { "chosen": face === option })}><input class="visually-hidden svelte-12ufdav" type="radio" name="face"${attr("value", option)}${attr("checked", face === option, true)}/> `);
				Die($$renderer, { face: option });
				$$renderer.push(`<!----></label>`);
			}
			$$renderer.push(`<!--]--></div></fieldset>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="buttons svelte-12ufdav">`);
		if (raise) $$renderer.push(`<!--[0--><button class="button" type="submit"${attr("disabled", !legal(), true)}>Bid ${escape_html(Number.isInteger(quantity) ? bidText({
			quantity,
			face
		}) : "")}</button>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <button class="button liar svelte-12ufdav" type="button"${attr("disabled", !lastBid, true)}>Call liar!</button></div> <p class="dice-note" aria-live="polite">`);
		if (!raise) $$renderer.push(`<!--[0-->The bid can't go any higher, so you have to call liar.`);
		else if (!legal()) $$renderer.push(`<!--[1-->Bid more than ${escape_html(lastBid ? bidText(lastBid) : "zero dice")}, and at most ${escape_html(diceInPlay)} dice.`);
		else $$renderer.push(`<!--[-1-->Ones are wild: they count as every face.`);
		$$renderer.push(`<!--]--></p></form>`);
	});
}
// src/lib/components/liars-dice/CurrentBid.svelte
function CurrentBid($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { players, bid } = $$props;
		$$renderer.push(`<p class="bid svelte-1p98nfw">`);
		if (bid) {
			$$renderer.push(`<!--[0--><span>${escape_html(players[bid.player].name)} bid</span> <strong>${escape_html(bid.quantity)} ×</strong> <span class="die svelte-1p98nfw">`);
			Die($$renderer, { face: bid.face });
			$$renderer.push(`<!----></span>`);
		} else $$renderer.push(`<!--[-1-->No bid yet this round.`);
		$$renderer.push(`<!--]--></p>`);
	});
}
// src/lib/components/liars-dice/PlayerList.svelte
function PlayerList($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { players, turn, phase } = $$props;
		const badge = derived(() => phase === "finished" ? "Winner" : phase === "reveal" ? "Next" : "Turn");
		$$renderer.push(`<h2>Players</h2> <ul class="svelte-15bdkk9"><!--[-->`);
		const each_array = ensure_array_like(players);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let player = each_array[i];
			$$renderer.push(`<li${attr_class("svelte-15bdkk9", void 0, { "turn": i === turn })}><span class="name svelte-15bdkk9">${escape_html(player.name)}</span> `);
			if (i === turn) $$renderer.push(`<!--[0--><span class="badge svelte-15bdkk9">${escape_html(badge())}</span>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <span class="dice-note dice svelte-15bdkk9"><!--[-->`);
			const each_array_1 = ensure_array_like(player.dice);
			for (let j = 0, $$length = each_array_1.length; j < $$length; j++) $$renderer.push(`<span class="cup svelte-15bdkk9" aria-hidden="true"></span>`);
			$$renderer.push(`<!--]--> ${escape_html(player.dice.length === 0 ? "Out" : diceText(player.dice.length))}</span></li>`);
		}
		$$renderer.push(`<!--]--></ul>`);
	});
}
// src/lib/components/liars-dice/Reveal.svelte
function Reveal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { players, result } = $$props;
		$$renderer.push(`<p class="result svelte-yj544x">${escape_html(resultText(players, result))}</p> <ul class="hands svelte-yj544x"><!--[-->`);
		const each_array = ensure_array_like(result.hands);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let hand = each_array[i];
			if (hand.length > 0) {
				$$renderer.push(`<!--[0--><li class="svelte-yj544x"><span class="name svelte-yj544x">${escape_html(players[i].name)}</span> <span class="dice svelte-yj544x"><!--[-->`);
				const each_array_1 = ensure_array_like(hand);
				for (let j = 0, $$length = each_array_1.length; j < $$length; j++) {
					let die = each_array_1[j];
					$$renderer.push(`<span class="die svelte-yj544x">`);
					Die($$renderer, {
						face: die,
						highlight: die === result.bid.face || die === WILD
					});
					$$renderer.push(`<!----></span>`);
				}
				$$renderer.push(`<!--]--></span></li>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></ul> <p class="dice-note svelte-yj544x">Dice with a thick border counted towards the bid.</p>`);
	});
}
// src/lib/components/liars-dice/Setup.svelte
function Setup($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { names = void 0, onstart } = $$props;
		$$renderer.push(`<form class="dice-felt svelte-1jidiwf"><!--[-->`);
		const each_array = ensure_array_like(names);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			$$renderer.push(`<div class="row svelte-1jidiwf"><label${attr("for", `name-${stringify(i)}`)} class="svelte-1jidiwf">Player ${escape_html(i + 1)}</label> <input${attr("id", `name-${stringify(i)}`)} maxlength="20" autocomplete="off"${attr("value", names[i])} class="svelte-1jidiwf"/> `);
			if (names.length > LIARS_DICE.minPlayers) $$renderer.push(`<!--[0--><button class="button button--secondary" type="button">Remove<span class="visually-hidden"> player ${escape_html(i + 1)}</span></button>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
		}
		$$renderer.push(`<!--]--> <div class="buttons svelte-1jidiwf"><button class="button" type="submit">Start game</button> `);
		if (names.length < LIARS_DICE.maxPlayers) $$renderer.push(`<!--[0--><button class="button button--secondary" type="button">Add a player</button>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></form> <h2>How to play</h2> <ol class="svelte-1jidiwf"><li>Everyone rolls ${escape_html(LIARS_DICE.dicePerPlayer)} dice and looks only at their own.</li> <li>On your turn, bid how many dice on the whole table show a face, such as "4 dice showing 3". Ones are wild, so they count too.</li> <li>Each bid has to raise the last one: more dice, or the same number of a higher face.</li> <li>Don't believe the last bid? Call liar. If there are enough dice, you lose one. If not, the bidder does.</li> <li>The last player holding dice wins.</li></ol>`);
		bind_props($$props, { names });
	});
}
// src/routes/games/liars-dice/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let game = { phase: "setup" };
		let names = [
			"Player 1",
			"Player 2",
			"Player 3"
		];
		let error = "";
		const title = derived(() => {
			switch (game.phase) {
				case "setup": return "Who's playing?";
				case "passing": return `Pass the computer to ${game.players[game.turn].name}`;
				case "bidding": return `${game.players[game.turn].name}'s turn`;
				case "reveal": return "The reveal";
				case "finished": return `${game.players[game.turn].name} wins!`;
				default: return game;
			}
		});
		function dispatch(action) {
			try {
				game = play(game, action);
				error = "";
			} catch (problem) {
				error = problem instanceof Error ? problem.message : "Something went wrong.";
			}
		}
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			head("d89w7s", $$renderer, ($$renderer) => {
				$$renderer.title(($$renderer) => {
					$$renderer.push(`<title>Jake Chen · Liar's Dice</title>`);
				});
			});
			$$renderer.push(`<div class="liars-dice"><p class="eyebrow">Liar's Dice${escape_html(game.phase === "setup" ? "" : ` · Round ${game.round}`)}</p> <h1 tabindex="-1" class="svelte-d89w7s">${escape_html(title())}</h1> <div role="alert">`);
			if (error) $$renderer.push(`<!--[0--><p class="error svelte-d89w7s">${escape_html(error)}</p>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div> `);
			if (game.phase === "setup") {
				$$renderer.push("<!--[0-->");
				Setup($$renderer, {
					onstart: () => dispatch({
						type: "start",
						names
					}),
					get names() {
						return names;
					},
					set names($$value) {
						names = $$value;
						$$settled = false;
					}
				});
			} else {
				$$renderer.push(`<!--[-1--><div class="layout svelte-d89w7s"><div class="dice-felt table svelte-d89w7s">`);
				if (game.phase === "passing") {
					$$renderer.push("<!--[0-->");
					CurrentBid($$renderer, {
						players: game.players,
						bid: game.bid
					});
					$$renderer.push(`<!----> <p>Everyone else, look away.</p> <button class="button" type="button">I'm ${escape_html(game.players[game.turn].name)}, show my dice</button>`);
				} else if (game.phase === "bidding") {
					$$renderer.push("<!--[1-->");
					CurrentBid($$renderer, {
						players: game.players,
						bid: game.bid
					});
					$$renderer.push(`<!----> <h2>Your dice</h2> <ul class="hand svelte-d89w7s"><!--[-->`);
					const each_array = ensure_array_like(game.players[game.turn].dice);
					for (let i = 0, $$length = each_array.length; i < $$length; i++) {
						let die = each_array[i];
						$$renderer.push(`<li>`);
						Die($$renderer, { face: die });
						$$renderer.push(`<!----></li>`);
					}
					$$renderer.push(`<!--]--></ul> `);
					BidForm($$renderer, {
						lastBid: game.bid,
						diceInPlay: countDice(game.players),
						onbid: (bid) => dispatch({
							type: "bid",
							bid
						}),
						onchallenge: () => dispatch({ type: "challenge" })
					});
					$$renderer.push(`<!---->`);
				} else {
					$$renderer.push("<!--[-1-->");
					Reveal($$renderer, {
						players: game.players,
						result: game.result
					});
					$$renderer.push(`<!----> `);
					if (game.phase === "reveal") $$renderer.push(`<!--[0--><button class="button" type="button">Next round</button>`);
					else $$renderer.push(`<!--[-1--><button class="button" type="button">Play again</button>`);
					$$renderer.push(`<!--]-->`);
				}
				$$renderer.push(`<!--]--></div> <div>`);
				PlayerList($$renderer, {
					players: game.players,
					turn: game.turn,
					phase: game.phase
				});
				$$renderer.push(`<!----> `);
				if (game.phase !== "finished") $$renderer.push(`<!--[0--><button class="button button--secondary" type="button">New game</button>`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></div></div>`);
			}
			$$renderer.push(`<!--]--></div>`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map