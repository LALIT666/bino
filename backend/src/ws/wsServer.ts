import { WebSocket, WebSocketServer } from "ws";
import type { Server as HttpServer } from "http";

export type WsMessage = {
  type: "ORDERBOOK_UPDATE";
  data: unknown;
};
let wss: WebSocketServer | null = null;

export function initWebsocket(server: HttpServer) {
  wss = new WebSocketServer({ server });

  wss.on("connection", (ws: WebSocket) => {
    console.log("New websocket server client connected✅");
  });
}

export function broadcast(payload: WsMessage) {
  if (!wss) return;

  const message = JSON.stringify(payload);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}
