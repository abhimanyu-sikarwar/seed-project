// S3-2 & S3-3: WebSocket subscription manager and broadcast functions
import { WebSocketServer, WebSocket } from 'ws';

interface ClientFilters {
  underlyings?: string[];
  expiry?: string;
  optionType?: 'CE' | 'PE';
  signalsOnly?: boolean;
  minVolumeDelta?: number;
}

interface ClientSub {
  ws: WebSocket;
  filters: ClientFilters;
}

const clients: ClientSub[] = [];

// S5-5: Heartbeat interval
const HEARTBEAT_INTERVAL = 30_000;
let heartbeatTimer: NodeJS.Timeout | null = null;

// S3-2: Initialize the WebSocket manager by binding to the given WebSocketServer instance.
// wss is passed in to avoid circular imports (server.ts → ws-manager → server.ts).
export function initWsManager(wss: WebSocketServer): void {
  wss.on('connection', (ws: WebSocket) => {
    const sub: ClientSub = { ws, filters: {} };
    clients.push(sub);

    ws.on('message', (msg: Buffer) => {
      try {
        const data = JSON.parse(msg.toString()) as { type: string; filters?: ClientFilters };
        if (data.type === 'subscribe') {
          sub.filters = data.filters ?? {};
        }
      } catch (_) {
        // ignore parse errors from malformed client messages
      }
    });

    ws.on('close', () => {
      const idx = clients.indexOf(sub);
      if (idx !== -1) clients.splice(idx, 1);
    });
  });

  // S5-5: Send heartbeat pings and remove dead connections
  heartbeatTimer = setInterval(() => {
    for (let i = clients.length - 1; i >= 0; i--) {
      const client = clients[i];
      if (client.ws.readyState !== WebSocket.OPEN) {
        clients.splice(i, 1);
        continue;
      }
      client.ws.ping();
    }
  }, HEARTBEAT_INTERVAL);
}

// S5-5: Export cleanup function
export function stopWsManager(): void {
  if (heartbeatTimer) clearInterval(heartbeatTimer);
}
