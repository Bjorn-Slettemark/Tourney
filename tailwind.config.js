/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				// Status Colors
				live: '#ef4444',
				upcoming: '#f59e0b',
				completed: '#22c55e',
				pending: '#6b7280',
				// UI Colors
				primary: '#6366f1',
				background: '#15121e',
				surface: '#1f1b2e',
				'surface-light': '#2a2540',
				'text-primary': '#f8fafc',
				'text-muted': '#9f8bab',
				accent: '#e85d75',
				// Game Colors
				'mario-kart': '#e60012',
				cs2: '#de9b35',
				smash: '#e60012',
				fifa: '#326295',
				chess: '#769656'
			},
			fontSize: {
				// Display (big screen)
				'display-title': ['3rem', { lineHeight: '1.2', fontWeight: '700' }],
				'display-match': ['1.5rem', { lineHeight: '1.4' }],
				'display-player': ['1.25rem', { lineHeight: '1.4' }]
			}
		}
	},
	plugins: []
};
