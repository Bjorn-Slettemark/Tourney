const manifest = (() => {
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
			__memo(() => import('./chunks/0-rI6s8dbC.js')),
			__memo(() => import('./chunks/1-6GLjgDzz.js')),
			__memo(() => import('./chunks/2-Fl2l0wll.js')),
			__memo(() => import('./chunks/3-CodTZW6R.js')),
			__memo(() => import('./chunks/4-CElzsqHT.js')),
			__memo(() => import('./chunks/5-CLe9nrx1.js')),
			__memo(() => import('./chunks/6-m90KCpB-.js')),
			__memo(() => import('./chunks/7-BRjbuWdn.js')),
			__memo(() => import('./chunks/8-XGdPoOks.js')),
			__memo(() => import('./chunks/9-DlwVhpx4.js')),
			__memo(() => import('./chunks/10-D9VfsADQ.js')),
			__memo(() => import('./chunks/11-mJ6ieZVh.js')),
			__memo(() => import('./chunks/12-Due8AG4v.js')),
			__memo(() => import('./chunks/13-BLh3ElRo.js')),
			__memo(() => import('./chunks/14-BUFfZa57.js')),
			__memo(() => import('./chunks/15-De9KYPmt.js')),
			__memo(() => import('./chunks/16-BU3aM2E2.js')),
			__memo(() => import('./chunks/17-BNOF7xAe.js')),
			__memo(() => import('./chunks/18-Khpkar25.js'))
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
				endpoint: __memo(() => import('./chunks/_server.ts-BPgcEOR_.js'))
			},
			{
				id: "/api/admin/logout",
				pattern: /^\/api\/admin\/logout\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-DCiH9HOp.js'))
			},
			{
				id: "/api/admin/matches/[id]",
				pattern: /^\/api\/admin\/matches\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-D1QjedD8.js'))
			},
			{
				id: "/api/admin/tournaments/[id]/form-teams",
				pattern: /^\/api\/admin\/tournaments\/([^/]+?)\/form-teams\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-Bv9WGErl.js'))
			},
			{
				id: "/api/admin/tournaments/[id]/generate-bracket",
				pattern: /^\/api\/admin\/tournaments\/([^/]+?)\/generate-bracket\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-De1iJd0z.js'))
			},
			{
				id: "/api/admin/tournaments/[id]/reset",
				pattern: /^\/api\/admin\/tournaments\/([^/]+?)\/reset\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-CnmvNwmj.js'))
			},
			{
				id: "/api/admin/tournaments/[id]/seeds",
				pattern: /^\/api\/admin\/tournaments\/([^/]+?)\/seeds\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-hXhY79Qk.js'))
			},
			{
				id: "/api/display",
				pattern: /^\/api\/display\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-Bh0V9RC3.js'))
			},
			{
				id: "/api/events",
				pattern: /^\/api\/events\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-2PBt3YIy.js'))
			},
			{
				id: "/api/games",
				pattern: /^\/api\/games\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-YZqVtXCr.js'))
			},
			{
				id: "/api/players",
				pattern: /^\/api\/players\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-BOG2svg-.js'))
			},
			{
				id: "/api/schedule/[nickname]",
				pattern: /^\/api\/schedule\/([^/]+?)\/?$/,
				params: [{"name":"nickname","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-Bb6P5wR8.js'))
			},
			{
				id: "/api/stations",
				pattern: /^\/api\/stations\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-CxxFI1UN.js'))
			},
			{
				id: "/api/stations/[id]",
				pattern: /^\/api\/stations\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-BSC_Aq_F.js'))
			},
			{
				id: "/api/tournaments",
				pattern: /^\/api\/tournaments\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-7sDmR6Tm.js'))
			},
			{
				id: "/api/tournaments/[id]",
				pattern: /^\/api\/tournaments\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-HyzPbK3V.js'))
			},
			{
				id: "/api/tournaments/[id]/matches",
				pattern: /^\/api\/tournaments\/([^/]+?)\/matches\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-BUYCyNPn.js'))
			},
			{
				id: "/api/tournaments/[id]/signup",
				pattern: /^\/api\/tournaments\/([^/]+?)\/signup\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-BL4aY5xz.js'))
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

const prerendered = new Set([]);

const base = "";

export { base, manifest, prerendered };
//# sourceMappingURL=manifest.js.map
