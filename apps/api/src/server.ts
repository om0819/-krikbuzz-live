import { createServer, type Server as HttpServer } from "node:http";
import type { BallEvent, SOCKET_EVENTS } from "@krikbuzz/shared";
import { Server as SocketServer } from "socket.io";
import { createApp } from "./app.js";
import type { AppConfig } from "./config.js";

export interface ServerToClientEvents {
  [SOCKET_EVENTS.ballEvent]: (event: BallEvent) => void;
}

// Client-initiated events (e.g. joining match rooms) arrive in a later phase.
export type ClientToServerEvents = Record<string, never>;

export interface RealtimeServer {
  httpServer: HttpServer;
  io: SocketServer<ClientToServerEvents, ServerToClientEvents>;
}

export function createRealtimeServer(config: Pick<AppConfig, "WEB_ORIGIN">): RealtimeServer {
  const app = createApp();
  const httpServer = createServer(app);

  const io = new SocketServer<ClientToServerEvents, ServerToClientEvents>(httpServer, {
    cors: { origin: config.WEB_ORIGIN, methods: ["GET", "POST"] },
  });

  return { httpServer, io };
}
