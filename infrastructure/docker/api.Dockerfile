# Build context: repository root.
# docker build -f infrastructure/docker/api.Dockerfile -t krikbuzz-api .

FROM node:24-alpine AS base
RUN corepack enable
WORKDIR /repo

FROM base AS build
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.base.json ./
COPY packages/shared/package.json packages/shared/
COPY apps/api/package.json apps/api/
RUN pnpm install --frozen-lockfile --filter "@krikbuzz/api..."
COPY packages/shared packages/shared
COPY apps/api apps/api
RUN pnpm --filter "@krikbuzz/api..." build \
  && pnpm --filter @krikbuzz/api deploy --legacy --prod /out

FROM node:24-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build --chown=node:node /out ./
USER node
EXPOSE 4000
CMD ["node", "dist/index.js"]
