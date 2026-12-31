# SkillAura — Frontend

The React interface for SkillAura, a personalized learning dashboard that helps students follow skill roadmaps, complete quizzes, track progress and stay motivated through gamification.

[Hosted frontend](https://skill-aura-frontend.vercel.app/) · [Backend](https://github.com/Baluuuuu06/SkillAura-Backend) · [Combined project](https://github.com/Baluuuuu06/LearningPathDashboard)

## What users can do

- Register, sign in with email/password or Google, and manage their profile.
- View progress, XP, levels, activity, streaks and learning analytics.
- Explore skills, roadmaps and projects; take topic quizzes and review results.
- Use the leaderboard, notifications and AI learning assistant.
- Access the administrator dashboard and content tools when authorized.
- Switch between light and dark themes on responsive layouts.

## Stack

React 19 · Vite 8 · Tailwind CSS 4 · React Router · Axios · Chart.js · Framer Motion · React Toastify · Google OAuth

## Project structure

```text
frontend/
├── public/             # Static files
├── src/
│   ├── components/     # Layout, chatbot and route protection
│   ├── context/        # Authentication and theme state
│   ├── pages/          # User and administrator screens
│   ├── services/       # REST API client and token refresh
│   ├── App.jsx         # Application routes
│   └── main.jsx        # React entry point
├── package.json
├── package-lock.json
├── vite.config.js
└── vercel.json
```

## Local setup

Prerequisites: Node.js 22.12+ (or 24), npm, and a running compatible Flask backend.

From the combined repository root:

```bash
cd frontend
npm ci
```

Create a local `.env.local` file if you need to override the API URL:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

Start the development server:

```bash
npm run dev
```

Open the address printed by Vite (usually `http://localhost:5173`). The backend must be started separately. Google OAuth also requires a correctly configured client, authorized origins and matching backend configuration; the client ID is currently configured in `src/main.jsx`. Never place private client secrets in Vite variables.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development |
| `npm run build` | Generate the production bundle |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run Oxlint |

## Integration and deployment

The frontend uses the backend's `/api/v1` REST endpoints through Axios. Access and refresh tokens are stored by the existing client; the refresh endpoint supplies a new access token. Vercel SPA routing is configured in `vercel.json`. Configure `VITE_API_URL` for the target environment and verify login, refresh and protected routes before promoting a deployment.

### Verification

The code-enhancement review [PR #1](https://github.com/Baluuuuu06/LearningPathDashboard/pull/1) has passed a production build and desktop/mobile login smoke tests using isolated API responses. Live database-backed authentication is still pending; those code changes remain unmerged. Run the build and test login against a safe staging backend for any release.

## Maintainer

[Bala Subrahmanyam Pasumarty](https://github.com/Baluuuuu06) · [Portfolio](https://my-portfolio-cdxs.vercel.app/)
