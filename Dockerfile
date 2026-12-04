# Stage 1: Build frontend
FROM node:18-alpine AS frontend-builder
WORKDIR /app/client
COPY client/package.json client/package-lock.json* ./
RUN npm install
COPY client/ ./
RUN npm run build

# Stage 2: Build backend
FROM node:18-alpine AS backend-builder
WORKDIR /app/server
COPY server/package.json server/package-lock.json* ./
RUN npm install
COPY server/ ./

# Stage 3: Production
FROM node:18-alpine
WORKDIR /app

# Install sqlite3 dependencies
RUN apk add --no-cache python3 make g++

# Copy backend
COPY --from=backend-builder /app/server ./server
COPY --from=frontend-builder /app/client/dist ./client/dist

# Create non-root user
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

# Expose port
EXPOSE 3001

# Start server
CMD ["node", "server/index.js"]