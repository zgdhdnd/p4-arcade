import * as server from '../entries/pages/games/liars-dice/_id_/_page.server.ts.js';

export const index = 10;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/games/liars-dice/_id_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/games/liars-dice/[id]/+page.server.ts";
export const imports = ["_app/immutable/nodes/10.BpE5nodb.js","_app/immutable/chunks/hAO9wEQ1.js","_app/immutable/chunks/Dl--Q2n6.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/Bh2B8VEH.js","_app/immutable/chunks/BNP9vo3v.js","_app/immutable/chunks/Dl-f54hP.js","_app/immutable/chunks/1c1nWmq0.js","_app/immutable/chunks/DitD0XYl.js"];
export const stylesheets = ["_app/immutable/assets/10.Bhe0hZY7.css"];
export const fonts = [];
