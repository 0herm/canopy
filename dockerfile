# Builder
FROM oven/bun:alpine AS builder
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run lint
RUN bun run build

# Runtime: the same static files the Cloudflare Worker serves
FROM caddy:alpine
COPY --from=builder /app/out /srv
COPY <<'CADDY' /etc/caddy/Caddyfile
:3000 {
	root * /srv
	try_files {path} {path}.html
	file_server
	handle_errors {
		rewrite * /404.html
		file_server
	}
}
CADDY

USER nobody
EXPOSE 3000
