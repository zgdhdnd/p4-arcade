import { a as ensure_array_like, c as spread_props, d as attr, o as head, p as escape_html } from "../../../chunks/server2.js";
// src/lib/components/contact/ContactCard.svelte
function ContactCard($$renderer, $$props) {
	let { channel, href, label, note } = $$props;
	$$renderer.push(`<li class="card"><h3>${escape_html(channel)}</h3> <p><a${attr("href", href)} class="svelte-1fgh4x5">${escape_html(label)}</a></p> <p>${escape_html(note)}</p></li>`);
}
// src/routes/contact/+page.svelte
function _page($$renderer) {
	const channels = [
		{
			channel: "Email",
			href: "mailto:jake.chen@arcade.com",
			label: "jake.chen@arcade.com",
			note: "Best for anything time-sensitive. I reply within two days."
		},
		{
			channel: "GitHub",
			href: "https://github.com/my_arcade",
			label: "github.com/my_arcade",
			note: "The code for this site and everything else I'm building."
		},
		{
			channel: "LinkedIn",
			href: "https://www.linkedin.com/in/me",
			label: "linkedin.com/in/me",
			note: "Experience, education and the occasional update."
		}
	];
	const reasons = [
		"Internships, part-time roles or research positions",
		"Teaming up on a game, a puzzle or a hardware project",
		"Feedback on this site"
	];
	head("1bv7ezn", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Jake Chen · Contact</title>`);
		});
	});
	$$renderer.push(`<p class="eyebrow">Contact</p> <h1>Let's talk</h1> <p class="lead">I'm looking for software and web internships for summer 2030, and I'm always happy to chat about
	puzzles and games. Email is the fastest way to reach me.</p> <section aria-labelledby="channels-heading"><h2 id="channels-heading">Where to find me</h2> <ul class="card-grid"><!--[-->`);
	const each_array = ensure_array_like(channels);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let channel = each_array[$$index];
		ContactCard($$renderer, spread_props([channel]));
	}
	$$renderer.push(`<!--]--></ul></section> <section class="reasons svelte-1bv7ezn" aria-labelledby="reasons-heading"><h2 id="reasons-heading">Good reasons to reach out</h2> <ul><!--[-->`);
	const each_array_1 = ensure_array_like(reasons);
	for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
		let reason = each_array_1[$$index_1];
		$$renderer.push(`<li class="svelte-1bv7ezn">${escape_html(reason)}</li>`);
	}
	$$renderer.push(`<!--]--></ul></section>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map