# SkillAura — Learning Path Dashboard

SkillAura is a full-stack learning and skill-tracking platform designed to help students follow structured learning paths, measure progress, practice with quizzes, and build consistent learning habits. Administrators can manage content and users from a dedicated console.

[Hosted frontend](https://skill-aura-frontend.vercel.app/) · [Frontend repository](https://github.com/Baluuuuu06/SkillAura-Frontend) · [Backend repository](https://github.com/Baluuuuu06/SkillAura-Backend)

## Problem and approach

Learners often work across disconnected tutorials, notes and practice tools, making it difficult to see what to learn next or track progress. SkillAura brings roadmaps, projects, quizzes, learning analytics and gamification into one dashboard.

## Core features

| Module | Purpose |
| --- | --- |
| Authentication and profiles | Registration, login, Google sign-in and profile management |
| Learning paths | Skill roadmaps, module completion and suggested projects |
| Quizzes | Topic practice, results and weak/strong topic feedback |
| Gamification | XP, levels, streaks, freezes, achievements and leaderboard |
| Analytics | User progress, activity and dashboard visualizations |
| AI mentor | Gemini-backed learning assistant |
| Admin console | User roles, content management and announcements |

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite 8, Tailwind CSS 4, React Router, Axios, Chart.js, Framer Motion |
| Backend | Python 3.11, Flask, Flask-JWT-Extended, Flask-Bcrypt, PyMongo, Loguru |
| Data and AI | MongoDB (local or Atlas), Google Gemini |
| Hosting | Vercel frontend; Gunicorn-compatible Flask backend |

## Architecture

```mermaid
flowchart LR
  U["Student / administrator"] --> F["React dashboard"]
  F --> R["Flask REST API /api/v1"]
  R --> A["Authentication and services"]
  A --> M[("MongoDB: lpd_db")]
  A --> G["Gemini learning assistant"]
```

## Project structure

```text
LearningPathDashboard/
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── controllers/
│   ├── middleware/
│   ├── repositories/
│   ├── routes/
│   ├── scripts/
│   ├── services/
│   └── utils/
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vercel.json
└── README.md
```

## Quick start

Prerequisites: Python 3.11, Node.js 22.12+ (or 24), npm and a local/disposable MongoDB instance.

```bash
git clone https://github.com/Baluuuuu06/LearningPathDashboard.git
cd LearningPathDashboard
```

### 1. Backend

```bash
cd backend
python -m venv .venv
```

Activate `.venv` with `.\.venv\Scripts\Activate.ps1` on Windows PowerShell or `source .venv/bin/activate` on macOS/Linux.

```bash
python -m pip install -r requirements.txt
```

Create `backend/.env` locally:

```env
MONGO_URI=mongodb://localhost:27017/lpd_db
JWT_SECRET_KEY=replace_with_a_strong_random_secret
GEMINI_API_KEY=your_own_key
GOOGLE_CLIENT_ID=your_public_google_oauth_client_id
PORT=5000
```

The Gemini client is initialized at startup in the current backend. Use your own configured key. Google sign-in also requires compatible frontend client and allowed origins. Keep all real credentials out of Git.

For an empty **development** database only, inspect and run `python scripts/init_db.py`, `python seed.py` and `python scripts/seed_questions.py` to set up sample content. Review `scripts/create_admin.py` before provisioning a local administrator; replace demonstration credentials locally. Do not run setup/seed scripts on a live database.

```bash
python app.py
```

API base: `http://127.0.0.1:5000/api/v1`.

### 2. Frontend

Open a second terminal at the repository root:

```bash
cd frontend
npm ci
```

Create `frontend/.env.local`:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

```bash
npm run dev
```

Open the URL shown by Vite, normally `http://localhost:5173`. For frontend commands and integration notes see [frontend/README.md](frontend/README.md).

## API overview

| Area | Routes |
| --- | --- |
| Authentication | `/api/v1/auth/{register,login,google-login,refresh}` and profile |
| Learning | Skills, roadmaps, projects, quiz generation and submission |
| Progress | Dashboard, analytics, leaderboard, achievements |
| Administration | Users, roles, skills, projects and announcements |
| Notifications and assistant | Notification endpoints and `/api/v1/chatbot/ask` |

## Testing and deployment

Use `npm ci` and `npm run build` in `frontend/` to verify the production bundle. Run backend auth, role, quiz and progress tests against an isolated MongoDB instance before deploying.

The 31 December 2026 code-hardening review [PR #1](https://github.com/Baluuuuu06/LearningPathDashboard/pull/1) passed frontend production build, desktop/mobile login checks and isolated Flask endpoint checks using simulated MongoDB. Real MongoDB integration was not verified, so the code changes remain in review. This is not a claim that live integration or every feature has been tested.

The Vercel frontend is configured for SPA routes via `frontend/vercel.json`. Use a production WSGI server with environment secrets for Flask and verify API URL, OAuth, authentication and database integration in staging first.

## Maintainer

[Bala Subrahmanyam Pasumarty](https://github.com/Baluuuuu06) · [Portfolio](https://my-portfolio-cdxs.vercel.app/)
