import { pt as resolve } from "../../chunks/internal.js";
import { d as attr, i as derived, l as stringify, o as head, p as escape_html } from "../../chunks/server2.js";
import { n as page } from "../../chunks/state.js";
import "../../chunks/paths.js";
// src/routes/+error.svelte
function _error($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const titles = {
			401: "Log in to see this",
			403: "This isn't your game",
			404: "Page not found",
			409: "You can't join this game",
			503: "The game server is asleep"
		};
		const title = derived(() => titles[page.status] ?? "Something went wrong");
		const lobby = derived(() => page.url.pathname.startsWith("/games/liars-dice") ? {
			href: resolve("/games/liars-dice"),
			name: "Liar's Dice"
		} : {
			href: resolve("/games/battleship"),
			name: "Battleship"
		});
		head("1j96wlh", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Jake Chen · ${escape_html(title())}</title>`);
			});
		});
		$$renderer.push(`<p class="eyebrow">Error ${escape_html(page.status)}</p> <h1>${escape_html(title())}</h1> <p class="lead">${escape_html(page.error?.message)}</p> <p class="actions svelte-1j96wlh">`);
		if (page.status === 401) $$renderer.push(`<!--[0--><a class="button"${attr("href", `${stringify(resolve("/login"))}?redirectTo=${stringify(encodeURIComponent(page.url.pathname))}`)}>Log in</a>`);
		else if (page.status === 503) $$renderer.push(`<!--[1--><a class="button"${attr("href", page.url.pathname)}>Try again</a>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <a class="button button--secondary"${attr("href", lobby().href)}>Back to ${escape_html(lobby().name)}</a> <a class="button button--secondary"${attr("href", resolve("/"))}>Home</a></p>`);
	});
}
export { _error as default };

//# sourceMappingURL=_error.svelte.js.map