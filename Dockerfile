# Web builder
FROM node:22-slim AS web-builder

WORKDIR /src
COPY package*.json ./
RUN npm ci
COPY . ./
RUN npm run build

# Runtime
FROM lipanski/docker-static-website:2.6.0

COPY --from=web-builder /src/dist .

EXPOSE 3000
