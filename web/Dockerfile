# Stufe 1: Website bauen
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG DIRECTUS_URL
ARG SITE_URL=https://rueckgrat-donau.de
RUN --mount=type=secret,id=directus_build_token,required=false \
    DIRECTUS_BUILD_TOKEN="$(cat /run/secrets/directus_build_token 2>/dev/null || true)" \
    DIRECTUS_URL="$DIRECTUS_URL" SITE_URL="$SITE_URL" npm run build

# Stufe 2: Caddy liefert die fertigen Dateien aus
FROM caddy:2-alpine
COPY --from=build /app/dist /srv
COPY --from=caddyconf Caddyfile /etc/caddy/Caddyfile
COPY --from=caddyconf redirects.caddy /etc/caddy/redirects.caddy
