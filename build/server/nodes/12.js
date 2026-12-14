import * as server from '../entries/pages/register/_page.server.ts.js';

export const index = 12;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/register/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/register/+page.server.ts";
export const imports = ["_app/immutable/nodes/12.CqGJY9Nu.js","_app/immutable/chunks/hAO9wEQ1.js","_app/immutable/chunks/Dl--Q2n6.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/Bh2B8VEH.js","_app/immutable/chunks/BwuredOt.js","_app/immutable/chunks/B3E32uoY.js","_app/immutable/chunks/Dl-f54hP.js","_app/immutable/chunks/DitD0XYl.js","_app/immutable/chunks/K3WzCUGr.js"];
export const stylesheets = ["_app/immutable/assets/FormField.CJrZ4Nlt.css"];
export const fonts = [];
