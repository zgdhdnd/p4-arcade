import * as server from '../entries/pages/games/battleship/_id_/_page.server.ts.js';

export const index = 8;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/games/battleship/_id_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/games/battleship/[id]/+page.server.ts";
export const imports = ["_app/immutable/nodes/8.DcEA4kF_.js","_app/immutable/chunks/hAO9wEQ1.js","_app/immutable/chunks/Dl--Q2n6.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/BwuredOt.js","_app/immutable/chunks/B3E32uoY.js","_app/immutable/chunks/Bh2B8VEH.js","_app/immutable/chunks/Dl-f54hP.js"];
export const stylesheets = ["_app/immutable/assets/8.ClG43hZ3.css"];
export const fonts = [];
