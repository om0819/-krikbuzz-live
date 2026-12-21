import { loadConfig } from "./config.js";
import { createRealtimeServer } from "./server.js";

const config = loadConfig();
const { httpServer, io } = createRealtimeServer(config);

httpServer.listen(config.PORT, () => {
  console.log(`[api] Listening on http://localhost:${config.PORT} (${config.NODE_ENV})`);
});

function shutdown(signal: NodeJS.Signals): void {
  console.log(`[api] Received ${signal}, shutting down`);
  io.close(() => {
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
