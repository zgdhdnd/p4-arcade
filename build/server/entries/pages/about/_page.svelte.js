import { ft as asset } from "../../../chunks/internal.js";
import { a as ensure_array_like, d as attr, o as head, p as escape_html } from "../../../chunks/server2.js";
import "../../../chunks/paths.js";
// src/lib/components/about/TagList.svelte
function TagList($$renderer, $$props) {
	let { tags } = $$props;
	$$renderer.push(`<ul class="tags svelte-1r0rcye"><!--[-->`);
	const each_array = ensure_array_like(tags);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let tag = each_array[$$index];
		$$renderer.push(`<li class="svelte-1r0rcye">${escape_html(tag)}</li>`);
	}
	$$renderer.push(`<!--]--></ul>`);
}
// src/routes/about/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const coursework = [
			"Web Programming",
			"Data Structures & Algorithms",
			"Digital Circuits",
			"Computer Architecture",
			"Human-Computer Interaction"
		];
		const skills = [
			"HTML",
			"CSS",
			"JavaScript",
			"TypeScript",
			"Svelte",
			"Python",
			"Java",
			"C",
			"SystemVerilog",
			"Git & GitHub",
			"Figma",
			"Linux"
		];
		head("cwls5q", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Jake Chen · About</title>`);
			});
		});
		$$renderer.push(`<div class="intro svelte-cwls5q"><img class="intro__photo svelte-cwls5q"${attr("src", asset("images/images.jpg"))} width="160" height="160" alt="Illustrated portrait of Jake Chen"/> <div class="svelte-cwls5q"><p class="eyebrow">About</p> <h1>About me</h1> <p class="lead">I'm a computer engineering student who likes working where hardware meets the screen. I care
			about interfaces that feel obvious, code the next person can read, and puzzles of almost every
			kind.</p></div></div> <section class="block svelte-cwls5q" aria-labelledby="experience-heading"><h2 id="experience-heading">Experience</h2> <article><h3>Campus Makerspace</h3> <h4 class="svelte-cwls5q">Student Technician</h4> <p class="meta svelte-cwls5q">Part-time · September 2030 to present</p> <p>I help students get their projects off the ground: training people on the laser cutter and 3D
			printers, debugging circuits at the help desk, and keeping the equipment running.</p> <h5 class="svelte-cwls5q">Selected projects</h5> <ul><li><h6 class="svelte-cwls5q">Arcade controller kit</h6> A joystick and button panel that plugs into an FPGA board over USB, now used in two intro lab
				sections.</li> <li><h6 class="svelte-cwls5q">Equipment booking pages</h6> Rebuilt the makerspace's sign-up pages so they work on phones and with screen readers.</li></ul></article></section> <section class="block svelte-cwls5q" aria-labelledby="education-heading"><h2 id="education-heading">Education</h2> <article><h3>Northeastern University</h3> <h4 class="svelte-cwls5q">M.S. in Computer Science</h4> <p class="meta svelte-cwls5q">Expected June 2028</p> <h5 class="svelte-cwls5q">Relevant coursework</h5> `);
		TagList($$renderer, { tags: coursework });
		$$renderer.push(`<!----></article></section> <section class="block svelte-cwls5q" aria-labelledby="skills-heading"><h2 id="skills-heading">Skills</h2> `);
		TagList($$renderer, { tags: skills });
		$$renderer.push(`<!----></section> <section class="block svelte-cwls5q" aria-labelledby="outside-heading"><h2 id="outside-heading">Outside of class</h2> <p>You can usually find me doing the daily crossword (slowly), bouldering, or hunting for the best
		bowl of noodles in town. I also collect old handheld games, which is partly why this site turned
		into an arcade.</p></section>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map