

export const index = 5;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/contact/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/5.BV2UE_vT.js","_app/immutable/chunks/hAO9wEQ1.js"];
export const stylesheets = ["_app/immutable/assets/5.DBS2BLqz.css"];
export const fonts = [];
