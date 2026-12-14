

export const index = 6;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/crossword/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/6.C3Lcgl7S.js","_app/immutable/chunks/hAO9wEQ1.js","_app/immutable/chunks/DjEd2PCR.js"];
export const stylesheets = ["_app/immutable/assets/6.C93qTn5l.css"];
export const fonts = [];
