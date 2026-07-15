# Web builder
FROM node:22-slim AS web-builder

WORKDIR /src
COPY package*.json ./
RUN npm ci
COPY . ./
RUN npm run build

# Runtime
FROM nginx:alpine

COPY --from=web-builder /src/dist /usr/share/nginx/html
COPY ./nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
