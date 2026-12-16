import * as server from '../entries/pages/high-score/_page.server.ts.js';

export const index = 12;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/high-score/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/high-score/+page.server.ts";
export const imports = ["_app/immutable/nodes/12.DroPwlNm.js","_app/immutable/chunks/BKops0VI.js"];
export const stylesheets = ["_app/immutable/assets/12.qvjue2ml.css"];
export const fonts = [];
