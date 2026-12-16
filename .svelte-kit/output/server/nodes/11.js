import * as server from '../entries/pages/high-score/_page.server.ts.js';

export const index = 11;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/high-score/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/high-score/+page.server.ts";
export const imports = ["_app/immutable/nodes/11.BCJDXhxM.js","_app/immutable/chunks/hAO9wEQ1.js"];
export const stylesheets = ["_app/immutable/assets/11.qvjue2ml.css"];
export const fonts = [];
