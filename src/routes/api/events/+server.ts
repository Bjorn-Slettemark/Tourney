import type { RequestHandler } from '@sveltejs/kit';
import db from '$lib/server/db';

// Simple event emitter for real-time updates
const clients = new Set<ReadableStreamDefaultController>();

// Prefix with underscore for internal use (not exported as endpoint)
export function _notifyClients(data: unknown) {
	const message = `data: ${JSON.stringify(data)}\n\n`;
	for (const controller of clients) {
		try {
			controller.enqueue(new TextEncoder().encode(message));
		} catch {
			clients.delete(controller);
		}
	}
}

export const GET: RequestHandler = async ({ request }) => {
	const stream = new ReadableStream({
		start(controller) {
			clients.add(controller);

			// Send initial data
			const tournaments = db
				.prepare(
					`
				SELECT 
					t.*,
					g.name as game_name,
					(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count
				FROM tournaments t
				LEFT JOIN games g ON t.game_id = g.id
				WHERE t.status = 'in_progress'
			`
				)
				.all();

			const initialData = {
				type: 'init',
				tournaments,
				timestamp: new Date().toISOString()
			};

			controller.enqueue(new TextEncoder().encode(`data: ${JSON.stringify(initialData)}\n\n`));

			// Heartbeat every 30 seconds to keep connection alive
			const heartbeat = setInterval(() => {
				try {
					controller.enqueue(
						new TextEncoder().encode(`data: ${JSON.stringify({ type: 'heartbeat' })}\n\n`)
					);
				} catch {
					clearInterval(heartbeat);
					clients.delete(controller);
				}
			}, 30000);

			// Cleanup on disconnect
			request.signal.addEventListener('abort', () => {
				clearInterval(heartbeat);
				clients.delete(controller);
				controller.close();
			});
		},
		cancel() {
			// Client disconnected
		}
	});

	return new Response(stream, {
		headers: {
			'Content-Type': 'text/event-stream',
			'Cache-Control': 'no-cache',
			Connection: 'keep-alive'
		}
	});
};
