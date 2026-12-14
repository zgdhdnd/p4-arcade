import { pt as resolve } from "../../../chunks/internal.js";
import { f as attr, h as escape_html, s as head, u as stringify } from "../../../chunks/server2.js";
import "../../../chunks/forms.js";
import "../../../chunks/paths.js";
import { n as page } from "../../../chunks/state.js";
import { n as AuthPanel, t as FormField } from "../../../chunks/FormField.js";
// src/routes/register/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { form } = $$props;
		let submitting = false;
		head("52fghe", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Jake Chen · Create an account</title>`);
			});
		});
		{
			function footer($$renderer) {
				$$renderer.push(`<!---->Already have an account? <a${attr("href", `${stringify(resolve("/login"))}${stringify(page.url.search)}`)}>Log in</a>`);
			}
			AuthPanel($$renderer, {
				title: "Create an account",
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
						value: form?.email ?? "",
						error: form?.fieldErrors?.email
					});
					$$renderer.push(`<!----> `);
					FormField($$renderer, {
						label: "Username",
						name: "username",
						autocomplete: "username",
						required: true,
						minlength: 2,
						maxlength: 20,
						hint: "Shown to other players. 2 to 20 characters.",
						value: form?.username ?? "",
						error: form?.fieldErrors?.username
					});
					$$renderer.push(`<!----> `);
					FormField($$renderer, {
						label: "Password",
						name: "password",
						type: "password",
						autocomplete: "new-password",
						required: true,
						minlength: 8,
						hint: "At least 8 characters.",
						error: form?.fieldErrors?.password
					});
					$$renderer.push(`<!----> <button class="button" type="submit"${attr("disabled", submitting, true)}>${escape_html("Create account")}</button></form>`);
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