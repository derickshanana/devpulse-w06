# DevPulse Social Blogging API — Week 06 (All 4 Collections, OAuth, Testing)

Builds on Week 05. Adds full CRUD for **Posts** and **Comments** (Users and Categories already existed), Google OAuth login/logout, write-route protection, and Jest/Supertest unit tests for every collection's GET routes.

## What changed since Week 05
- **New collections with full CRUD:** Posts, Comments (models already existed as schema stubs — now have controllers, validators, and routes)
- **Google OAuth** (`passport-google-oauth20`) wired in via `data/passportConfig.js`, with `/login`, `/logout`, `/google/callback` routes
- **Protected routes:** POST/PUT/DELETE now require login across all four collections (Users, Categories, Posts, Comments) — well more than the required minimum of two
- **Testing:** `tests/` folder with one Jest + Supertest file per collection, testing GET all and GET by id (success, 400 for bad id, 404 for missing id)
- **Refactor:** split `server.js` into `app.js` (Express app, importable by tests) + `server.js` (connects DB, starts listening) — needed so tests can exercise routes without duplicating server startup logic

## Folder structure
```
devpulse-api/
  app.js                 <- Express app (used by both server.js and tests)
  server.js               <- entry point: connects DB, then starts app
  swagger.js
  seed.js
  package.json
  .env.example
  devpulse-w06.rest
  data/
    connect.js
    passportConfig.js     <- Google OAuth strategy setup
  models/
    User.js, Category.js, Post.js, Comment.js
  validators/
    userValidator.js, categoryValidator.js, postValidator.js, commentValidator.js
  controllers/
    users.js, categories.js, posts.js, comments.js
  middleware/
    errorHandler.js, asyncHandler.js, authenticate.js
  routes/
    index.js, users.js, categories.js, posts.js, comments.js
  tests/
    users.test.js, categories.test.js, posts.test.js, comments.test.js
```

## 1. Google OAuth setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
2. Create an OAuth 2.0 Client ID (Web application type).
3. Authorized redirect URI (local): `http://localhost:3000/google/callback`
4. Copy the Client ID and Client Secret.

## 2. Local setup
1. Copy `.env.example` to `.env`, fill in `MONGODB_URI`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL`, and a `SESSION_SECRET`.
2. `npm install`
3. `npm run seed` — inserts sample users, categories, posts, and comments (posts/comments reference the seeded users/categories automatically).
4. Edit `swagger.js`, set your real Render domain, then `npm run swagger`.
5. `npm start`

## 3. Test manually
- In a **browser**, visit `http://localhost:3000/login`, approve Google access, confirm the root page shows "Logged in as [name]".
- Try a protected route (e.g. POST `/posts`) via Swagger at `/api-docs` while logged out → expect `401`. Log in, try again → should succeed.
- `devpulse-w06.rest` has requests for Posts and Comments, including one intentionally unauthenticated request to demonstrate the 401.

## 4. Run the automated unit tests
```
npm test
```
This runs Jest + Supertest against your **real MongoDB** (via `MONGODB_URI` in `.env`), hitting the Express app directly (no server needs to be running separately). Tests cover GET all and GET by id for all four collections — success cases, invalid id format (400), and valid-but-missing id (404).

## 5. Push to GitHub, deploy to Render
Add all Google OAuth + session env vars to Render. Update the Google Cloud OAuth Client's redirect URI to include `https://YOUR-APP-NAME.onrender.com/google/callback`. Re-run `npm run swagger` with the real Render URL and push again.

## My individual contributions this week (Derick — Auth lead)
1. Implemented Google OAuth login/logout using Passport.js (`data/passportConfig.js`, plus the `/login`, `/logout`, and `/google/callback` routes), and built the `isAuthenticated` middleware protecting POST/PUT/DELETE across all four collections.
2. Built full CRUD, validation, and error handling for the **Posts** and **Comments** collections (the two new collections added this week), completing the data model from the team proposal.
3. Refactored `server.js` into a separate `app.js` so the Express app could be tested directly with Supertest, and wrote the Jest/Supertest unit test suite (`tests/`) covering GET and GET-by-id for all four collections.
