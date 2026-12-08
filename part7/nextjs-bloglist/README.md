# Part 7 — Full Stack Open Next.js

This is a Next.js App Router blog application based on the new Full Stack Open Next.js course material on MOOC.fi.

## Implemented exercise scope

1. **Blog list:** navigation and a hardcoded list at `/blogs`.
2. **New blog:** `/blogs/new` form handled by a Server Action.
3. **Blog page:** dynamic `/blogs/[id]` route.
4. **Like button:** Server Action with hidden blog id and route revalidation.
5. **Rendered in order:** descending likes.
6. **Search:** URL search parameter `?filter=` handled by a Server Component.

## Run

Requires Node.js 20.9+.
- `npm install`
- `npm run dev`
- `npm run build && npm start`

## Important persistence note

The exercise uses an in-memory data service to demonstrate Server Components, Server Actions, redirects and revalidation. Data resets when the server process restarts and is not suitable for multi-instance/serverless production deployment. A persistent database should replace the service before production use.
