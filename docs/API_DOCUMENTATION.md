# API documentation

Base URL: `/api`

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/login` | Public + rate limit | Admin login |
| GET | `/auth/me` | Admin | Current admin |
| GET/POST | `/projects` | Public GET / Admin POST | List/create projects |
| PUT/DELETE | `/projects/:id` | Admin | Update/delete project |
| GET/POST | `/skills` | Public GET / Admin POST | List/create skills |
| DELETE | `/skills/:id` | Admin | Delete skill |
| GET/POST | `/coding/problems` | Admin | List/create DSA log |
| PUT/DELETE | `/coding/problems/:id` | Admin | Update/delete DSA log |
| GET | `/coding/analytics` | Admin | Difficulty/topic totals |
| GET | `/github/profile`, `/github/repos` | Admin | Public GitHub data via server |
| GET | `/dashboard/overview` | Admin | Dashboard counts |
| POST | `/contact` | Public + rate limit | Submit contact message |
| GET | `/content/education`, `/experience`, `/achievements` | Public | Portfolio content |

Protected endpoints require `Authorization: Bearer <JWT>`.
