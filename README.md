# ip-service

A minimal API to store and retrieve a single IP address, built with **Fastify + JWT (RS256)** following a clean architecture layout.

> **Purpose:** a backend-to-backend service. Another service (the gateway / issuer) authenticates clients and signs JWTs; this service only **verifies** those tokens with the public key and exposes two protected routes to update and read the stored IP. The value is kept **in memory**, so it resets on restart.

## Tech stack

- [Fastify](https://fastify.dev/) — HTTP server
- [@fastify/jwt](https://github.com/fastify/fastify-jwt) — JWT verification (RS256)
- [Zod](https://zod.dev/) — schema validation
- TypeScript

## Requirements

- Node.js 20+
- npm

## Getting started

```bash
# install dependencies
npm install

# create your environment file
cp .env.example .env
# then fill in JWT_PUBLIC_KEY (see "Providing the public key" below)

# run in development (hot reload)
npm run dev

# or build and run
npm run build
npm start
```

The server listens on `PORT` (default `3333`).

## Environment variables

| Variable         | Required | Default       | Description                                                       |
| ---------------- | -------- | ------------- | ----------------------------------------------------------------- |
| `NODE_ENV`       | no       | `development` | `development` or `production`.                                    |
| `PORT`           | no       | `3333`        | Port the server listens on.                                       |
| `JWT_PUBLIC_KEY` | **yes**  | —             | Base64-encoded RSA **public** key (PEM). Used to verify tokens.   |

## Providing the public key

This service is **verify-only**: it does not sign tokens. You only need the **public** key matching the private key used by the issuing service.

The key is read as a **base64-encoded PEM** string so a multi-line PEM fits on a single `.env` line.

```bash
# base64-encode the public key (single line)
# macOS / Linux:
base64 -i public.pem | tr -d '\n'

# Linux (alternative):
base64 -w 0 public.pem
```

Paste the result into `.env`:

```env
JWT_PUBLIC_KEY="<base64 of public.pem>"
```

> The app decodes this back to PEM at runtime (`Buffer.from(env.JWT_PUBLIC_KEY, "base64")`), so store the **base64 of the full PEM**, including the `-----BEGIN PUBLIC KEY-----` / `-----END PUBLIC KEY-----` lines.

## API

All routes live under the `/private` prefix and require a valid token via `Authorization: Bearer <token>`. A missing or invalid token returns `401`.

### `POST /private/ip`

Stores (upserts) the IP address.

Request body:

```json
{ "ip": "203.0.113.42" }
```

The `ip` field accepts a valid **IPv4** or **IPv6** address; otherwise the response is `400`.

Response (`200`):

```json
{ "ip": "203.0.113.42", "lastUpdate": "2026-06-11T12:22:35.206Z" }
```

### `GET /private/ip`

Returns the stored IP and when it was last updated.

Response (`200`):

```json
{ "ip": "203.0.113.42", "lastUpdate": "2026-06-11T12:22:35.206Z" }
```

If no IP has been stored yet, the response is `404`:

```json
{ "message": "No IP stored yet" }
```

## Quick test with curl

```bash
# token is issued by the auth/gateway service; export it here
TOKEN="<jwt>"

# update the stored IP
curl -X POST http://localhost:3333/private/ip \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"ip":"203.0.113.42"}'

# read it back
curl http://localhost:3333/private/ip -H "Authorization: Bearer $TOKEN"
```

## Scripts

| Script          | Description                       |
| --------------- | -------------------------------- |
| `npm run dev`   | Run with hot reload (`tsx`).     |
| `npm run build` | Compile TypeScript to `dist/`.   |
| `npm start`     | Run the compiled build.          |
