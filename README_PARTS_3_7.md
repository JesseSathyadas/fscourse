# Full Stack Open — Solutions

This branch contains separate implementations and verification workflows for the later course material. The original `main` branch and the submitted Parts 0–2 are preserved.

## Projects

| Part | Project | Stack | Verification |
|---|---|---|---|
| 3 | [Phonebook backend](part3/phonebook-backend) | Node.js, Express, MongoDB, Mongoose | API integration tests, ESLint |
| 4 | [Bloglist backend](part4/bloglist-backend) | Express, MongoDB, JWT, bcrypt | API + helper tests, ESLint |
| 5 | [Bloglist frontend](part5/bloglist-frontend) | React, Vite, React Router, Vitest | Component tests, ESLint, production build |
| 6 | [State management](part6/state-management) | React, Zustand, Vitest | Store tests, ESLint, production build |
| 7 | [Next.js bloglist](part7/nextjs-bloglist) | Next.js App Router, TypeScript, Server Actions | Service tests, ESLint, production build |

## Verification policy

Each part has its own GitHub Actions workflow under `.github/workflows/`. Each workflow executes its test command three consecutive times, then runs linting and/or a production build. Check the Actions tab for the authoritative status.

## Notes and limitations

- Part 3 deployment and Part 5/7 external hosting are not performed automatically. They require user-owned hosting accounts and environment credentials.
- Part 4 requires `MONGODB_URI` and a strong `SECRET`; see each project's `.env.example`.
- Part 7's sample service uses process memory to demonstrate Server Actions and route revalidation. Data resets on restart; replace it with a persistent database before real production use.
- The course provider has moved Parts 6 onwards to MOOC.fi. Part 6 here follows the April 2026 Zustand-based anecdote material; Part 7 here implements the separate MOOC.fi Next.js blog exercises. The legacy Extension material is a separate course offering, so confirm the exact course/part mapping in your MOOC account before submitting these folders. A GitHub commit is not an official course submission.
