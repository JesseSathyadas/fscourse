# Deploying the phonebook

The application is configured to serve the production-built React frontend from the Express backend. The frontend is built into `dist/` by `npm run build:ui`.

## 1. Create a MongoDB Atlas database

1. Create a MongoDB Atlas cluster and a database user.
2. Allow network access from your hosting provider (or temporarily use the provider's documented outbound IP policy).
3. Copy the connection string. Do not commit it to Git.

## 2. Deploy the repository

Create a Node web service in Render from this repository.

- Root directory: leave blank (repository root)
- Build command: `cd part3/phonebook-backend && npm install && npm run build:ui`
- Start command: `cd part3/phonebook-backend && npm start`
- Environment variable: `MONGODB_URI` = your Atlas connection string
- Environment variable: `PORT` is supplied by Render; the server reads it automatically.

The frontend uses the relative `/api/persons` path, so it is served from the same origin as the backend.

## 3. Verify the deployment

After deployment, open these routes:

- `/info` — should show the current phonebook entry count and request time.
- `/api/persons` — should return JSON.
- `/` — should load the React phonebook.

Add, update, and delete a test entry in the UI, then refresh the page to verify that the database persists the changes.

## 4. Submit

Add the final public service URL to the root README and to the course submission comments. Never add database credentials or a private connection string to the repository.
