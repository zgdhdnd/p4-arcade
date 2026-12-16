import * as server from '../entries/pages/games/liars-dice/_id_/_page.server.ts.js';

export const index = 11;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/games/liars-dice/_id_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/games/liars-dice/[id]/+page.server.ts";
export const imports = ["_app/immutable/nodes/11.C2SFjiAx.js","_app/immutable/chunks/BKops0VI.js","_app/immutable/chunks/Dl--Q2n6.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/BadbfJwA.js","_app/immutable/chunks/BeiLH7tz.js","_app/immutable/chunks/Dl-f54hP.js","_app/immutable/chunks/1c1nWmq0.js","_app/immutable/chunks/DRiBT4C3.js"];
export const stylesheets = ["_app/immutable/assets/11.Bhe0hZY7.css"];
export const fonts = [];
