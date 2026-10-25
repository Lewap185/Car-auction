# Auction Service

A minimal REST API for car auctions. Built on Node.js, Express, Prisma 7, and TypeScript with a SQLite database.

> Part of the car-auction-starter. Clients reach this service through the [api-gateway-service](../api-gateway-service), which proxies `/auctions` here. The service is self-contained and also runs on its own.

## Quick Start

### Prerequisites

- Node.js 24
- npm

### Installation

```bash
# Create your local environment file
cp .env.example .env

# Installs dependencies and generates the Prisma client (postinstall)
npm install

# Create the database and run migrations
npm run prisma:migrate

# Seed with sample data
npm run prisma:seed

npm run dev
```

The API will be available at `http://localhost:4002`.

### Build for Production

```bash
npm run build
npm start
```

### Docker

`.env` is not baked into the image (it is listed in `.dockerignore`), so all environment variables must be passed in at `docker run` time. The final image only contains the compiled `dist/`, the generated Prisma client (for the seed script), production `node_modules` (plus the `prisma` and `tsx` CLIs), `prisma/`, `prisma.config.ts`, and `entrypoint.sh`. The image pre-creates `/data` for a mounted SQLite file:

```bash
docker build -t auction-service .
docker run -p 4002:4002 \
  -e DATABASE_URL=file:/data/database.sqlite \
  -e PORT=4002 \
  -e SEED_DATABASE=true \
  -v $(pwd)/data:/data \
  auction-service
```

`entrypoint.sh` runs `prisma migrate deploy` before starting the compiled server, so migrations apply automatically on container start. With `SEED_DATABASE=true` it also runs the seed script, which **replaces all auctions** with the sample data on every start — leave it unset to keep your data.

---

## Domain Model

```mermaid
erDiagram
    AUCTION {
        uuid      id
        uuid      car_id
        int       minimum_bid
        int       reserve
        timestamp begin_date
        timestamp end_date
        timestamp created_at
    }
```

`car_id` refers to a car in [car-service](../car-service). The cars live in a separate database, so there is no foreign key; this service does not check that the car exists.

---

## Project Structure

```text
src/
├── server.ts              # App setup: middleware, route mounting, error handler
├── generated/
│   └── prisma/            # Generated Prisma client (git-ignored, do not edit)
├── lib/
│   └── prisma.ts          # Shared Prisma client (SQLite adapter)
├── middleware/
│   ├── errorHandling.ts   # asyncHandler wrapper + central error handler
│   └── requestLogger.ts   # Request logging middleware
├── routes/
│   └── auctions.ts        # GET /auctions, GET /auctions/:id, POST /auctions
├── services/
│   ├── AuctionService.ts
│   └── index.ts
├── types/
│   └── index.ts           # TypeScript interfaces
└── validation/
    └── schemas.ts         # Zod schema for creating an auction

prisma/
├── schema.prisma          # Prisma data model (Auction)
├── seed.ts                # Database seed script
└── migrations/

data/                      # Local SQLite database (git-ignored, only .gitkeep is committed)

prisma.config.ts           # Prisma 7 configuration
tsconfig.json              # TypeScript config (ESM, NodeNext, src/ → dist/)
.env.example               # Template for your local .env
.gitignore / .dockerignore # Keep .env, data, dist and src/generated out of git and the image
Dockerfile                 # Multi-stage Debian-slim build for the production image
entrypoint.sh              # Runs pending migrations (and optionally the seed), then starts the server
test-api.js                # API smoke test (npm run test:api)
```

The Prisma client is generated into `src/generated/prisma` (configured via `output` in `schema.prisma`). It is recreated on every `npm install` and is not committed, so run `npm run prisma:generate` after changing the schema.

---

## API Reference

Base URL: `http://localhost:4002`

All successful responses follow the OAS-aligned envelope format:

```json
{ "data": { ... } }
```

List responses include a `meta` object:

```json
{ "data": [...], "meta": { "count": 3 } }
```

### Auctions

| Method | Path | Description |
| --- | --- | --- |
| GET | `/auctions` | List all auctions |
| GET | `/auctions/:id` | Get a single auction (404 if it does not exist) |
| POST | `/auctions` | Create an auction (201 on success) |

**`GET /auctions` response:**

```json
{
  "data": [
    {
      "id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
      "carId": "550e8400-e29b-41d4-a716-446655440000",
      "minimumBid": 10000,
      "reserve": 15000,
      "beginDate": "2026-11-01T09:00:00.000Z",
      "endDate": "2026-11-08T17:00:00.000Z",
      "createdAt": "2026-10-23T00:00:00.000Z"
    }
  ],
  "meta": { "count": 1 }
}
```

**`GET /auctions/:id` response:** `{ "data": { ...auction } }`, with the same fields as above.

**`POST /auctions` request body:**

```json
{
  "carId": "550e8400-e29b-41d4-a716-446655440000",
  "minimumBid": 10000,
  "reserve": 15000,
  "beginDate": "2026-11-01T09:00:00.000Z",
  "endDate": "2026-11-08T17:00:00.000Z"
}
```

- `carId` must be a UUID. The service does not check that the car exists.
- `minimumBid` and `reserve` are positive integers, and `reserve` may not be lower than `minimumBid`.
- `beginDate` and `endDate` are ISO-8601 date strings, and `endDate` must be after `beginDate`.

The response is `{ "data": { ...auction } }` with the generated `id` and `createdAt`.

### Health

```http
GET /health
→ { "status": "ok", "service": "auction-service", "environment": "development" }
```

---

## Error Responses

All errors return a structured `error` object:

```json
{
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "..."
  }
}
```

| Status | Code | Meaning |
| --- | --- | --- |
| 400 | `VALIDATION_ERROR` | Request body failed Zod validation |
| 404 | `NOT_FOUND` | No auction with the given id |
| 500 | `INTERNAL_ERROR` | Server or database error |

---

## Available Scripts

```bash
npm run dev              # Start dev server with hot reload (tsx watch)
npm run build            # Compile TypeScript
npm start                # Run compiled build

npm run prisma:migrate   # Run database migrations
npm run prisma:seed      # Seed sample data
npm run prisma:generate  # Regenerate Prisma client after schema changes
npm run prisma:studio    # Open Prisma Studio GUI
npm run type-check       # TypeScript check without building
npm run test:api         # Smoke-test the API against a running server
```

---

## Environment Variables

Copy `.env.example` to `.env` and adjust as needed. `.env` is git-ignored; never commit real secrets.

```env
# Database
DATABASE_URL="file:./data/database.sqlite"

# Server
PORT=4002
NODE_ENV=development
```

In Docker, `SEED_DATABASE=true` additionally seeds the database on start (see [Docker](#docker)).

---

## Sample Data

The seed script populates 5 sample auctions, one for each sample car from [car-service](../car-service): one finished (BMW 3 Series), three running (Volkswagen Golf, Toyota Corolla, Tesla Model 3) and one upcoming (Ford Focus). Their dates are relative to the moment of seeding. The `car_id`s are the fixed ids that the car-service seed gives its cars, so seed both services to get matching data.

---

## License

MIT
