# =============================================================================
# WA-AKG — single-container deploy (SQLite by default)
# =============================================================================
# Easy path (customers / Fly / Render / Railway):
#   1. cp .env.example .env   and edit AUTH_SECRET, BASE_URL, ADMIN_*
#   2. docker build -t wa-akg .     (or: fly deploy)
#   .env is copied into the image so Fly/Render just work.
#
# NOT for Vercel — needs a long-running Node process (Baileys WhatsApp sockets)
# and a writable disk for SQLite + media. Use Fly, Render, Railway, or a VPS.
#
# Optional MySQL image (used by docker-compose.yml):
#   docker build --build-arg DB_PROVIDER=mysql -t wa-akg-mysql .
# =============================================================================

FROM node:26-alpine AS builder
ARG DB_PROVIDER=sqlite
ENV DB_PROVIDER=$DB_PROVIDER
RUN apk add --no-cache openssl ca-certificates
WORKDIR /app

# Dependency layer — cache-friendly: only rerun when package*.json changes
COPY package*.json ./
COPY patches ./patches/
COPY prisma ./prisma/
COPY scripts/prepare-prisma.js ./scripts/prepare-prisma.js
RUN npm ci --legacy-peer-deps && npm cache clean --force

# Source & build — includes .env so AUTH_SECRET etc. are in the image
COPY . .
RUN if [ "$DB_PROVIDER" = "mysql" ]; then \
      export DATABASE_URL="mysql://root:build@127.0.0.1:3306/wa_akg"; \
    else \
      mkdir -p ./data && export DATABASE_URL="file:../data/wa_akg.db"; \
    fi && \
    node scripts/prepare-prisma.js && \
    npx prisma generate && \
    npm run build

# Strip devDeps; keep runtime CLIs used by CMD
RUN npm prune --omit=dev && npm install --no-save tsx typescript prisma

# Production image
FROM node:26-alpine AS runner
ARG DB_PROVIDER=sqlite
ENV DB_PROVIDER=$DB_PROVIDER
RUN apk add --no-cache openssl ca-certificates
WORKDIR /app

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/src ./src
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/scripts ./scripts
COPY --from=builder /app/public ./public
COPY --from=builder /app/tsconfig.json ./
COPY --from=builder /app/.env* ./

RUN mkdir -p /app/data /app/uploads

# Runtime defaults (override with docker run -e / --env-file .env)
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
ENV DB_PROVIDER=sqlite
ENV DATABASE_URL=file:../data/wa_akg.db
EXPOSE 3000

CMD ["sh", "-c", "npx prisma db push && (if [ -n \"$ADMIN_EMAIL\" ] && [ -n \"$ADMIN_PASSWORD\" ]; then node scripts/setup-admin.js \"$ADMIN_EMAIL\" \"$ADMIN_PASSWORD\"; fi) && node node_modules/tsx/dist/cli.mjs src/server/index.ts"]
