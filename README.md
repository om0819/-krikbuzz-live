# Krikbuzz Live

A real-time cricket match centre with AI.

## Project status

Phase 0 — Foundation. Monorepo scaffold, web dashboard shell, API health check, shared schemas.

## Structure

```
apps/web          Next.js (App Router) + TypeScript + Tailwind CSS
apps/api          Node.js + Express + TypeScript + Socket.IO
packages/shared   Shared Zod schemas and TypeScript types
infrastructure/   Docker files
docs/             ARCHITECTURE.md, DATA_FLOW.md
```

## Requirements

- Node.js 22+
- pnpm 10 (`corepack enable`)

## Getting started

```bash
pnpm install
cp .env.example apps/api/.env          # keep only the API values
cp .env.example apps/web/.env.local    # keep only the web values
pnpm dev                               # web on :3000, api on :4000
```

## Scripts

| Command          | Description                                         |
| ---------------- | --------------------------------------------------- |
| `pnpm dev`       | Build shared, then run shared (watch), api and web  |
| `pnpm dev:web`   | Run only the web app                                |
| `pnpm dev:api`   | Run only the API                                    |
| `pnpm build`     | Build every package                                 |
| `pnpm lint`      | ESLint for api/shared and the web app               |
| `pnpm typecheck` | Strict TypeScript checks for every package          |
| `pnpm test`      | Node test runner suites (shared, api)               |

## API

`GET /api/health` → `200 { "status": "ok" }`

## Deployment

- **Web:** deploy `apps/web` to Vercel (set the project root directory to `apps/web`), or use
  `infrastructure/docker/web.Dockerfile`.
- **API:** `infrastructure/docker/api.Dockerfile`.

## Planned technology

PostgreSQL, Prisma, Redis — introduced in later phases. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
