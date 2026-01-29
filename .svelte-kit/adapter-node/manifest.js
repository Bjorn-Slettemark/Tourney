export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["favicon.ico"]),
	mimeTypes: {},
	_: {
		client: {start:"_app/immutable/entry/start.DG3z6x5Z.js",app:"_app/immutable/entry/app.BfXYFSg9.js",imports:["_app/immutable/entry/start.DG3z6x5Z.js","_app/immutable/chunks/mwXBXhbu.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/C_I8WcCG.js","_app/immutable/entry/app.BfXYFSg9.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/vqnPvj_a.js","_app/immutable/chunks/C_I8WcCG.js","_app/immutable/chunks/Bpi4DEAu.js","_app/immutable/chunks/CyHuV0y_.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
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
			__memo(() => import('./nodes/15.js')),
			__memo(() => import('./nodes/16.js')),
			__memo(() => import('./nodes/17.js')),
			__memo(() => import('./nodes/18.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/admin",
				pattern: /^\/admin\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/admin/login",
				pattern: /^\/admin\/login\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/admin/players",
				pattern: /^\/admin\/players\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 6 },
				endpoint: null
			},
			{
				id: "/admin/stations",
				pattern: /^\/admin\/stations\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 7 },
				endpoint: null
			},
			{
				id: "/admin/tournaments",
				pattern: /^\/admin\/tournaments\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 8 },
				endpoint: null
			},
			{
				id: "/admin/tournaments/new",
				pattern: /^\/admin\/tournaments\/new\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 9 },
				endpoint: null
			},
			{
				id: "/admin/tournaments/[id]",
				pattern: /^\/admin\/tournaments\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 10 },
				endpoint: null
			},
			{
				id: "/admin/tournaments/[id]/bracket",
				pattern: /^\/admin\/tournaments\/([^/]+?)\/bracket\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 11 },
				endpoint: null
			},
			{
				id: "/admin/tournaments/[id]/players",
				pattern: /^\/admin\/tournaments\/([^/]+?)\/players\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 12 },
				endpoint: null
			},
			{
				id: "/api/admin/login",
				pattern: /^\/api\/admin\/login\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/admin/login/_server.ts.js'))
			},
			{
				id: "/api/admin/logout",
				pattern: /^\/api\/admin\/logout\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/admin/logout/_server.ts.js'))
			},
			{
				id: "/api/admin/matches/[id]",
				pattern: /^\/api\/admin\/matches\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/admin/matches/_id_/_server.ts.js'))
			},
			{
				id: "/api/admin/tournaments/[id]/form-teams",
				pattern: /^\/api\/admin\/tournaments\/([^/]+?)\/form-teams\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/admin/tournaments/_id_/form-teams/_server.ts.js'))
			},
			{
				id: "/api/admin/tournaments/[id]/generate-bracket",
				pattern: /^\/api\/admin\/tournaments\/([^/]+?)\/generate-bracket\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/admin/tournaments/_id_/generate-bracket/_server.ts.js'))
			},
			{
				id: "/api/admin/tournaments/[id]/reset",
				pattern: /^\/api\/admin\/tournaments\/([^/]+?)\/reset\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/admin/tournaments/_id_/reset/_server.ts.js'))
			},
			{
				id: "/api/admin/tournaments/[id]/seeds",
				pattern: /^\/api\/admin\/tournaments\/([^/]+?)\/seeds\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/admin/tournaments/_id_/seeds/_server.ts.js'))
			},
			{
				id: "/api/display",
				pattern: /^\/api\/display\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/display/_server.ts.js'))
			},
			{
				id: "/api/events",
				pattern: /^\/api\/events\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/events/_server.ts.js'))
			},
			{
				id: "/api/games",
				pattern: /^\/api\/games\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/games/_server.ts.js'))
			},
			{
				id: "/api/players",
				pattern: /^\/api\/players\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/players/_server.ts.js'))
			},
			{
				id: "/api/schedule/[nickname]",
				pattern: /^\/api\/schedule\/([^/]+?)\/?$/,
				params: [{"name":"nickname","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/schedule/_nickname_/_server.ts.js'))
			},
			{
				id: "/api/stations",
				pattern: /^\/api\/stations\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/stations/_server.ts.js'))
			},
			{
				id: "/api/stations/[id]",
				pattern: /^\/api\/stations\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/stations/_id_/_server.ts.js'))
			},
			{
				id: "/api/tournaments",
				pattern: /^\/api\/tournaments\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/tournaments/_server.ts.js'))
			},
			{
				id: "/api/tournaments/[id]",
				pattern: /^\/api\/tournaments\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/tournaments/_id_/_server.ts.js'))
			},
			{
				id: "/api/tournaments/[id]/matches",
				pattern: /^\/api\/tournaments\/([^/]+?)\/matches\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/tournaments/_id_/matches/_server.ts.js'))
			},
			{
				id: "/api/tournaments/[id]/signup",
				pattern: /^\/api\/tournaments\/([^/]+?)\/signup\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/tournaments/_id_/signup/_server.ts.js'))
			},
			{
				id: "/display",
				pattern: /^\/display\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 13 },
				endpoint: null
			},
			{
				id: "/schedule",
				pattern: /^\/schedule\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 14 },
				endpoint: null
			},
			{
				id: "/signup",
				pattern: /^\/signup\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 15 },
				endpoint: null
			},
			{
				id: "/signup/success",
				pattern: /^\/signup\/success\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 16 },
				endpoint: null
			},
			{
				id: "/tournaments",
				pattern: /^\/tournaments\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 17 },
				endpoint: null
			},
			{
				id: "/tournaments/[id]",
				pattern: /^\/tournaments\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 18 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();

export const prerendered = new Set([]);

export const base = "";