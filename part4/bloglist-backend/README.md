# Part 4 — Testing Express servers, user administration

This directory contains the Full Stack Open Part 4 Bloglist backend solution. It uses Node.js, Express, MongoDB/Mongoose, Node's built-in test runner, Supertest, bcryptjs and JSON Web Tokens.

## Exercise coverage (4.1–4.23)

| Exercises | Implementation |
|---|---|
| 4.1–4.2 | Backend project structure split into app, server entry point, controllers, models, configuration and middleware |
| 4.3 | `dummy` helper and unit test |
| 4.4 | `totalLikes` helper and unit tests |
| 4.5 | `favoriteBlog` helper and unit tests |
| 4.6 | `mostBlogs` helper and unit tests |
| 4.7 | `mostLikes` helper and unit tests |
| 4.8 | Supertest integration test for GET /api/blogs |
| 4.9 | Blog JSON serializes MongoDB _id as id |
| 4.10 | Authenticated blog creation and database-state verification |
| 4.11 | Default likes value is zero |
| 4.12 | Missing title or URL returns HTTP 400 |
| 4.13 | Delete blog endpoint, tests, and owner authorization |
| 4.14 | Update blog likes endpoint and tests |
| 4.15 | Create users with bcrypt-hashed passwords and list users |
| 4.16 | Username/password length validation and unique usernames |
| 4.17 | Blog-to-user references, populated blog creator and user blog lists |
| 4.18 | Login endpoint returns a signed JWT; invalid credentials return 401 |
| 4.19 | Blog creation requires a valid Bearer token and associates the creator |
| 4.20 | Authorization token extraction middleware |
| 4.21 | Only the blog creator can delete their blog |
| 4.22 | User extraction middleware attaches the authenticated user to request |
| 4.23 | Tests verify authenticated creation and HTTP 401 without a token |

Deployment is intentionally excluded, as requested.

## Requirements

- Node.js 22 or later
- MongoDB running locally, or a MongoDB Atlas connection string

## Setup

```bash
npm install
cp .env.example .env
```

Set `MONGODB_URI` and a long random `SECRET` in `.env`. Never commit the real `.env` file.

## Run

```bash
npm run dev
```

The API listens on port 3003 by default.

## Test and lint

```bash
npm test
npm run lint
```

Tests use MongoDB Memory Server, so they do not require a running local database or production database credentials. The test suite runs sequentially to avoid sharing one in-memory database between concurrent tests.

## API routes

| Method | Route | Purpose | Authentication |
|---|---|---|---|
| GET | /api/blogs | List blogs with creator information | No |
| POST | /api/blogs | Create a blog for the logged-in user | Bearer token |
| PUT | /api/blogs/:id | Update blog likes | No |
| DELETE | /api/blogs/:id | Delete a blog owned by the logged-in user | Bearer token |
| GET | /api/users | List users and their blogs | No |
| POST | /api/users | Create a user | No |
| POST | /api/login | Authenticate and return a JWT | Credentials |

Use `Authorization: Bearer <token>` for protected blog operations. REST Client examples are provided in `requests/bloglist.rest`.
