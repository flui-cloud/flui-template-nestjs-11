# #flui-managed
# syntax=docker/dockerfile:1.6

# ─── Stage 1: builder ──────────────────────────────────────────────────────
FROM node:24-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --no-audit --no-fund
COPY . .
RUN npm run build && npm prune --omit=dev

# ─── Stage 2: runner ───────────────────────────────────────────────────────
FROM node:24-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
# V8 tuning to minimize RSS footprint:
#   --optimize-for-size      trades ~3-5% CPU for a smaller heap layout
#                            (passed as a CLI arg in CMD because Node rejects
#                            this flag inside NODE_OPTIONS)
#   --max-old-space-size=96  caps V8 old-space at 96MB; without this V8 tries
#                            to grow toward ~2GB before GCing aggressively,
#                            which inflates observed RSS in small containers
#   --max-semi-space-size=8  shrinks young-generation from the 16MB default
# Override at deploy time by setting NODE_OPTIONS in the pod env (K8s env vars
# take precedence over image ENV), e.g. when running with a larger memory limit.
ENV NODE_OPTIONS="--max-old-space-size=96 --max-semi-space-size=8"

RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nest

COPY --from=builder --chown=nest:nodejs /app/dist ./dist
COPY --from=builder --chown=nest:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nest:nodejs /app/package.json ./package.json

USER nest

EXPOSE 3000

CMD ["node", "--optimize-for-size", "dist/main.js"]
