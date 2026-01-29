import { writable } from 'svelte/store';

export interface RealtimeData {
	tournaments: unknown[];
	lastUpdate: string | null;
	connected: boolean;
}

function createRealtimeStore() {
	const { subscribe, set, update } = writable<RealtimeData>({
		tournaments: [],
		lastUpdate: null,
		connected: false
	});

	let eventSource: EventSource | null = null;
	let reconnectTimeout: ReturnType<typeof setTimeout> | null = null;

	function connect() {
		if (typeof window === 'undefined') return;

		// Close existing connection
		if (eventSource) {
			eventSource.close();
		}

		eventSource = new EventSource('/api/events');

		eventSource.onopen = () => {
			update((state) => ({ ...state, connected: true }));
		};

		eventSource.onmessage = (event) => {
			try {
				const data = JSON.parse(event.data);

				if (data.type === 'init' || data.type === 'update') {
					update((state) => ({
						...state,
						tournaments: data.tournaments || state.tournaments,
						lastUpdate: new Date().toISOString()
					}));
				}
			} catch (error) {
				console.error('SSE parse error:', error);
			}
		};

		eventSource.onerror = () => {
			update((state) => ({ ...state, connected: false }));

			// Try to reconnect after 5 seconds
			if (reconnectTimeout) clearTimeout(reconnectTimeout);
			reconnectTimeout = setTimeout(connect, 5000);
		};
	}

	function disconnect() {
		if (eventSource) {
			eventSource.close();
			eventSource = null;
		}
		if (reconnectTimeout) {
			clearTimeout(reconnectTimeout);
			reconnectTimeout = null;
		}
		update((state) => ({ ...state, connected: false }));
	}

	return {
		subscribe,
		connect,
		disconnect
	};
}

export const realtime = createRealtimeStore();
