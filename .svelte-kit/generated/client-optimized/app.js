export { matchers } from './matchers.js';

export const nodes = [
	() => import('./nodes/0'),
	() => import('./nodes/1'),
	() => import('./nodes/2'),
	() => import('./nodes/3'),
	() => import('./nodes/4'),
	() => import('./nodes/5'),
	() => import('./nodes/6'),
	() => import('./nodes/7'),
	() => import('./nodes/8'),
	() => import('./nodes/9'),
	() => import('./nodes/10'),
	() => import('./nodes/11'),
	() => import('./nodes/12'),
	() => import('./nodes/13'),
	() => import('./nodes/14'),
	() => import('./nodes/15'),
	() => import('./nodes/16'),
	() => import('./nodes/17'),
	() => import('./nodes/18')
];

export const server_loads = [2];

export const dictionary = {
		"/": [~3],
		"/admin": [~4,[2]],
		"/admin/login": [5,[2]],
		"/admin/players": [~6,[2]],
		"/admin/stations": [~7,[2]],
		"/admin/tournaments": [~8,[2]],
		"/admin/tournaments/new": [~9,[2]],
		"/admin/tournaments/[id]": [~10,[2]],
		"/admin/tournaments/[id]/bracket": [~11,[2]],
		"/admin/tournaments/[id]/players": [~12,[2]],
		"/display": [~13],
		"/schedule": [14],
		"/signup": [~15],
		"/signup/success": [16],
		"/tournaments": [~17],
		"/tournaments/[id]": [~18]
	};

export const hooks = {
	handleError: (({ error }) => { console.error(error) }),
	
	reroute: (() => {}),
	transport: {}
};

export const decoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.decode]));
export const encoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.encode]));

export const hash = false;

export const decode = (type, value) => decoders[type](value);

export { default as root } from '../root.js';