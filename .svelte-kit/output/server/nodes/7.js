

export const index = 7;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/crossword/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/7.CuCS2mXB.js","_app/immutable/chunks/BKops0VI.js","_app/immutable/chunks/DjEd2PCR.js"];
export const stylesheets = ["_app/immutable/assets/7.C93qTn5l.css"];
export const fonts = [];
