

export const index = 5;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/chat/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/5.Xp6ammER.js","_app/immutable/chunks/BKops0VI.js","_app/immutable/chunks/Dl--Q2n6.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/Dl-f54hP.js"];
export const stylesheets = ["_app/immutable/assets/5.BvDUpPqL.css"];
export const fonts = [];
