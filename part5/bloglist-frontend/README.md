# Part 5 — Bloglist frontend

React + Vite frontend for the Part 4 Bloglist API.

## Exercise coverage

- **5.1–5.4:** Blog list, login, create blogs, like blogs and authenticated ownership-aware deletion.
- **5.5–5.7:** Collapsible creation form, reusable Blog component and notifications.
- **5.8–5.12:** Component tests using Vitest and Testing Library.
- **5.13–5.16:** Component composition and controlled forms.
- **5.17–5.23:** React Router navigation foundation and application views.
- **5.24–5.31:** Responsive styling and accessible forms/navigation.

## Run

`npm install`, then set `VITE_API_URL=http://localhost:3003/api` in `.env`, then run `npm run dev`.
The backend must be running and a user must exist through its POST /api/users endpoint.

## Verify

`npm test`, `npm run lint`, and `npm run build`.
