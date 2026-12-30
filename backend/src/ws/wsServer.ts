import { WebSocket, WebSocketServer } from "ws";

let wss: WebSocketServer | null = null;

export function initWebsocket(server: any) {
  wss = new WebSocketServer({ server });

  wss.on("connection", (ws: WebSocket) => {
    console.log("New websocket server client connected✅");
  });
}

export function broadcast(data: any) {
  if (!wss) return;

  const message = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}
