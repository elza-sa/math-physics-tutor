# AGENTS.md

Context for AI agents working on **Math-Physics Tutor**, an intelligent educational platform for mathematics and physics. Read this first, then open only the files relevant to the task. The user writes English and Czech; answer in the language of the question.

## What the system does

- Students explore mathematics and physics topics, solve interactive practice problems, request progressive hints, view step-by-step worked derivations, and receive AI-driven adaptive recommendations.
- An **instructor / administrator** manages curriculum topics, authors exercises with hints and explanations, monitors student accuracy analytics, and recalibrates the recommendation engine.
- An interactive **Virtual Physics & Motion Lab** (`virtual_lab.html`) allows students and instructors to simulate kinematic trajectories, force vectors, and orbital dynamics in real time with animated SVG graphics.
- Roles: `student`, `teacher`, `admin`. Anonymous users can freely solve sample exercises as guests and explore the curriculum catalog.

## Source of truth (read before changing behaviour)

| File | Content |
|------|---------|
| `docs/software_requirement_design_document.md` | Requirements, architecture chapter, deployment diagram text |
| `docs/data_model.md`, `docs/ERD diagram.puml` | Relational data model and entities |
| `docs/ui.md` | Page designs and element trees |
| `docs/openapi.yaml` | **API contract** between frontend and backend |
| `docs/*.puml` | UML diagrams (Use Case, ERD, Deployment in PlantUML) |
| `docs/lessons/` | Step-by-step implementation guide (Lessons 1 to 5) |
| `README.md` | How to run, configuration, tests |

When you change an endpoint, update `docs/openapi.yaml`, the backend, `js/api.js`, `js/mock-api.js`, and tests together. Schema changes go to the database schema and the ERD.

## Architecture

Frontend and backend each have their own web server / service layer; everything is configured for Docker Compose (`docker/docker-compose.yaml`).

| Service | Port | Role |
|---------|------|------|
| `frontend-server` (nginx) | 8080 | Serves `src/fe/src` / root static assets (mounted, no build step) |
| `backend-server` (nginx) | 8081 | Reverse proxy `/api/` to `app:3000`, **strips the `/api` prefix** |
| `app` | 3000 (internal) | Node.js Express / PHP backend application logic |
| `db` | 127.0.0.1:5432 / 3306 | Relational database (PostgreSQL / MariaDB) |

Express routes have no `/api` prefix (`/auth/sign-in`), while the browser calls `http://localhost:8081/api/auth/sign-in`. CORS is handled **only in the application layer** (never duplicate CORS headers in nginx).

## Repository layout

```
docker/                 compose file, .env (gitignored), .env.example, nginx/, initdb/
docs/                   specifications, diagrams, openapi.yaml
  lessons/              step-by-step course (lesson-1-requirements .. lesson-5-backend)
src/be/src/             Node.js Express REST API backend (app.js, server.js, db.js, routes/, services/, test/)
src/fe/src/             mirrored frontend source tree for container mount
css/                    design system: tokens.css -> base.css -> utilities.css -> components.css -> pages.css (entry: design-system.css)
js/                     main.js, api.js, config.js, mock-api.js, i18n.js (+ i18n/en.js, cs.js), icons.js, utils.js
js/components/          Web Components: app-header, app-footer, app-modal
js/pages/               logic of each page (home.js, sign_in.js, sign_up.js, account.js, dashboard.js, virtual-lab.js)
src/fe/src/             mirrored frontend source tree for container mount
```

## Running and testing

Windows + PowerShell 5 (no `&&`, `||`; chain with `;`). Run from the repository root.

```powershell
# Start via static server or Docker Compose
python -m http.server 8080                                     # or open home.html directly
docker compose -f docker\docker-compose.yaml up --build -d     # full containerized stack
docker compose -f docker\docker-compose.yaml down -v           # stop and wipe DB
```

- Frontend runs standalone without a backend by setting `USE_MOCK = true` in `js/config.js` (`localStorage` mock). Set to `false` when connecting to the real API.
- Demo accounts (`SEED_DEMO_DATA=true`):
  - Student: `student@tutor.local` / `student123`
  - Teacher: `teacher@tutor.local` / `teacher123`
  - Administrator: `admin@tutor.local` / `admin123`
- Password reset sends no external e-mail in development mode; the recovery token/link is logged to the console.

## Backend rules

- Error responses always return JSON `{ "code": "...", "message": "..." }`; the frontend maps `code` to localized error messages in `js/i18n/*.js`.
- Validate all user input (username, email, formulas, passwords). Numeric answers are normalized (spaces trimmed, comma converted to decimal dot, tolerance of ±0.05).
- Use parameterized SQL queries only. Passwords are securely hashed.
- Security: rate limit on `/auth`, HTTP-only session cookies / signed JWTs, role-based protection for instructor endpoints (`/topics`, `/exercises`, `/admin/*`).

## Frontend rules

- No framework, no bundler, no node_modules required in the browser. Use standard ES modules, semantic HTML, and Web Components for shared UI elements (`<app-header>`, `<app-footer>`, `<app-modal>`).
- All JavaScript lives in `js/` (never inline in HTML). One file per page in `js/pages/`.
- Styling only through the design system: use design tokens (`css/tokens.css`) and existing components (`.btn`, `.card`, `.input`, `.alert`, `.badge`, `.table`). Do not hardcode raw hex colors or pixels; preserve light and dark mode support.
- Icons are inline SVG stroke icons from `js/icons.js` (`<span data-icon="name"></span>`).
- Every user-visible text goes into **both** `js/i18n/en.js` and `js/i18n/cs.js` (`data-i18n` attributes or `t('key')`).
- Always escape dynamic text inserted via `innerHTML` with `esc()` from `js/utils.js`.
- Instructor-only pages call `requireUser(['teacher', 'admin'])`.

## Conventions

- Files are **UTF-8 without BOM** (Czech diacritics).
- Documentation (README, OpenAPI, PlantUML diagrams) is kept strictly in sync with the codebase.
- Review and verify changes across all pages: `home.html`, `sign_in.html`, `sign_up.html`, `account.html`, `dashboard.html`, and `virtual_lab.html`.
