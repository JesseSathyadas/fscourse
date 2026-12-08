# Part 3 — Phonebook backend

This project implements the Part 3 phonebook REST API using Node.js, Express and MongoDB/Mongoose.

## Exercise mapping

- **3.1–3.6:** Express server, REST routes, JSON middleware, info endpoint and CRUD operations.
- **3.7–3.8:** Request logging, unknown endpoint and centralized error handling.
- **3.9–3.11:** Deployment preparation; use the environment variables below with a Node-compatible host.
- **3.12–3.18:** MongoDB persistence, Mongoose model, list/create/delete/update and validation.
- **3.19–3.22:** Duplicate-name handling, input validation, ESLint and refactoring.

## Run locally

1. Install Node.js 20 or newer and MongoDB.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `MONGODB_URI`.
4. Run `npm run dev` for development or `npm start` for production.
5. API is available at `http://localhost:3001/api/persons`.

## Verify

- `npm test` runs the API integration tests against an ephemeral MongoDB instance.
- `npm run lint` runs ESLint.

The tests require downloading the MongoDB memory-server binary on first run. Deployment is intentionally not performed automatically; configure the database and host credentials in your own deployment account.
