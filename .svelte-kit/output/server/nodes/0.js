import * as server from '../entries/pages/_layout.server.ts.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { server };
export const server_id = "src/routes/+layout.server.ts";
export const imports = ["_app/immutable/nodes/0.C6kgytDE.js","_app/immutable/chunks/hAO9wEQ1.js","_app/immutable/chunks/Dl--Q2n6.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/Bh2B8VEH.js","_app/immutable/chunks/DitD0XYl.js","_app/immutable/chunks/Dl-f54hP.js","_app/immutable/chunks/BNP9vo3v.js"];
export const stylesheets = ["_app/immutable/assets/0.BAuVfBbp.css"];
export const fonts = [];
