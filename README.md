# Personal Portfolio & Coding Tracker

### A Modern Full-Stack Developer Portfolio with Coding Progress and GitHub Activity Tracking

A full-stack personal portfolio platform built to showcase professional experience, technical skills, education, projects, and coding activities in one place.

The platform combines a modern public-facing portfolio with a secure admin dashboard, allowing the portfolio owner to manage website content, maintain projects and skills, monitor coding progress, and display GitHub activity.

---

## Overview

**Personal Portfolio & Coding Tracker** is designed to be more than a traditional portfolio website.

It brings together two important aspects of a developer's professional presence:

1. **Developer Portfolio** — A professional online profile where visitors can explore projects, technical skills, education, and contact information.
2. **Coding Activity Tracker** — A centralized dashboard for monitoring coding progress, displaying GitHub information, and presenting development activity.

The project follows a frontend-backend architecture, with a React-based user interface communicating with a Node.js and Express API backed by MongoDB.

---

## Key Features

### 1. Public Developer Portfolio

A modern, responsive portfolio where visitors can explore the developer's professional profile.

Features include:

- Professional introduction and hero section.
- About section and developer profile.
- Technical skills and technology stack.
- Education and learning background.
- Project portfolio and project descriptions.
- GitHub repository links.
- Live project links, where available.
- Resume and CV access.
- Contact section.
- Responsive navigation and page layouts.
- Modern animations and interactive elements.

### 2. Projects Showcase

Display development projects in an organized portfolio.

Project management supports:

- Adding new projects.
- Updating existing project details.
- Removing projects.
- Project titles and descriptions.
- Technology stack information.
- Project categories.
- Repository links.
- Live demo links.
- Project images.
- Featured project selection.
- Display ordering.

Visitors can explore projects and access their source repositories or live applications when links are provided.

### 3. Technical Skills Management

Showcase technical knowledge through an organized skills section.

Skill management includes:

- Adding technical skills.
- Editing skill information.
- Deleting skills.
- Categorizing skills.
- Setting skill proficiency levels.
- Managing display order.

Technology areas can include:

- Programming Languages
- Frontend Development
- Backend Development
- Database Technologies
- Developer Tools
- Version Control
- Cloud and Deployment
- AI and Generative AI
- System Design
- Data Structures and Algorithms

### 4. Education & Learning Profile

Present academic and professional learning information.

Education records can include:

- Institution name.
- Qualification.
- Field of study.
- Course description.
- Start date.
- Completion date.
- Current or completed status.

### 5. Coding Progress Tracker

A dedicated area for presenting programming practice and coding progress.

The coding tracker is designed to bring coding-related information together in a single dashboard.

Its intended capabilities include:

- Displaying coding progress information.
- Organizing coding-related statistics.
- Presenting problem-solving activity.
- Monitoring learning progress.
- Showing coding activity alongside portfolio information.

The exact statistics displayed depend on the connected coding data sources and implemented integrations.

### 6. GitHub Integration

Connect the portfolio with a GitHub account to present development activity.

GitHub-related capabilities include:

- GitHub profile integration.
- Repository information.
- Public repository discovery.
- Development activity information.
- GitHub-related dashboard statistics.
- Displaying project repository links.
- Connecting portfolio projects with source code.

GitHub configuration is managed through backend environment variables rather than hardcoding credentials in frontend source code.

### 7. Admin Dashboard

A protected administration area for managing portfolio content.

The admin dashboard provides a centralized interface for maintaining the website without manually editing frontend components for every content update.

Administrative capabilities include:

- Secure administrator authentication.
- Dashboard overview.
- Project management.
- Skills management.
- Education management.
- Coding information management.
- GitHub integration settings.
- Portfolio content management.
- Contact message management.

### 8. Secure Authentication

The application uses a backend authentication system to protect administrative functionality.

Security features include:

- JWT-based authentication.
- HTTP-only authentication cookies.
- Protected API routes.
- Administrator role validation.
- Trusted-origin protection.
- Configurable token expiration.
- Environment-based credentials.
- CORS configuration.
- Security headers using Helmet.

The public portfolio remains accessible without requiring visitors to log in.

### 9. Contact System

Visitors can use the contact form to send messages.

The backend contact system supports:

- Name.
- Email address.
- Subject.
- Message.
- Message storage.
- Read-status management.
- Rate limiting.

The backend can also be configured for email notifications using the appropriate mail configuration.

### 10. Responsive User Experience

The interface is designed to work across different screen sizes.

Design considerations include:

- Desktop layouts.
- Tablet layouts.
- Mobile-friendly navigation.
- Responsive content sections.
- Interactive dashboard panels.
- Smooth transitions.
- Consistent visual components.
- Reusable React components.

---

## Technology Stack

The application uses the following technologies.

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Component-based user interface |
| Vite | Frontend development server and build tool |
| JavaScript | Application logic |
| Tailwind CSS | Utility-first styling |
| Axios | API communication |
| React Context API | Global state management |
| React Router | Client-side navigation |
| Framer Motion | Animations and transitions |
| CSS | Custom styling and responsive layouts |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API and server framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JSON Web Token | Authentication |
| bcrypt | Password hashing, where configured |
| Helmet | HTTP security headers |
| CORS | Cross-origin request configuration |
| Cookie Parser | Cookie handling |
| Express Rate Limit | API rate limiting |

### External Integrations

| Technology | Purpose |
|---|---|
| GitHub API | GitHub profile and repository information |
| MongoDB | Persistent application data |
| Email service | Optional contact-form notifications |

### Development Tools

- Git
- GitHub
- npm
- Visual Studio Code
- Postman or similar API testing tools

---

## Application Architecture

The project uses a separated frontend and backend architecture.

```text
PERSONAL-PORTFOLIO-CODING-TRACKER/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── services/
│   ├── utils/
│   ├── validators/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   ├── assets/
│   │   └── resume/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── sections/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── utils/
│   │   └── App.jsx
│   │
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│
├── .gitignore
├── README.md
└── package.json
```

*The directory structure above represents the main application organization. Individual files and subdirectories may vary as the project evolves.*

---

## Backend API Structure

The Express backend organizes functionality into dedicated API routes.

| API Endpoint | Purpose |
|---|---|
| `/api/auth` | Administrator authentication |
| `/api/projects` | Project management |
| `/api/skills` | Technical skills management |
| `/api/coding` | Coding tracker information |
| `/api/github` | GitHub integration |
| `/api/dashboard` | Dashboard information |
| `/api/contact` | Contact form and messages |
| `/api/content` | Portfolio content management |

### Health Check

The backend provides a health-check endpoint:

```http
GET /api/health
```

Expected response:

```json
{
  "status": "ok",
  "service": "personal-portfolio-coding-tracker-api"
}
```

---

## Installation & Setup

Follow these steps to run the application locally.

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB database
- Git
- GitHub account (for GitHub integration)

### 1. Clone the Repository

```bash
git clone https://github.com/yesh22750/personal-portfolio-coding-tracker.git
```

Navigate into the project:

```bash
cd personal-portfolio-coding-tracker
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure the backend environment variables:

```env
PORT=5000
NODE_ENV=development

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:5173

ADMIN_NAME=Your Name
ADMIN_EMAIL=your_email@example.com
ADMIN_PASSWORD=your_secure_admin_password

GITHUB_USERNAME=your_github_username
GITHUB_TOKEN=your_github_token
```

Use your own values. Never commit actual credentials, database connection strings, tokens, or passwords.

Start the backend:

```bash
npm run dev
```

The backend should be available at:

```text
http://localhost:5000
```

Use the production start script defined in `backend/package.json` when running the backend in production.

### 3. Frontend Setup

Open another terminal and navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

### 4. Production Build

To create an optimized frontend production build:

```bash
cd frontend
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Environment Variables

### Backend Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `NODE_ENV` | Application environment |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used for signing authentication tokens |
| `JWT_EXPIRES_IN` | JWT expiration duration |
| `CLIENT_URL` | Frontend origin allowed by CORS |
| `ADMIN_NAME` | Administrator display name |
| `ADMIN_EMAIL` | Administrator login email |
| `ADMIN_PASSWORD` | Administrator password configuration |
| `GITHUB_USERNAME` | GitHub account username |
| `GITHUB_TOKEN` | GitHub API access token, when required |

### Frontend Environment Variables

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

**Security note:** Never place private API tokens, passwords, JWT secrets, or database credentials in frontend environment variables. Vite exposes `VITE_` variables to browser code.

---

## Security Practices

Security is an important part of the application architecture.

The project incorporates:

- HTTP-only authentication cookies.
- Protected administrator routes.
- JWT authentication.
- Environment-based configuration.
- CORS restrictions.
- Helmet security headers.
- API rate limiting.
- Backend request validation.
- Separation of frontend and backend configuration.
- Git ignore rules for sensitive environment files.

The `.env` files containing actual credentials should never be uploaded to GitHub.

---

## Deployment

The frontend and backend are maintained as separate application components within one GitHub repository.

They can be deployed independently.

### Frontend Deployment

Possible hosting platforms:

- Vercel
- Netlify

Configure the frontend API URL to point to the deployed backend.

### Backend Deployment

Possible hosting platforms:

- Render
- Railway
- Other Node.js-compatible hosting providers.

Configure the production environment variables, including:

- MongoDB connection string.
- JWT secret.
- Administrator credentials.
- Frontend origin.
- GitHub configuration.

### Database

MongoDB Atlas can be used for a managed cloud database.

Ensure that the backend hosting provider is allowed to connect to the database.

---

## Project Goals

The main goals of this project are:

1. Build a professional developer portfolio.
2. Showcase technical skills and completed projects.
3. Integrate GitHub information.
4. Present coding progress in a centralized dashboard.
5. Provide a secure content-management system.
6. Reduce the need for manual frontend content changes.
7. Practice real-world full-stack development.
8. Build a scalable and maintainable application architecture.

---

## Future Enhancements

Potential improvements include:

- More coding-platform integrations.
- Advanced DSA progress analytics.
- Coding streak visualizations.
- Interactive contribution calendars.
- Detailed project analytics.
- Enhanced dashboard charts.
- Advanced search and filtering.
- Improved notification management.
- More portfolio customization options.
- Additional performance optimizations.

These are potential enhancements and should not be considered implemented unless they are available in the application.

---

## Learning Outcomes

This project provides practical experience with:

- Full-stack JavaScript development.
- React component architecture.
- Context API state management.
- REST API development.
- MongoDB database integration.
- Authentication and authorization.
- Cookie-based authentication.
- GitHub API integration.
- Environment configuration.
- Frontend and backend separation.
- Responsive UI development.
- Git and GitHub workflows.
- Application deployment.

---

## Repository

**GitHub Repository:**

https://github.com/yesh22750/personal-portfolio-coding-tracker

---

## Author

**Yeshwanth A**

Full-Stack Developer

Interested in building modern web applications, solving programming problems, exploring AI technologies, and developing practical software solutions.

---

## License

This project is maintained as a personal developer portfolio and coding tracker.

All rights reserved by Yeshwanth A unless otherwise specified.
