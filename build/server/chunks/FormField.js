import { a as derived, f as attr, h as escape_html, r as attributes, u as stringify } from "./server2.js";
// src/lib/components/auth/AuthPanel.svelte
function AuthPanel($$renderer, $$props) {
	/** A server error for the whole form, shown above the fields. */
	let { title, message, children, footer } = $$props;
	$$renderer.push(`<div class="panel svelte-q3fhgz"><p class="eyebrow">Battleship</p> <h1>${escape_html(title)}</h1> `);
	if (message) $$renderer.push(`<!--[0--><p class="message svelte-q3fhgz" role="alert">${escape_html(message)}</p>`);
	else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--> `);
	children($$renderer);
	$$renderer.push(`<!----> <p class="footer svelte-q3fhgz">`);
	footer($$renderer);
	$$renderer.push(`<!----></p></div>`);
}
// src/lib/components/auth/FormField.svelte
function FormField($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { label, name, hint, error, $$slots, $$events, ...input } = $$props;
		const describedBy = derived(() => [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || void 0);
		$$renderer.push(`<div class="field svelte-1tb13wx"><label${attr("for", name)} class="svelte-1tb13wx">${escape_html(label)}</label> <input${attributes({
			id: name,
			name,
			"aria-invalid": error ? "true" : void 0,
			"aria-describedby": describedBy(),
			...input
		}, "svelte-1tb13wx", void 0, void 0, 4)}/> `);
		if (hint) $$renderer.push(`<!--[0--><p class="hint svelte-1tb13wx"${attr("id", `${stringify(name)}-hint`)}>${escape_html(hint)}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (error) $$renderer.push(`<!--[0--><p class="error svelte-1tb13wx"${attr("id", `${stringify(name)}-error`)}>${escape_html(error)}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
export { AuthPanel as n, FormField as t };

//# sourceMappingURL=FormField.js.map