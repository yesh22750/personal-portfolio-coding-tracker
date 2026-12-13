# Personal Portfolio + Coding Tracker

A light, editorial portfolio website with a protected admin workspace for managing portfolio content and manually tracking DSA practice. Built with React + Vite + Tailwind, Node.js + Express, MongoDB + Mongoose, JWT, Context API, Iconify and Recharts.

## Quick start
1. Install Node.js 20+ and MongoDB (local or Atlas).
2. Copy `backend/.env.example` to `backend/.env`; set `MONGODB_URI`, `JWT_SECRET`, and `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
3. From `backend`: `npm install`, `npm run create-admin`, then `npm run dev`.
4. Copy `frontend/.env.example` to `frontend/.env`; set `VITE_API_URL=http://localhost:5000/api`.
5. From `frontend`: `npm install`, then `npm run dev`.
6. Open the Vite URL. Public portfolio works without login. Use the admin credentials configured in the backend to access `/login` and `/dashboard`.

## Important notes
- DSA entries are manually recorded; GitHub commits are shown as GitHub activity and are not counted as solved DSA problems.
- No public registration route is provided. Create the single admin account using the backend script.
- Add your real profile image at `frontend/public/images/profile/profile.jpg`, resume at `frontend/public/resume/resume.pdf`, and update placeholder portfolio content through the admin UI or seed data.
- GitHub public endpoints can be rate-limited. Set `GITHUB_USERNAME` and optionally `GITHUB_TOKEN` in the backend environment.
- Never commit `.env` files or expose backend secrets in frontend variables.

## Project structure
- `frontend/` React application, UI, contexts, API services and routes.
- `backend/` Express API, models, controllers, validation and authentication.
- `docs/` API, schema and deployment references.

## Deployment
Deploy `frontend` to Netlify or Vercel and `backend` to Render. Create a MongoDB Atlas database, set backend environment variables, and set `VITE_API_URL` to the deployed API base ending in `/api`. Configure `CLIENT_URL` to your deployed frontend origin. See `docs/DEPLOYMENT_GUIDE.md`.

© 2026 Yeshwanth A . All Rights Reserved.


Portfolio portrait: the homepage uses `frontend/public/images/profile/yeshwanth-portfolio-portrait.png`, based on the approved generated design reference. Replace this file if you later want to use a personal photograph.
