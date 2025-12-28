# ============================
# Stage 1: Build
# ============================
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Copy source code
COPY . .

# Build Next.js (standalone output)
RUN npm run build


# ============================
# Stage 2: Production Runner
# ============================
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Copy standalone server and required files
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# Copy mock data (file-based mock backend)
COPY --from=builder /app/mock ./mock

# Optional: ensure non-root permissions (good practice)
# RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001
# USER nextjs

EXPOSE 3000

# Start the Next.js SSR server
CMD ["node", "server.js"]
