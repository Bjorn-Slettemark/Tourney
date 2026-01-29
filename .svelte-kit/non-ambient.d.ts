
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	export interface AppTypes {
		RouteId(): "/" | "/admin" | "/admin/login" | "/admin/players" | "/admin/stations" | "/admin/tournaments" | "/admin/tournaments/new" | "/admin/tournaments/[id]" | "/admin/tournaments/[id]/bracket" | "/admin/tournaments/[id]/players" | "/api" | "/api/admin" | "/api/admin/login" | "/api/admin/logout" | "/api/admin/matches" | "/api/admin/matches/[id]" | "/api/admin/tournaments" | "/api/admin/tournaments/[id]" | "/api/admin/tournaments/[id]/form-teams" | "/api/admin/tournaments/[id]/generate-bracket" | "/api/admin/tournaments/[id]/reset" | "/api/admin/tournaments/[id]/seeds" | "/api/display" | "/api/events" | "/api/games" | "/api/players" | "/api/schedule" | "/api/schedule/[nickname]" | "/api/stations" | "/api/stations/[id]" | "/api/tournaments" | "/api/tournaments/[id]" | "/api/tournaments/[id]/matches" | "/api/tournaments/[id]/signup" | "/display" | "/schedule" | "/signup" | "/signup/success" | "/tournaments" | "/tournaments/[id]";
		RouteParams(): {
			"/admin/tournaments/[id]": { id: string };
			"/admin/tournaments/[id]/bracket": { id: string };
			"/admin/tournaments/[id]/players": { id: string };
			"/api/admin/matches/[id]": { id: string };
			"/api/admin/tournaments/[id]": { id: string };
			"/api/admin/tournaments/[id]/form-teams": { id: string };
			"/api/admin/tournaments/[id]/generate-bracket": { id: string };
			"/api/admin/tournaments/[id]/reset": { id: string };
			"/api/admin/tournaments/[id]/seeds": { id: string };
			"/api/schedule/[nickname]": { nickname: string };
			"/api/stations/[id]": { id: string };
			"/api/tournaments/[id]": { id: string };
			"/api/tournaments/[id]/matches": { id: string };
			"/api/tournaments/[id]/signup": { id: string };
			"/tournaments/[id]": { id: string }
		};
		LayoutParams(): {
			"/": { id?: string; nickname?: string };
			"/admin": { id?: string };
			"/admin/login": Record<string, never>;
			"/admin/players": Record<string, never>;
			"/admin/stations": Record<string, never>;
			"/admin/tournaments": { id?: string };
			"/admin/tournaments/new": Record<string, never>;
			"/admin/tournaments/[id]": { id: string };
			"/admin/tournaments/[id]/bracket": { id: string };
			"/admin/tournaments/[id]/players": { id: string };
			"/api": { id?: string; nickname?: string };
			"/api/admin": { id?: string };
			"/api/admin/login": Record<string, never>;
			"/api/admin/logout": Record<string, never>;
			"/api/admin/matches": { id?: string };
			"/api/admin/matches/[id]": { id: string };
			"/api/admin/tournaments": { id?: string };
			"/api/admin/tournaments/[id]": { id: string };
			"/api/admin/tournaments/[id]/form-teams": { id: string };
			"/api/admin/tournaments/[id]/generate-bracket": { id: string };
			"/api/admin/tournaments/[id]/reset": { id: string };
			"/api/admin/tournaments/[id]/seeds": { id: string };
			"/api/display": Record<string, never>;
			"/api/events": Record<string, never>;
			"/api/games": Record<string, never>;
			"/api/players": Record<string, never>;
			"/api/schedule": { nickname?: string };
			"/api/schedule/[nickname]": { nickname: string };
			"/api/stations": { id?: string };
			"/api/stations/[id]": { id: string };
			"/api/tournaments": { id?: string };
			"/api/tournaments/[id]": { id: string };
			"/api/tournaments/[id]/matches": { id: string };
			"/api/tournaments/[id]/signup": { id: string };
			"/display": Record<string, never>;
			"/schedule": Record<string, never>;
			"/signup": Record<string, never>;
			"/signup/success": Record<string, never>;
			"/tournaments": { id?: string };
			"/tournaments/[id]": { id: string }
		};
		Pathname(): "/" | "/admin" | "/admin/" | "/admin/login" | "/admin/login/" | "/admin/players" | "/admin/players/" | "/admin/stations" | "/admin/stations/" | "/admin/tournaments" | "/admin/tournaments/" | "/admin/tournaments/new" | "/admin/tournaments/new/" | `/admin/tournaments/${string}` & {} | `/admin/tournaments/${string}/` & {} | `/admin/tournaments/${string}/bracket` & {} | `/admin/tournaments/${string}/bracket/` & {} | `/admin/tournaments/${string}/players` & {} | `/admin/tournaments/${string}/players/` & {} | "/api" | "/api/" | "/api/admin" | "/api/admin/" | "/api/admin/login" | "/api/admin/login/" | "/api/admin/logout" | "/api/admin/logout/" | "/api/admin/matches" | "/api/admin/matches/" | `/api/admin/matches/${string}` & {} | `/api/admin/matches/${string}/` & {} | "/api/admin/tournaments" | "/api/admin/tournaments/" | `/api/admin/tournaments/${string}` & {} | `/api/admin/tournaments/${string}/` & {} | `/api/admin/tournaments/${string}/form-teams` & {} | `/api/admin/tournaments/${string}/form-teams/` & {} | `/api/admin/tournaments/${string}/generate-bracket` & {} | `/api/admin/tournaments/${string}/generate-bracket/` & {} | `/api/admin/tournaments/${string}/reset` & {} | `/api/admin/tournaments/${string}/reset/` & {} | `/api/admin/tournaments/${string}/seeds` & {} | `/api/admin/tournaments/${string}/seeds/` & {} | "/api/display" | "/api/display/" | "/api/events" | "/api/events/" | "/api/games" | "/api/games/" | "/api/players" | "/api/players/" | "/api/schedule" | "/api/schedule/" | `/api/schedule/${string}` & {} | `/api/schedule/${string}/` & {} | "/api/stations" | "/api/stations/" | `/api/stations/${string}` & {} | `/api/stations/${string}/` & {} | "/api/tournaments" | "/api/tournaments/" | `/api/tournaments/${string}` & {} | `/api/tournaments/${string}/` & {} | `/api/tournaments/${string}/matches` & {} | `/api/tournaments/${string}/matches/` & {} | `/api/tournaments/${string}/signup` & {} | `/api/tournaments/${string}/signup/` & {} | "/display" | "/display/" | "/schedule" | "/schedule/" | "/signup" | "/signup/" | "/signup/success" | "/signup/success/" | "/tournaments" | "/tournaments/" | `/tournaments/${string}` & {} | `/tournaments/${string}/` & {};
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/favicon.ico" | string & {};
	}
}