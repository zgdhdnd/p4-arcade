

export const index = 6;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/contact/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/6.w23WxSXn.js","_app/immutable/chunks/BKops0VI.js"];
export const stylesheets = ["_app/immutable/assets/6.DBS2BLqz.css"];
export const fonts = [];
