# SkillAura — Learning Path Dashboard

A full-stack learning management and skill-tracking platform built with **React**, **Vite**, **Tailwind CSS**, **Flask**, and **MongoDB**. SkillAura helps learners follow structured skill roadmaps, track module progress, take quizzes, earn XP and achievements, climb leaderboards, and get AI-assisted guidance, while giving administrators tools to manage users, content, and announcements.

---

## Features

- **Authentication & Profiles:** Email/password registration and login, Google OAuth sign-in, JWT access/refresh token rotation, and profile settings.
- **Skill Roadmaps & Projects:** Browse skill tracks, follow step-by-step roadmaps, mark modules as completed, and explore skill-aligned projects.
- **Quizzes & Gamification:** Skill quizzes with XP rewards, leveling, daily activity streaks, streak freezes, achievements, and a global leaderboard.
- **Dashboard & Analytics:** Progress overview, adaptive analytics charts, and personalized learning recommendations.
- **AI Learning Assistant:** Built-in chatbot endpoint (`/api/v1/chatbot/ask`) integrated into the dashboard.
- **Notifications & Announcements:** Real-time polling notifications for user events and admin-broadcast announcements.
- **Admin Console & CMS:** Role-protected admin routes (`/admin`, `/admin/content`) for user management (roles, deletions), platform stats, and creating/editing/deleting skills and projects.
- **Theming & Motion:** Responsive light/dark theme toggle with Framer Motion page transitions.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 8, Tailwind CSS v4, React Router DOM 7, Axios, Chart.js (`react-chartjs-2`), Framer Motion, React Toastify, `@react-oauth/google` |
| **Backend** | Python 3.11, Flask 3.1, PyMongo (MongoDB), Flask-JWT-Extended, Flask-Bcrypt, Flask-CORS, Flask-Limiter, Flask-Talisman, Loguru, Gunicorn |
| **AI Integrations** | Google Gemini (`google-genai` / `google-generativeai`), `g4f`, `freegpt`, `duckduckgo_search` |

---

## Project Structure

```text
LPD/
├── backend/
│   ├── app.py                  # Flask entry point & blueprint registration
│   ├── config.py               # Environment configuration
│   ├── requirements.txt        # Python dependencies
│   ├── runtime.txt             # Python runtime version (3.11.11)
│   ├── seed.py                 # Seeds initial skills and roadmaps
│   ├── controllers/            # Request handlers (auth, api, admin, notifications, chatbot)
│   ├── middleware/             # Security headers, rate limiting, error handlers
│   ├── repositories/           # Database access layer
│   ├── routes/                 # Blueprint definitions (/api/v1/*)
│   ├── scripts/                # DB indexes/validation (init_db.py), admin creation, seeders
│   ├── services/               # Business logic & gamification engine
│   └── utils/                  # MongoDB client, Flask extensions, response helpers
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── vercel.json             # SPA rewrite rules for Vercel
    └── src/
        ├── App.jsx             # Application routes & transitions
        ├── components/         # Layout, ChatBot, AdminRoute, PageTransition
        ├── context/            # AuthContext, ThemeContext
        ├── pages/              # Landing, Auth, Dashboard, Skills, Roadmap, Quiz, Projects, Leaderboard, Admin
        └── services/           # Axios client & token refresh interceptors
```

---

## Prerequisites

- **Python** `3.11+`
- **Node.js** `18+` and **npm**
- **MongoDB** (local instance or MongoDB Atlas connection string)

---

## Environment Variables

### Backend (`backend/.env`)

Create a `.env` file inside `backend/`:

```env
MONGO_URI=mongodb://localhost:27017/lpd_db
JWT_SECRET_KEY=your_strong_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

### Frontend (`frontend/.env` or `frontend/.env.production`)

```env
VITE_API_URL=http://localhost:5000/api/v1
```

---

## Getting Started

### 1. Backend Setup

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS / Linux
# source venv/bin/activate

pip install -r requirements.txt
```

Initialize database indexes, seed skills/roadmaps, and optionally create an admin user:

```bash
python scripts/init_db.py
python seed.py
python scripts/create_admin.py
```

Run the Flask development server:

```bash
python app.py
```

The API runs by default at `http://localhost:5000`.

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Frontend Scripts

- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle into `dist/`
- `npm run lint` — Run `oxlint`
- `npm run preview` — Preview the production build locally

---

## API Overview

All API routes are mounted under `/api/v1`:

| Prefix | Highlights |
| --- | --- |
| `/api/v1/auth` | `POST /register`, `POST /login`, `POST /google-login`, `POST /refresh`, `PUT /profile` |
| `/api/v1` | `GET /skills`, `GET /roadmap/<skill_name>`, `GET/POST /progress/roadmap`, `GET /projects`, `GET /quiz/<skill_name>`, `POST /quiz/submit`, `GET /dashboard`, `GET /analytics`, `GET /leaderboard`, `GET /achievements`, `POST /chatbot/ask` |
| `/api/v1/admin` | `GET /users`, `DELETE /users/<user_id>`, `PUT /users/<user_id>/role`, `POST /announcements`, CRUD for `/skills` and `/projects` |
| `/api/v1/notifications` | `GET /`, `POST /read` |

---

## Deployment

- **Backend:** Ready for Gunicorn-based hosting (e.g., Render) using `backend/runtime.txt` (`python-3.11.11`) and `backend/requirements.txt`.
- **Frontend:** Configured for SPA routing on Vercel via `frontend/vercel.json`.
