# ip-service

A minimal API to store and retrieve a single IP address, built with **Fastify** following a clean architecture layout.

> **Purpose:** a backend-to-backend service that sits behind a gateway. The gateway authenticates clients and forwards the resolved identity to this service via headers (`x-user-id` and `x-user-actions`); this service trusts those headers and exposes two protected routes to update and read the stored IP. The value is kept **in memory**, so it resets on restart.

## Tech stack

- [Fastify](https://fastify.dev/) — HTTP server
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

# run in development (hot reload)
npm run dev

# or build and run
npm run build
npm start
```

The server listens on `PORT` (default `3333`).

## Environment variables

| Variable   | Required | Default       | Description                    |
| ---------- | -------- | ------------- | ------------------------------ |
| `NODE_ENV` | no       | `development` | `development` or `production`. |
| `PORT`     | no       | `3333`        | Port the server listens on.    |

## Authentication

This service does **not** validate tokens. It expects to run behind a gateway that authenticates the request upstream and forwards the resolved identity via headers:

| Header           | Description                                                |
| ---------------- | ---------------------------------------------------------- |
| `x-user-id`      | The authenticated user's id. Requests without it get `401`. |
| `x-user-actions` | Comma-separated list of actions the user is allowed to do. |

These headers should never be set by external clients directly — the gateway is responsible for stripping any incoming values and injecting the trusted ones.

## API

All routes live under the `/private` prefix and require the gateway-provided headers. A missing `x-user-id` returns `401`.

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
# the gateway normally injects these; set them manually for local testing
# update the stored IP
curl -X POST http://localhost:3333/private/ip \
  -H "x-user-id: user-123" \
  -H "x-user-actions: read,write" \
  -H "Content-Type: application/json" \
  -d '{"ip":"203.0.113.42"}'

# read it back
curl http://localhost:3333/private/ip \
  -H "x-user-id: user-123" \
  -H "x-user-actions: read"
```

## Scripts

| Script          | Description                     |
| --------------- | ------------------------------- |
| `npm run dev`   | Run with hot reload (`tsx`).    |
| `npm run build` | Compile TypeScript to `dist/`.  |
| `npm start`     | Run the compiled build.         |
