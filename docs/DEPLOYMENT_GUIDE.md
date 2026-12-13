# Deployment guide

## MongoDB Atlas
Create a cluster/database user, allow the backend host in network access, and set `MONGODB_URI` in the backend host.

## Backend (Render)
- Create a Web Service rooted at `backend`.
- Build command: `npm install`
- Start command: `npm start`
- Add `MONGODB_URI`, long random `JWT_SECRET`, `JWT_EXPIRES_IN`, `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CLIENT_URL` (your deployed frontend origin), `GITHUB_USERNAME`, and optional `GITHUB_TOKEN`.
- Health check path: `/health`.

## Frontend (Netlify)
- Base directory: `frontend`
- Build command: `npm run build`
- Publish directory: `dist`
- Environment variable: `VITE_API_URL=https://your-api-host/api`
- Add SPA redirect rule: `/* /index.html 200`.

## Final checks
Verify API health, CORS preflight, admin login, protected route behavior, project CRUD, DSA CRUD, GitHub profile/repositories and contact submission. Use HTTPS in production. Rotate secrets if exposed.
