import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, describe, it } from "node:test";
import { healthResponseSchema } from "@krikbuzz/shared";
import { createApp } from "./app.js";
import { loadConfig } from "./config.js";

describe("HTTP API", () => {
  let server: Server;
  let baseUrl: string;

  before(async () => {
    server = createServer(createApp());
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const { port } = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    await new Promise<void>((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
  });

  it("GET /api/health returns { status: 'ok' }", async () => {
    const response = await fetch(`${baseUrl}/api/health`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /application\/json/);
    const body: unknown = await response.json();
    assert.deepEqual(body, { status: "ok" });
    assert.equal(healthResponseSchema.safeParse(body).success, true);
  });

  it("does not expose the x-powered-by header", async () => {
    const response = await fetch(`${baseUrl}/api/health`);
    assert.equal(response.headers.get("x-powered-by"), null);
  });

  it("returns JSON 404 for unknown routes", async () => {
    const response = await fetch(`${baseUrl}/api/unknown`);
    assert.equal(response.status, 404);
    assert.deepEqual(await response.json(), { error: "Not found" });
  });
});

describe("loadConfig", () => {
  it("applies defaults", () => {
    const config = loadConfig({});
    assert.equal(config.PORT, 4000);
    assert.deepEqual(config.WEB_ORIGIN, ["http://localhost:3000"]);
  });

  it("parses multiple origins", () => {
    const config = loadConfig({ WEB_ORIGIN: "http://a.test, https://b.test" });
    assert.deepEqual(config.WEB_ORIGIN, ["http://a.test", "https://b.test"]);
  });

  it("rejects an invalid port", () => {
    assert.throws(() => loadConfig({ PORT: "not-a-port" }));
  });
});
