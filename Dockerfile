# syntax=docker/dockerfile:1
ARG NODE_VERSION=26

FROM node:${NODE_VERSION}-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# ---- dependências ----
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# ---- desenvolvimento (hot reload) ----
FROM deps AS dev
COPY --chown=node:node . .
# /app e .next precisam ser graváveis: o dev não roda como root
RUN mkdir .next && chown node:node /app .next
ENV HOSTNAME=0.0.0.0
USER node
EXPOSE 3000
CMD ["npm", "run", "dev"]

# ---- build ----
FROM deps AS builder
COPY . .
RUN npm run build

# ---- produção ----
FROM base AS runner
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000

COPY --from=builder /app/public ./public
# o cache de imagens otimizadas precisa ser gravável pelo usuário "node"
RUN mkdir .next && chown node:node .next
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO /dev/null "http://127.0.0.1:${PORT}/" || exit 1
CMD ["node", "server.js"]
