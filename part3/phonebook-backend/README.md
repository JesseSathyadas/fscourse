# Part 3 — Phonebook

Full Stack Open Part 3 solution: Express REST API, MongoDB/Mongoose persistence and a React frontend served by Express in production.

## Exercise mapping

- **3.1–3.6:** Express server, phonebook endpoints, `/info`, CRUD operations, request validation and unknown-endpoint handling.
- **3.7–3.8:** Morgan request logging, including the JSON request body.
- **3.9:** Connect the frontend to the backend; the React app uses the relative `/api/persons` URL and Vite proxies it locally.
- **3.10:** Deployment configuration and instructions are in [DEPLOYMENT.md](./DEPLOYMENT.md). A real public deployment URL must be created and tested by the repository owner.
- **3.11:** Production frontend build is served by Express from `dist/`; run `npm run build:ui`.
- **3.12:** MongoDB Atlas command-line utility in `mongo.js`.
- **3.13–3.18:** Database-backed list/create/delete/update/get-one/info routes, Mongoose model and centralized error handling.
- **3.19:** Unique name validation using `mongoose-unique-validator`.
- **3.20:** Name length and phone-number validation; frontend displays API validation errors.
- **3.21:** Production build and deployment procedure documented in [DEPLOYMENT.md](./DEPLOYMENT.md).
- **3.22:** ESLint configuration with recommended rules and additional style rules.

## Run locally

1. Install Node.js 22+ and MongoDB, or create a MongoDB Atlas cluster.
2. Run `npm install` in this directory.
3. Copy `.env.example` to `.env`.
4. Replace the example Atlas username, host and password placeholder with your own database credentials. Never commit `.env`.
5. Run `npm start` or `npm run watch`.
6. Open `http://localhost:3001` for the frontend, `/api/persons` for JSON and `/info` for the info page.

## MongoDB command-line exercise (3.12)

The URI in `.env` must contain the literal `<password>` placeholder where the MongoDB database user's password belongs.

- `node mongo.js yourpassword` — list all entries.
- `node mongo.js yourpassword Anna 040-1234556` — add Anna.
- `node mongo.js yourpassword "Arto Vihavainen" 045-1232456` — add a name containing spaces.

The password is supplied as a command-line argument and is not stored in source code.

## Verify

- `npm test` — API integration tests using an ephemeral MongoDB instance.
- `npm run lint` — ESLint.
- `npm run build:ui` — lint and production-build the React frontend into this backend's `dist/` directory.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the production deployment procedure.
