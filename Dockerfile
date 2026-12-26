# Image produksi KOMITS 2025 (Next.js standalone + Payload).
# Dipakai oleh docker-compose.yml dan untuk deploy ke server sendiri.

FROM node:24-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

# 1. Install dependency
FROM base AS deps
COPY package.json package-lock.json .npmrc ./
RUN npm ci --no-audit --no-fund

# 2. Build
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# Nilai sementara agar build tidak gagal; nilai asli diberikan saat container dijalankan.
ARG PAYLOAD_SECRET=build-time-placeholder
ARG DATABASE_URL=postgres://build:build@localhost:5432/build
ARG NEXT_PUBLIC_SERVER_URL=http://localhost:3000
ARG NEXT_PUBLIC_GA_ID=
ENV PAYLOAD_SECRET=$PAYLOAD_SECRET \
    DATABASE_URL=$DATABASE_URL \
    NEXT_PUBLIC_SERVER_URL=$NEXT_PUBLIC_SERVER_URL \
    NEXT_PUBLIC_GA_ID=$NEXT_PUBLIC_GA_ID
RUN npm run build && node scripts/buang-halaman-build.mjs

# 3. Runtime
FROM base AS runner
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
# Cache gambar next/image; di produksi dipasang volume agar tidak hilang saat deploy.
RUN mkdir -p .next/cache/images && chown -R nextjs:nodejs .next/cache

USER nextjs
EXPOSE 3000

# Migrasi database berjalan otomatis saat start (prodMigrations di payload.config.ts).
CMD ["node", "server.js"]
