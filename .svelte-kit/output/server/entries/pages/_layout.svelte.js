import { ft as asset, pt as resolve } from "../../chunks/internal.js";
import { a as ensure_array_like, d as attr, i as derived, l as stringify, p as escape_html } from "../../chunks/server2.js";
import { n as page, t as navigating } from "../../chunks/state.js";
import "../../chunks/paths.js";
import "../../chunks/index-server.js";
import "../../chunks/navigation.js";
// src/lib/components/layout/SiteHeader.svelte
function SiteHeader($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { user } = $$props;
		const links = [
			{
				route: "/",
				label: "Home"
			},
			{
				route: "/crossword",
				label: "Crossword"
			},
			{
				route: "/2048",
				label: "2048"
			},
			{
				route: "/games/battleship",
				label: "Battleship"
			},
			{
				route: "/games/liars-dice",
				label: "Liar's Dice"
			},
			{
				route: "/high-score",
				label: "High Scores"
			},
			{
				route: "/chat",
				label: "Chat"
			},
			{
				route: "/about",
				label: "About"
			},
			{
				route: "/contact",
				label: "Contact"
			}
		];
		const isCurrent = (route) => route === "/" ? page.route.id === "/" : (page.route.id ?? "").startsWith(route);
		const returnTo = derived(() => `?redirectTo=${encodeURIComponent(page.url.pathname)}`);
		$$renderer.push(`<header class="site-header svelte-14th6al"><a class="brand svelte-14th6al"${attr("href", resolve("/"))}><img${attr("src", asset("images/favicon.svg"))} width="32" height="32" alt=""/> <span class="brand-text svelte-14th6al">Jake Chen's Arcade</span></a> <nav class="site-nav svelte-14th6al" aria-label="Main"><ul class="nav-list svelte-14th6al"><!--[-->`);
		const each_array = ensure_array_like(links);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let link = each_array[$$index];
			$$renderer.push(`<li class="svelte-14th6al"><a class="nav-link svelte-14th6al"${attr("href", resolve(link.route))}${attr("aria-current", isCurrent(link.route) ? "page" : void 0)}>${escape_html(link.label)}</a></li>`);
		}
		$$renderer.push(`<!--]--></ul></nav> <div class="account svelte-14th6al">`);
		if (user) $$renderer.push(`<!--[0--><span class="username svelte-14th6al"><span class="visually-hidden">Logged in as</span> ${escape_html(user.username)}</span> <form method="POST"${attr("action", resolve("/logout"))}><button class="link-button svelte-14th6al" type="submit">Log out</button></form>`);
		else $$renderer.push(`<!--[-1--><a class="account-link svelte-14th6al"${attr("href", `${stringify(resolve("/login"))}${returnTo()}`)}>Log in</a> <a class="account-link register svelte-14th6al"${attr("href", `${stringify(resolve("/register"))}${returnTo()}`)}>Register</a>`);
		$$renderer.push(`<!--]--></div></header>`);
	});
}
// src/lib/components/layout/SiteFooter.svelte
function SiteFooter($$renderer) {
	$$renderer.push(`<footer class="site-footer svelte-1c5q26z"><p class="svelte-1c5q26z">© 2026 Jake Chen</p></footer>`);
}
// src/lib/components/layout/WakeBanner.svelte
function WakeBanner($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let waking = page.status === 503;
		$$renderer.push(`<div role="status">`);
		if (waking) $$renderer.push(`<!--[0--><p class="banner svelte-cm90g9">Waking up the game server. This can take up to a minute.</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/routes/+layout.svelte
function _layout($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data, children } = $$props;
		$$renderer.push(`<a class="skip-link svelte-12qhfyh" href="#main">Skip to content</a> `);
		SiteHeader($$renderer, { user: data.user });
		$$renderer.push(`<!----> `);
		WakeBanner($$renderer, {});
		$$renderer.push(`<!----> `);
		if (navigating.to) $$renderer.push(`<!--[0--><div class="loading svelte-12qhfyh" role="status"><span class="bar svelte-12qhfyh" aria-hidden="true"></span> <span class="visually-hidden">Loading…</span></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <main id="main" class="container svelte-12qhfyh" tabindex="-1"${attr("aria-busy", navigating.to ? "true" : void 0)}>`);
		children($$renderer);
		$$renderer.push(`<!----></main> `);
		SiteFooter($$renderer, {});
		$$renderer.push(`<!---->`);
	});
}
export { _layout as default };

//# sourceMappingURL=_layout.svelte.js.map