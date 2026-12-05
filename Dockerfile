FROM node:24-bookworm-slim AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --include=dev --no-audit --no-fund

COPY build.mjs vite.config.mjs 404.html ./
COPY src/ ./src/
COPY assets/ ./assets/
COPY test/ ./test/
ARG SITE_ORIGIN
RUN npm test

FROM nginxinc/nginx-unprivileged:stable-alpine AS runtime
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ /srv/portfolio/
RUN nginx -t
EXPOSE 8080
