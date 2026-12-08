# Part 3 — Phonebook backend

Full Stack Open Part 3 solution: Node.js, Express, MongoDB/Mongoose and a React frontend served by the backend in production.

## Exercise coverage

- **3.1–3.8:** Express application, phonebook REST API, info endpoint, request logging, error handling and unknown endpoint handling.
- **3.9:** Standalone MongoDB command-line utility (`mongo.js`) to add an entry or list all entries.
- **3.10–3.18:** MongoDB-backed phonebook, Mongoose model, list/create/delete/update operations and database persistence.
- **3.19–3.21:** Validation, duplicate-name handling, error responses and ESLint configuration.
- **3.22:** Refactoring into controllers, models, configuration and middleware modules.

The React frontend is in `../phonebook-frontend`.

## Run locally

1. Install Node.js 20+ and MongoDB (or use MongoDB Atlas).
2. Run `npm install` in this directory.
3. Copy `.env.example` to `.env` and set `MONGODB_URI`.
4. Run `npm start` to start the server.
5. Run `npm run watch` to start the server with Node's watch mode.
6. Open `http://localhost:3001/api/persons` or `http://localhost:3001/info`.

## MongoDB command-line exercise (3.9)

Run from this directory:

- `node mongo.js` — list all phonebook entries.
- `node mongo.js "Ada Lovelace" "040-123456"` — add an entry.

The utility reads `MONGODB_URI` from the environment or local `.env` file and closes its database connection after the operation.

## API verification

Use the requests in `requests/phonebook.rest` with the VS Code REST Client extension.

Run:

- `npm test` — API integration tests using an ephemeral MongoDB instance.
- `npm run lint` — ESLint.
- `npm run build:ui` — build the React frontend into the backend's `dist` directory.

## Deployment

Follow [DEPLOYMENT.md](./DEPLOYMENT.md). Deployment requires your own MongoDB Atlas database and hosting account. Do not commit credentials. Once deployed, add the public URL to the root README and to your course submission.
