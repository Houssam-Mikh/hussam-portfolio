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

RUN printf '%s\n' \
    'server {' \
    '    listen 8080;' \
    '    server_name _;' \
    '    root /srv/portfolio;' \
    '    index index.html;' \
    '    absolute_redirect off;' \
    '    error_page 404 /404.html;' \
    '' \
    '    location / {' \
    '        try_files $uri $uri/ =404;' \
    '    }' \
    '}' \
    > /tmp/portfolio-nginx.conf

FROM nginxinc/nginx-unprivileged:stable-alpine AS runtime
COPY --from=build /tmp/portfolio-nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ /srv/portfolio/
EXPOSE 8080
