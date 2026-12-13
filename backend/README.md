# Backend API

Node.js + Express + MongoDB/Mongoose API. Authentication is single-admin JWT; public registration is intentionally disabled.

## Setup
- `cp .env.example .env` (PowerShell: `Copy-Item .env.example .env`)
- Configure MongoDB URI, JWT secret, admin credentials and `CLIENT_URL`.
- `npm install`
- `npm run create-admin`
- `npm run dev`

Health: `GET /health`. API prefix: `/api`.

## Security
Helmet, strict CORS allowlist, JSON body size cap, rate-limited login/contact endpoints, bcrypt password hashes, JWT issuer/audience validation, protected admin routes, Zod validation for auth and coding entries. Secrets remain server-side.
