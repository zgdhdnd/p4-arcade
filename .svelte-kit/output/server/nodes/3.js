

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/2048/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/3.JfmBpePN.js","_app/immutable/chunks/BKops0VI.js","_app/immutable/chunks/DjEd2PCR.js"];
export const stylesheets = ["_app/immutable/assets/3.CLVhGHzg.css"];
export const fonts = [];
