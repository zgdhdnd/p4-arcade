import { pt as resolve } from "../../../chunks/internal.js";
import { f as attr, h as escape_html, s as head, u as stringify } from "../../../chunks/server2.js";
import "../../../chunks/forms.js";
import "../../../chunks/paths.js";
import { n as page } from "../../../chunks/state.js";
import { n as AuthPanel, t as FormField } from "../../../chunks/FormField.js";
// src/routes/login/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { form } = $$props;
		let submitting = false;
		head("1x05zx6", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Jake Chen · Log in</title>`);
			});
		});
		{
			function footer($$renderer) {
				$$renderer.push(`<!---->No account yet? <a${attr("href", `${stringify(resolve("/register"))}${stringify(page.url.search)}`)}>Create one</a>`);
			}
			AuthPanel($$renderer, {
				title: "Log in",
				message: form?.message,
				footer,
				children: ($$renderer) => {
					$$renderer.push(`<form method="POST">`);
					FormField($$renderer, {
						label: "Email",
						name: "email",
						type: "email",
						autocomplete: "email",
						required: true,
						value: form?.email ?? ""
					});
					$$renderer.push(`<!----> `);
					FormField($$renderer, {
						label: "Password",
						name: "password",
						type: "password",
						autocomplete: "current-password",
						required: true
					});
					$$renderer.push(`<!----> <button class="button" type="submit"${attr("disabled", submitting, true)}>${escape_html("Log in")}</button></form>`);
				},
				$$slots: {
					footer: true,
					default: true
				}
			});
		}
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map