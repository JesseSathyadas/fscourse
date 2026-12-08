# Part 5 — Testing React apps

Full Stack Open Part 5 Bloglist frontend, connected to the Part 4 Express API.

## Exercise coverage (5.1–5.31)

| Exercises | Implementation |
|---|---|
| 5.1–5.2 | Login, JWT handling, localStorage persistence, logout and session clearing |
| 5.3–5.4 | Authenticated blog creation and timed success/error notifications |
| 5.5–5.6 | Toggleable create-blog view and isolated form state |
| 5.7–5.9 | Expand/collapse blog details, like operation and preservation of populated user information after update |
| 5.10–5.11 | Sort by likes and owner-only deletion with confirmation |
| 5.12–5.16 | Component separation, PropTypes and Vitest/React Testing Library tests for forms, notifications, blog components and access control |
| 5.17–5.23 | Playwright end-to-end tests for login form, successful/failed login, create, like, delete, owner-only delete and sorting |
| 5.24–5.26 | React Router views for blog list, login, single blog and blog creation; like/delete navigation |
| 5.27 | Single-blog view tests for anonymous, authenticated non-owner and creator permissions |
| 5.28 | Updated Playwright E2E coverage for the routed application |
| 5.29–5.31 | Styled-components styling for forms, navigation/notifications and blog cards |

## Requirements

- Node.js 22+
- Part 4 backend running on port 3003 (default)
- MongoDB configured for the Part 4 backend

## Start the backend

From `part4/bloglist-backend`, configure `.env` and run:

```bash
npm install
npm run dev
```

## Start the frontend

From this directory:

```bash
npm install
npm run dev
```

Vite proxies `/api` to `http://localhost:3003`. Override with `VITE_BACKEND_URL` if required.

## Verification

```bash
npm test
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
```

The Playwright suite stubs the API at the browser boundary so E2E UI flows can be tested deterministically without a live MongoDB instance. For a full integration run, start the Part 4 backend and use a dedicated test database.

Deployment is intentionally not included.
