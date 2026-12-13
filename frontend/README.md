# Frontend

React 18 + Vite + Tailwind CSS + React Router + Axios + Context API + Iconify + Recharts + Framer Motion.

## Setup
- `cp .env.example .env` (PowerShell: `Copy-Item .env.example .env`)
- Set `VITE_API_URL=http://localhost:5000/api`
- `npm install`
- `npm run dev`

Build: `npm run build`.

The portfolio is public; admin routes are protected. Contexts are separated by responsibility (auth, theme, sidebar, portfolio, coding, GitHub and notifications). API calls live in service modules.
