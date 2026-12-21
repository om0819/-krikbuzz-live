# Architecture

Krikbuzz Live is a TypeScript monorepo managed with pnpm workspaces.

```
apps/
  web/        Next.js App Router client (React, Tailwind CSS)
  api/        Express HTTP API + Socket.IO realtime server
packages/
  shared/     Zod schemas and inferred TypeScript types shared by apps
infrastructure/
  docker/     Dockerfiles and a local docker-compose setup
docs/
```

## Principles

- **Independently deployable apps.** `web` and `api` each build and run on their own. The web app can be
  deployed to Vercel (root directory `apps/web`); the API ships as a container (`infrastructure/docker/api.Dockerfile`).
  Neither app imports the other's source.
- **Schemas are the contract.** Every payload that crosses a boundary (HTTP body, Socket.IO event) is defined
  once as a Zod schema in `@krikbuzz/shared`. Types are inferred from schemas (`z.infer`), so runtime validation
  and compile-time types cannot drift apart.
- **Strict TypeScript everywhere.** All packages extend `tsconfig.base.json` (`strict`, `noUncheckedIndexedAccess`,
  unused-code checks).
- **No secrets in source.** Configuration comes from environment variables, validated at startup
  (`apps/api/src/config.ts`). `.env.example` documents the variables; real values live in untracked env files or
  the hosting provider.

## Packages

### `@krikbuzz/shared`

Compiled with `tsc` to `dist/` (ESM + declarations). Consumers depend on it with `workspace:*`.
It must be built before the API is type-checked or run; the root `dev`, `typecheck`, and `test` scripts do this.

Current schemas:

| Schema             | Purpose                                                               |
| ------------------ | --------------------------------------------------------------------- |
| `matchSchema`      | A fixture: teams, format, status, venue, start time, current innings  |
| `ballSchema`       | One delivery: over/delivery position, players, runs, extras, wicket   |
| `ballEventSchema`  | Realtime envelope: `ball.recorded`, `ball.corrected`, `ball.undone`   |
| `healthResponseSchema` | Response of `GET /api/health`                                     |

### `@krikbuzz/api`

- `src/config.ts` — environment validation
- `src/app.ts` — Express app factory (no network side effects, used directly by tests)
- `src/server.ts` — HTTP server + typed Socket.IO server
- `src/index.ts` — process entrypoint, listen and graceful shutdown

Implemented endpoints: `GET /api/health` → `{ "status": "ok" }`.

### `@krikbuzz/web`

Next.js App Router with Tailwind CSS v4. Currently a static dashboard shell (scoreboard, live matches,
ball-by-ball) with empty states. Baseline security headers are set in `next.config.ts`.

## Planned (not implemented)

- PostgreSQL + Prisma for persistence
- Redis for Socket.IO fan-out across API instances and caching
- Authentication
- Match/ball scoring endpoints and the cricket simulator
