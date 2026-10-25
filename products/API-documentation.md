# VeloVault API Documentation

_Last updated: 25 October 2026_

## 1. About the VeloVault API

The VeloVault API is a REST API with JSON messages that powers the VeloVault classic car auction platform. Sellers use it, through the VeloVault web app, to create an account, list their cars and put them up for auction. Current version: **1.0.0** (sprint 2 prototype, October 2026).

### Who can use it

- **The VeloVault web app** (SvelteKit frontend): the only client today.
- **Sellers**: anyone with a VeloVault account (role `USER`). They see and manage their own cars and auctions.
- **Admins**: accounts with role `ADMIN`. The role is stored in the token, but no endpoint gives admins extra rights yet.
- **The development team**: for building and testing. The API is internal and not open to third parties.

### What it can do

- Register an account and log in. The API returns a token that proves who you are.
- Add a car with its details and a photo, view your cars, change a car's status and remove a car.
- Put a car up for auction with a minimum bid, a reserve price and a start and end date; view and cancel your auctions.
- Not in this version: placing bids, buyers browsing auctions, and admin functions.

### How it is built

One entry point, the **API gateway**, receives every request and forwards it to one of three microservices. Each service owns its own SQLite database.

| Service | Port | Paths | Responsibility | Data it owns |
| --- | --- | --- | --- | --- |
| api-gateway-service | 3000 | all | Single entry point; checks the token and forwards the request | none |
| auth-service | 4001 | `/auth` | Accounts, login, issuing and verifying tokens | User |
| car-service | 4000 | `/cars` | Cars and their photos | Car, Photo |
| auction-service | 4002 | `/auctions` | Auctions for cars | Auction |

All services run on Node.js 24, Express and TypeScript, with Prisma as the database layer. Docker Compose starts them together.

### Version history

All services report version 1.0.0, and the URLs carry no version number yet. The changes so far, taken from the database migrations:

| Date | Service | Change |
| --- | --- | --- |
| 2026-10-25 | auction-service | Added the `closed` flag to auctions |
| 2026-10-25 | car-service | Added photos, served at `/cars/photos/{filename}` |
| 2026-10-23 | auction-service | First version of auctions; a car can have at most one auction |
| 2026-10-23 | car-service | Car linked to its seller (`user_id`); added brand, estimated value, description, history and status (replacing make and price) |
| 2026-10-23 | auth-service | Added username, first name and last name to accounts |
| 2026-07-09 | car-service | Starter version: list cars |
| 2026-03-01 | auth-service | Starter version: register, log in, view own account |

### Pricing

There is no pricing. The API is internal to the VeloVault platform, so there are no plans, tiers or usage fees. The code is MIT-licensed.

## 2. Resources

The API has four resources (User, Car, Photo, Auction) and 15 endpoints. Every path below is called on the gateway, `http://localhost:3000`.

### Use cases and endpoints

| Use case | Method | Endpoint | Token needed | Success |
| --- | --- | --- | --- | --- |
| Register an account | POST | `/auth/register` | No | 201 Created |
| Log in | POST | `/auth/login` | No | 200 OK |
| View my account | GET | `/auth/me` | Yes | 200 OK |
| Check that my token is still valid | GET | `/auth/verify` | Yes | 200 OK |
| View my cars, with photos | GET | `/cars` | Yes | 200 OK |
| View one car | GET | `/cars/{id}` | Yes | 200 OK |
| Add a car with a photo | POST | `/cars` | Yes | 201 Created |
| Change a car's status | PATCH | `/cars/{id}` | Yes | 200 OK |
| Remove a car and its photos | DELETE | `/cars/{id}` | Yes | 200 OK |
| Show a car photo | GET | `/cars/photos/{filename}` | No | 200 OK |
| View my auctions, with car and photos | GET | `/auctions` | Yes | 200 OK |
| View one auction | GET | `/auctions/{id}` | Yes | 200 OK |
| Put a car up for auction | POST | `/auctions` | Yes | 201 Created |
| Cancel an auction | DELETE | `/auctions/{id}` | Yes | 200 OK |
| Check that the gateway is running | GET | `/health` | No | 200 OK |

Putting a car up for auction takes two calls: `POST /auctions`, then `PATCH /cars/{id}` with status `In an active auction`. If the second call fails, the web app deletes the new auction again.

### Logical data object tree

```mermaid
erDiagram
    USER ||--o{ CAR : "sells via user_id"
    CAR ||--o{ PHOTO : "has via car_id"
    CAR ||--o| AUCTION : "is auctioned via carId"

    USER {
        int id PK
        string username
        string first_name
        string last_name
        string email UK
        string password_hash "bcrypt hash, never returned"
        string role "USER or ADMIN"
        datetime createdAt
        datetime updatedAt
    }
    CAR {
        string id PK "UUID"
        string user_id "id of the seller in auth-service"
        string brand
        string model
        int year
        string color
        int mileage
        float estimated_value
        string description
        string history
        string status
        datetime createdAt
    }
    PHOTO {
        string id PK "UUID"
        string car_id FK "deleted together with its car"
        string filename
    }
    AUCTION {
        string id PK "UUID"
        string carId UK "id of the car in car-service"
        int minimumBid
        int reserve
        datetime beginDate
        datetime endDate
        boolean closed
        datetime createdAt
    }
```

User lives in auth-service, Car and Photo in car-service, and Auction in auction-service. Car sits in the middle: it points to its seller by `user_id`, and its photos and auction point to it. Only Photo shares a database with Car (a real foreign key), so deleting a car does not delete its auction.

**User** (auth-service)

| Field | Type | Rules | Notes |
| --- | --- | --- | --- |
| id | integer | Generated | |
| username | string | Required | |
| first_name | string | Required | |
| last_name | string | Required | |
| email | string | Required, valid email, unique | Used to log in |
| password | string | Required, at least 8 characters | Write-only; stored as a bcrypt hash, never returned |
| role | string | `USER` or `ADMIN`, default `USER` | Cannot be set through the API |
| createdAt, updatedAt | date-time | Generated | Not returned |

Responses only return a user's `id`, `email` and `role`.

**Car** (car-service)

| Field | Type | Rules | Notes |
| --- | --- | --- | --- |
| id | string (UUID) | Generated | |
| user_id | string | Set by the gateway from the token | The seller's User `id` |
| brand | string | Required | |
| model | string | Required | |
| year | integer | Required, at least 1 | |
| color | string | Required | |
| mileage | integer | Required, 0 or more | |
| estimated_value | number | Required, more than 0 | |
| description | string | Required, may be empty | |
| history | string | Required, may be empty | |
| status | string | Default `AVAILABLE` | Free text; the web app uses `not in an auction` and `In an active auction` |
| createdAt | date-time | Generated | |

**Photo** (car-service)

| Field | Type | Rules | Notes |
| --- | --- | --- | --- |
| id | string (UUID) | Generated | |
| car_id | string (UUID) | Set by the API | Deleted together with its car |
| filename | string | Original name of the uploaded file | Image is at `/cars/photos/{filename}` |

**Auction** (auction-service)

| Field | Type | Rules | Notes |
| --- | --- | --- | --- |
| id | string (UUID) | Generated | |
| carId | string (UUID) | Required, valid UUID, unique | One auction per car |
| minimumBid | integer | Required, more than 0 | In euros; shown to bidders |
| reserve | integer | Required, at least `minimumBid` | In euros; only the seller sees it |
| beginDate | date-time (ISO 8601) | Required | |
| endDate | date-time (ISO 8601) | Required, after `beginDate` | |
| closed | boolean | Default `false` | Cannot be set when creating |
| createdAt | date-time | Generated | |

### Response format and status codes

- **auth-service and gateway** return the object itself. Errors look like `{ "error": "message" }`.
- **car-service and auction-service** wrap results in `data`, plus `meta` for lists. Errors look like `{ "error": { "code": "NOT_FOUND", "message": "..." } }`.

| Code | Meaning | When |
| --- | --- | --- |
| 200 | OK | Request succeeded |
| 201 | Created | Account, car or auction created |
| 400 | Bad request | Validation failed, e.g. password too short, reserve lower than minimum bid, no photo |
| 401 | Unauthorized | Wrong email or password; missing, invalid or expired token |
| 404 | Not found | Unknown car, auction or user id; unknown path |
| 409 | Conflict | Email already registered |
| 500 | Server error | Unexpected error, e.g. a second auction for the same car |
| 502 | Bad gateway | The service behind the gateway is down |

### Metadata on list responses

`GET /cars` and `GET /auctions` send a `meta` object next to `data`. It tells the client which API version answered and which part of the list it received.

| Field | Type | Meaning | Example |
| --- | --- | --- | --- |
| APIversionNumber | string | Version of the API that sent the response | `"1.0.0"` |
| count | integer | Number of items in `data` in this response | `1` |
| offset | integer | Number of items skipped before the first item in `data`; starts at 0 | `0` |
| limit | integer | Largest number of items one response may hold | `10` |

The client picks the part of the list with the query parameters `offset` and `limit`. For example, `GET /cars?offset=10&limit=10` returns items 11 to 20. Without them, `offset` is 0; the default `limit` is still to be decided.

When `count` is lower than `limit`, there are no more items to fetch. Section 4 shows full examples.

### Limits

- **No rate limiting or throttling** yet: clients can send any number of requests.
- **Tokens expire after 7 days**; after that the user logs in again.
- **No pagination**: list endpoints return all of the seller's cars or auctions at once. Offset and limit are designed but not built yet (see Metadata on list responses).
- **One photo per car upload**, in the form field `photos`. More files in that field cause an error.
- **JSON bodies up to 100 KB** (Express default). Photo uploads have no size limit.
- **One auction per car.**

### Known gaps in this version

- `GET`, `PATCH` and `DELETE` on `/cars/{id}` and `/auctions/{id}` don't check ownership: any logged-in user can change or delete any car or auction.
- The `ADMIN` role has no extra rights yet.
- auction-service calls car-service at the fixed address `http://localhost:4000`, so `GET /auctions` fails inside Docker Compose.
- Photos keep their original file name, so two uploads with the same name overwrite each other.

## 3. How to access the API

You call the API at `http://localhost:3000` and prove who you are with a JWT token that you get by logging in. There are no separate API keys: your VeloVault account is your key.

### Base URIs

| Environment | Base URI | Use |
| --- | --- | --- |
| Local, through the gateway | `http://localhost:3000` | All clients: use this one |
| auth-service directly | `http://localhost:4001` | Debugging only |
| car-service directly | `http://localhost:4000` | Debugging only |
| auction-service directly | `http://localhost:4002` | Debugging only |

Start everything with `docker compose up --build` in `code/backend`. There is no hosted (production) URL yet. Calling car-service or auction-service directly skips the token check, so you must send the `user_id` header yourself.

### Getting a token

1. Create an account with `POST /auth/register`, or use a demo account (local development only):
   - `student@example.com` / `supersecret1`, role `USER`, owns the sample cars
   - `admin@example.com` / `supersecret1`, role `ADMIN`
2. Log in with `POST /auth/login`. The response holds a `token`; register returns one too.
3. Store the token. The web app keeps it in the browser's `localStorage` under the key `token`.
4. Send the token in the `Authorization` header of every request that needs one (see the table in section 2).

### Authorization header: two formats

The header format differs per path in this version.

| Path | Header value | Example |
| --- | --- | --- |
| `/auth/me`, `/auth/verify` | `Bearer` + token | `Authorization: Bearer eyJhbGciOi...` |
| `/cars`, `/auctions` (through the gateway) | Token only | `Authorization: eyJhbGciOi...` |

The gateway puts `Bearer` in front of the token itself before checking it, so sending `Bearer` to `/cars` or `/auctions` returns 401. Recommended fix: let the gateway accept the standard `Bearer` form everywhere.

### How a request is checked

```mermaid
flowchart TD
    A["Client (VeloVault web app)"] --> B["API gateway, port 3000"]
    B --> C{"Public path?"}
    C -- yes --> D["Forward without a token check<br/>/auth/* → auth-service<br/>/health → answered by the gateway<br/>/cars/photos/* → car-service"]
    C -- no --> E["Check the token<br/>gateway calls auth-service GET /auth/verify"]
    E --> F{"Token valid?"}
    F -- no --> G["401 Unauthorized<br/>Invalid or expired token"]
    F -- yes --> H["Add the user_id header<br/>user_id = sub (user id) from the token"]
    H --> I["car-service or auction-service<br/>returns only the seller's own cars and auctions"]
```

Requests to `/auth`, `/health` and photos pass straight through. Every other request costs one extra call to auth-service before it reaches car-service or auction-service.

### Token contents

The token is a JWT signed with HS256 using the server secret `JWT_SECRET`. It is valid for 7 days.

| Claim | Meaning | Example |
| --- | --- | --- |
| sub | User id | `1` |
| email | User's email | `student@example.com` |
| role | `USER` or `ADMIN` | `USER` |
| iat | Issued at, Unix seconds | `1761400000` |
| exp | Expires at, Unix seconds (7 days after `iat`) | `1762004800` |

### Authorization: what a user may do

- Every logged-in user may call every endpoint; there are no role checks yet.
- `GET /cars` and `GET /auctions` only return the caller's own cars and auctions.
- A new car is always registered to the caller, whatever the request body says.
- Single-item calls (`/cars/{id}`, `/auctions/{id}`) don't check the owner yet; see Known gaps in section 2.

### Security notes

- Passwords are hashed with bcrypt (cost factor 10) and never returned.
- A wrong email and a wrong password give the same 401, so the API doesn't reveal which accounts exist.
- `JWT_SECRET` defaults to `dev-secret-change-in-production`; set a real secret outside local development.
- CORS accepts every origin, and traffic is plain HTTP. Restrict CORS and use HTTPS before going live.

## 4. Example messages

All messages are JSON, except the car upload, which is `multipart/form-data`. The data below is dummy data based on the sample (seed) data; tokens are shortened.

### Log in

```http
POST /auth/login HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "email": "student@example.com",
  "password": "supersecret1"
}
```

Response `200 OK`:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjF9.dummy",
  "user": { "id": 1, "email": "student@example.com", "role": "USER" }
}
```

Wrong email or password gives `401`: `{ "error": "Invalid credentials" }`.

### Register

```http
POST /auth/register HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "email": "jan.devries@example.com",
  "password": "klassiek123",
  "username": "jdevries",
  "first_name": "Jan",
  "last_name": "de Vries"
}
```

Response `201 Created`:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjN9.dummy",
  "user": { "id": 3, "email": "jan.devries@example.com", "role": "USER" }
}
```

An email that is already taken gives `409`: `{ "error": "Email already registered" }`. A short password gives `400`: `{ "error": "Password must be at least 8 characters" }`.

### Verify a token

```http
GET /auth/verify HTTP/1.1
Host: localhost:3000
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjF9.dummy
```

Response `200 OK` (the decoded token):

```json
{
  "user": {
    "sub": 1,
    "email": "student@example.com",
    "role": "USER",
    "iat": 1761400000,
    "exp": 1762004800
  }
}
```

`GET /auth/me` works the same way and returns `{ "user": { "id": 1, "email": "student@example.com", "role": "USER" } }`.

### List my cars

```http
GET /cars?offset=0&limit=10 HTTP/1.1
Host: localhost:3000
Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjF9.dummy
```

Response `200 OK`:

```json
{
  "data": [
    {
      "car": {
        "id": "00000000-0000-4000-8000-000000000001",
        "user_id": "1",
        "model": "Golf",
        "year": 2019,
        "brand": "Volkswagen",
        "color": "Blue",
        "mileage": 42000,
        "estimated_value": 16500,
        "description": "Well-kept hatchback with a 1.5 TSI engine and adaptive cruise control.",
        "history": "One previous owner. Full dealer service history.",
        "status": "In an active auction",
        "createdAt": "2026-10-25T09:00:00.000Z"
      },
      "photos": [
        {
          "id": "5f1c2b9e-3a4d-4e8f-9b10-2c3d4e5f6a7b",
          "car_id": "00000000-0000-4000-8000-000000000001",
          "filename": "volkswagen.png"
        }
      ]
    }
  ],
  "meta": { "APIversionNumber": "1.0.0", "count": 1, "offset": 0, "limit": 10 }
}
```

The photo itself is at `GET /cars/photos/volkswagen.png`, no token needed. `GET /cars/{id}` returns one car as `{ "data": { ... } }`, without photos.

### Add a car with a photo

The car details go in a form field `car` as a JSON string; the image goes in the field `photos`. Numbers must be real numbers inside that JSON.

```http
POST /cars HTTP/1.1
Host: localhost:3000
Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjF9.dummy
Content-Type: multipart/form-data; boundary=----VeloVault

------VeloVault
Content-Disposition: form-data; name="car"

{"brand":"Mercedes-Benz","model":"280 SL","year":1969,"color":"Silver","mileage":98000,"estimated_value":95000,"description":"Pagoda roadster with hardtop.","history":"Three previous owners. Restored in 2015.","status":"not in an auction"}
------VeloVault
Content-Disposition: form-data; name="photos"; filename="280sl.png"
Content-Type: image/png

<binary image data>
------VeloVault--
```

Response `201 Created` (the seller is taken from the token):

```json
{
  "data": {
    "id": "c7d8e9f0-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
    "user_id": "1",
    "model": "280 SL",
    "year": 1969,
    "brand": "Mercedes-Benz",
    "color": "Silver",
    "mileage": 98000,
    "estimated_value": 95000,
    "description": "Pagoda roadster with hardtop.",
    "history": "Three previous owners. Restored in 2015.",
    "status": "not in an auction",
    "createdAt": "2026-10-25T20:10:00.000Z"
  }
}
```

No photo gives `400`: `{ "error": { "code": "VALIDATION_ERROR", "message": "Photo is required" } }`.

### Change a car's status

```http
PATCH /cars/c7d8e9f0-1a2b-4c3d-8e4f-5a6b7c8d9e0f HTTP/1.1
Host: localhost:3000
Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjF9.dummy
Content-Type: application/json

{ "status": "In an active auction" }
```

Response `200 OK`: the updated car in `data`, same shape as above. `DELETE /cars/{id}` returns the deleted car the same way.

### Put a car up for auction

```http
POST /auctions HTTP/1.1
Host: localhost:3000
Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjF9.dummy
Content-Type: application/json

{
  "carId": "c7d8e9f0-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
  "minimumBid": 80000,
  "reserve": 90000,
  "beginDate": "2026-11-01T10:00:00.000Z",
  "endDate": "2026-11-08T20:00:00.000Z"
}
```

Response `201 Created`:

```json
{
  "data": {
    "id": "9b2e6f1a-4c3d-4b8e-a7f0-1d2c3b4a5e6f",
    "carId": "c7d8e9f0-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
    "minimumBid": 80000,
    "reserve": 90000,
    "beginDate": "2026-11-01T10:00:00.000Z",
    "endDate": "2026-11-08T20:00:00.000Z",
    "closed": false,
    "createdAt": "2026-10-25T20:15:00.000Z"
  }
}
```

A reserve below the minimum bid gives `400`. In car-service and auction-service, a validation `message` is the list of problems as a JSON string (shown here on one line):

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "[{\"code\":\"custom\",\"message\":\"Reserve cannot be lower than the minimum bid\",\"path\":[\"reserve\"]}]"
  }
}
```

### List my auctions

```http
GET /auctions?offset=0&limit=10 HTTP/1.1
Host: localhost:3000
Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjF9.dummy
```

Response `200 OK`: each auction comes with its car and photos.

```json
{
  "data": [
    {
      "auction": {
        "id": "3a4b5c6d-7e8f-4a1b-9c2d-3e4f5a6b7c8d",
        "carId": "00000000-0000-4000-8000-000000000001",
        "minimumBid": 12000,
        "reserve": 15500,
        "beginDate": "2026-10-23T09:00:00.000Z",
        "endDate": "2026-10-30T09:00:00.000Z",
        "closed": false,
        "createdAt": "2026-10-25T09:00:00.000Z"
      },
      "car": {
        "id": "00000000-0000-4000-8000-000000000001",
        "user_id": "1",
        "model": "Golf",
        "year": 2019,
        "brand": "Volkswagen",
        "color": "Blue",
        "mileage": 42000,
        "estimated_value": 16500,
        "description": "Well-kept hatchback with a 1.5 TSI engine and adaptive cruise control.",
        "history": "One previous owner. Full dealer service history.",
        "status": "In an active auction",
        "createdAt": "2026-10-25T09:00:00.000Z"
      },
      "photos": [
        {
          "id": "5f1c2b9e-3a4d-4e8f-9b10-2c3d4e5f6a7b",
          "car_id": "00000000-0000-4000-8000-000000000001",
          "filename": "volkswagen.png"
        }
      ]
    }
  ],
  "meta": { "APIversionNumber": "1.0.0", "count": 1, "offset": 0, "limit": 10 }
}
```

`GET /auctions/{id}` and `DELETE /auctions/{id}` return the auction object alone in `data`. An unknown id gives `404`: `{ "error": { "code": "NOT_FOUND", "message": "Auction not found" } }`.

### Gateway errors

| Situation | Status | Body |
| --- | --- | --- |
| Missing, invalid or expired token | 401 | `{ "error": "Invalid or expired token" }` |
| Unknown path | 404 | `{ "error": "Not found" }` |
| Service behind the gateway is down | 502 | `{ "error": "car-service is unavailable" }` (or auth-service, auction-service) |
