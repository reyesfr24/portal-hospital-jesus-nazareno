# Web y API en un solo contenedor, para alojarlas en un servidor propio.
FROM node:24-alpine AS base
RUN npm install -g pnpm@10.28.1 && pnpm config set store-dir /pnpm --global
WORKDIR /app
COPY package.json pnpm-lock.yaml ./

FROM base AS web
RUN --mount=type=cache,id=pnpm,target=/pnpm pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM base AS dependencias
RUN --mount=type=cache,id=pnpm,target=/pnpm pnpm install --frozen-lockfile --prod

FROM node:24-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY package.json ./
COPY --from=dependencias /app/node_modules ./node_modules
COPY --from=web /app/dist ./dist
COPY server ./server
USER node
EXPOSE 8080
HEALTHCHECK CMD wget -qO- http://127.0.0.1:8080/api/salud || exit 1
CMD ["node", "server/node.ts"]
