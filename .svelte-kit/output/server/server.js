import { create_server } from './index.js';
const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["images/2048-preview.svg","images/arcade-cabinet.avif","images/battleship-preview.svg","images/crossword-preview.png","images/favicon.svg","images/images.jpg","images/liars-dice-preview.svg","robots.txt"]),
	mime_types: {".svg":"image/svg+xml",".avif":"image/avif",".png":"image/png",".jpg":"image/jpeg",".txt":"text/plain"},
	client: {start:"_app/immutable/entry/start.Df4uBj1E.js",app:"_app/immutable/entry/app.CyCYHvM-.js",imports:["_app/immutable/entry/start.Df4uBj1E.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/CRzLMJPS.js","_app/immutable/chunks/KjezBhbS.js","_app/immutable/chunks/BeiLH7tz.js","_app/immutable/chunks/BKops0VI.js","_app/immutable/chunks/Dl--Q2n6.js","_app/immutable/chunks/BadbfJwA.js","_app/immutable/entry/app.CyCYHvM-.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js')),
		__memo(() => import('./nodes/3.js')),
		__memo(() => import('./nodes/4.js')),
		__memo(() => import('./nodes/5.js')),
		__memo(() => import('./nodes/6.js')),
		__memo(() => import('./nodes/7.js')),
		__memo(() => import('./nodes/8.js')),
		__memo(() => import('./nodes/9.js')),
		__memo(() => import('./nodes/10.js')),
		__memo(() => import('./nodes/11.js')),
		__memo(() => import('./nodes/12.js')),
		__memo(() => import('./nodes/13.js')),
		__memo(() => import('./nodes/14.js')),
		__memo(() => import('./nodes/15.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		},
		{
			id: "/2048",
			pattern: /^\/2048\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
			endpoint: null
		},
		{
			id: "/about",
			pattern: /^\/about\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 4 },
			endpoint: null
		},
		{
			id: "/chat",
			pattern: /^\/chat\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 5 },
			endpoint: null
		},
		{
			id: "/contact",
			pattern: /^\/contact\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 6 },
			endpoint: null
		},
		{
			id: "/crossword",
			pattern: /^\/crossword\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 7 },
			endpoint: null
		},
		{
			id: "/games/battleship",
			pattern: /^\/games\/battleship\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 8 },
			endpoint: null
		},
		{
			id: "/games/battleship/[id]",
			pattern: /^\/games\/battleship\/([^/]+?)\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 9 },
			endpoint: null
		},
		{
			id: "/games/battleship/[id]/version",
			pattern: /^\/games\/battleship\/([^/]+?)\/version\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false}],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/games/battleship/_id_/version/_server.ts.js'))
		},
		{
			id: "/games/liars-dice",
			pattern: /^\/games\/liars-dice\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 10 },
			endpoint: null
		},
		{
			id: "/games/liars-dice/[id]",
			pattern: /^\/games\/liars-dice\/([^/]+?)\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 11 },
			endpoint: null
		},
		{
			id: "/high-score",
			pattern: /^\/high-score\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 12 },
			endpoint: null
		},
		{
			id: "/login",
			pattern: /^\/login\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 13 },
			endpoint: null
		},
		{
			id: "/logout",
			pattern: /^\/logout\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 14 },
			endpoint: null
		},
		{
			id: "/register",
			pattern: /^\/register\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 15 },
			endpoint: null
		},
		{
			id: "/ticket",
			pattern: /^\/ticket\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/ticket/_server.ts.js'))
		},
		{
			id: "/wake",
			pattern: /^\/wake\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/wake/_server.ts.js'))
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
export const server = create_server(manifest);