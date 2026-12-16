import * as server from '../entries/pages/games/battleship/_page.server.ts.js';

export const index = 8;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/games/battleship/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/games/battleship/+page.server.ts";
export const imports = ["_app/immutable/nodes/8.k31pkuHV.js","_app/immutable/chunks/BKops0VI.js","_app/immutable/chunks/Dl--Q2n6.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/NASdDhUV.js","_app/immutable/chunks/BeiLH7tz.js","_app/immutable/chunks/BadbfJwA.js","_app/immutable/chunks/Dl-f54hP.js"];
export const stylesheets = ["_app/immutable/assets/8.B_3Su4xc.css"];
export const fonts = [];
