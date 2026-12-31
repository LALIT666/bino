import express from "express";
import cors from "cors";
import { env } from "./lib/env";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes";
import http from "http";
import { initWebsocket } from "./ws/wsServer";

import marketRoute from "./routes/market.routes";
import { startEngineWorker } from "./engine/worker";

const app = express();
const PORT = 4000;

app.use(
  cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.get("/health", (req, res) => {
  res.status(200).json({ message: "Server is heathy and running" });
});

app.use("/api/auth", authRouter);

app.use("/api/market", marketRoute);

const server = http.createServer(app);
initWebsocket(server);
server.listen(PORT, () => {
  startEngineWorker();
  console.log(`Server is running on port:${PORT} - http://localhost:${PORT}`);
});
