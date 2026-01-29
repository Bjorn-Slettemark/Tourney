import { d as db } from './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const clients = /* @__PURE__ */ new Set();
function _notifyClients(data) {
  const message = `data: ${JSON.stringify(data)}

`;
  for (const controller of clients) {
    try {
      controller.enqueue(new TextEncoder().encode(message));
    } catch {
      clients.delete(controller);
    }
  }
}
const GET = async ({ request }) => {
  const stream = new ReadableStream({
    start(controller) {
      clients.add(controller);
      const tournaments = db.prepare(
        `
				SELECT 
					t.*,
					g.name as game_name,
					(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count
				FROM tournaments t
				LEFT JOIN games g ON t.game_id = g.id
				WHERE t.status = 'in_progress'
			`
      ).all();
      const initialData = {
        type: "init",
        tournaments,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      };
      controller.enqueue(new TextEncoder().encode(`data: ${JSON.stringify(initialData)}

`));
      const heartbeat = setInterval(() => {
        try {
          controller.enqueue(
            new TextEncoder().encode(`data: ${JSON.stringify({ type: "heartbeat" })}

`)
          );
        } catch {
          clearInterval(heartbeat);
          clients.delete(controller);
        }
      }, 3e4);
      request.signal.addEventListener("abort", () => {
        clearInterval(heartbeat);
        clients.delete(controller);
        controller.close();
      });
    },
    cancel() {
    }
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive"
    }
  });
};

export { GET, _notifyClients };
//# sourceMappingURL=_server.ts-2PBt3YIy.js.map
