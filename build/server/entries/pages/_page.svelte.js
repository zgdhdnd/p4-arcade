import { ft as asset, pt as resolve } from "../../chunks/internal.js";
import { f as attr, h as escape_html, l as spread_props, o as ensure_array_like, s as head, t as attr_class } from "../../chunks/server2.js";
import "../../chunks/paths.js";
// src/lib/components/home/GameCard.svelte
function GameCard($$renderer, $$props) {
	/** Leave out for a cabinet that isn't plugged in yet. */
	let { title, description, image, href } = $$props;
	$$renderer.push(`<article${attr_class("card svelte-1cva2e4", void 0, { "locked": !href })}><img${attr("src", image)} width="240" height="150" alt="" class="svelte-1cva2e4"/> <h3 class="svelte-1cva2e4">`);
	if (href) $$renderer.push(`<!--[0--><a${attr("href", href)} class="svelte-1cva2e4">${escape_html(title)}</a>`);
	else $$renderer.push(`<!--[-1-->${escape_html(title)}`);
	$$renderer.push(`<!--]--></h3> <p class="svelte-1cva2e4">${escape_html(description)}</p></article>`);
}
// src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const games = [
			{
				title: "Game 1: Dev Mini",
				description: "A five-by-five crossword with ten clues about the web and beyond.",
				image: asset("images/crossword-preview.png"),
				href: resolve("/crossword")
			},
			{
				title: "Game 2: 2048",
				description: "Slide, merge and chase the 2048 tile. Your best score sticks around.",
				image: asset("images/2048-preview.svg"),
				href: resolve("/2048")
			},
			{
				title: "Game 3: Battleship",
				description: "Hide your fleet and sink theirs. A two-player game with accounts and saved games.",
				image: asset("images/battleship-preview.svg"),
				href: resolve("/games/battleship")
			},
			{
				title: "Game 4: Liar's Dice",
				description: "Bid, bluff and call liar. Three to six friends share one computer.",
				image: asset("images/liars-dice-preview.svg"),
				href: resolve("/games/liars-dice")
			}
		];
		head("1uha8ag", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Jake Chen · Arcade</title>`);
			});
		});
		$$renderer.push(`<section class="hero svelte-1uha8ag"><div><p class="eyebrow">Welcome to the arcade</p> <h1>Hi, I'm Jake. I build small, careful things for the web.</h1> <p class="lead">This is my corner of the internet: four games (two you play with friends), plus a little about who I am
			and how to reach me.</p> <p class="hero__buttons svelte-1uha8ag"><a class="button"${attr("href", resolve("/2048"))}>Play 2048</a> <a class="button button--secondary"${attr("href", resolve("/crossword"))}>Try the mini crossword</a></p></div> <img class="hero__art svelte-1uha8ag"${attr("src", asset("images/arcade-cabinet.avif"))} width="320" height="420" alt=""/></section> <section aria-labelledby="games-heading"><h2 id="games-heading">Now playing</h2> <p>All 4 cabinets are plugged in.</p> <ul class="card-grid"><!--[-->`);
		const each_array = ensure_array_like(games);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let game = each_array[$$index];
			$$renderer.push(`<li>`);
			GameCard($$renderer, spread_props([game]));
			$$renderer.push(`<!----></li>`);
		}
		$$renderer.push(`<!--]--></ul></section>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map