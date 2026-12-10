# Math-Physics Tutor

**Math-Physics Tutor** is a full-stack educational web platform for mathematics and physics (aligned with the Skola 2030 curriculum) built with HTML/CSS/ES Modules, Node.js + Express, PostgreSQL, and Nginx in Docker. Documentation and diagrams are in [`docs/`](docs/README.md).

## Quick start

1. Clone the repository and enter the project directory.
2. Create `docker/.env` from the template:
   ```powershell
   Copy-Item docker\.env.example docker\.env
   ```
3. Start the containerized stack:
   ```powershell
   docker compose -f docker\docker-compose.yaml up --build -d
   ```
4. Verify backend health:
   ```powershell
   curl.exe http://localhost:8081/api/health
   # {"status":"ok"}
   ```
5. Open <http://localhost:8080> and sign in with one of the seeded demo accounts (`SEED_DEMO_DATA=true`):

   | Email | Password | Role | Access |
   |-------|----------|------|--------|
   | `student@tutor.local` | `student123` | `student` | Practice exercises, AI Tutor (15 free questions), Formula Reference, VPD exams, Virtual Lab, personal progress & assignments |
   | `teacher@tutor.local` | `teacher123` | `teacher` | All student features + Teacher Dashboard (topics, exercises, assignments, student accuracy analytics) |
   | `admin@tutor.local` | `admin123` | `admin` | Full access + user role/plan management, AI recommendation recalibration, and VPD exam publishing |

6. Standalone browser mode (no backend required): set `USE_MOCK = true` in `src/fe/src/js/config.js` and serve `src/fe/src` with `python -m http.server 8080`.

## Project layout

```text
.
├── src/
│   ├── fe/src/                  # Frontend (HTML, CSS design system, ES modules, Web Components, assets)
│   │   ├── *.html               # home, formulas, exams, exam-task, virtual_lab, account, dashboard, auth pages
│   │   ├── assets/img/          # SVG brand assets
│   │   ├── css/                 # tokens.css -> base.css -> utilities.css -> components.css -> pages.css
│   │   └── js/                  # api.js, config.js, mock-api.js, i18n/, components/, pages/
│   └── be/src/                  # Node.js + Express REST API backend
│       ├── app.js, server.js    # Express app setup and HTTP server entrypoint
│       ├── db.js, seed.js       # PostgreSQL connection pool and demo data seeder
│       ├── routes/              # auth, curriculum, exercises, progress, simulation, billing, assignments, admin
│       ├── exam-tasks/          # VPD exam tasks module (routes, controller, service, repository, schema)
│       ├── middleware/          # JWT cookie session loader and role guards
│       ├── services/            # password hashing, JWT tokens, mailer stub, kinematics simulation
│       └── test/                # Automated unit and API integration tests
├── docker/
│   ├── docker-compose.yaml      # Multi-container stack (frontend-server, backend-server, app, db)
│   ├── .env.example             # Environment variable template
│   ├── nginx/                   # frontend.conf (port 8080) and backend.conf (port 8081 /api proxy)
│   └── postgres/initdb/         # initdb.sql relational schema
├── docs/                        # openapi.yaml, UML/ERD diagrams, lessons/, project documentation
├── README.md
├── LICENSE
└── .gitignore
```

## Configuration

Copy `docker/.env.example` to `docker/.env` (gitignored):

```env
POSTGRES_DB=math_physics_tutor
POSTGRES_USER=tutor_user
POSTGRES_PASSWORD=change_me_to_secure_password
APP_DB_USER=tutor_user_app
APP_DB_PASSWORD=tutor_user_pwd

DB_PUBLISHED_PORT=5432
SESSION_SECRET=change_me_to_a_long_random_string
CORS_ORIGIN=http://localhost:8080
FRONTEND_URL=http://localhost:8080
SEED_DEMO_DATA=true
```

Frontend API configuration lives in `src/fe/src/js/config.js`:
- `API_BASE = 'http://localhost:8081/api'`
- `USE_MOCK = false` (default: uses the Express + PostgreSQL backend; set to `true` to use `mock-api.js` with `localStorage`).

## Start the system

```powershell
docker compose -f docker\docker-compose.yaml up --build -d
```

| Service | Container | URL / Port | Role |
|---------|-----------|------------|------|
| `frontend-server` | `tutor-frontend-server` | <http://localhost:8080> | Nginx serving static files from `src/fe/src` |
| `backend-server` | `tutor-backend-server` | <http://localhost:8081/api/> | Nginx reverse proxy stripping `/api` and forwarding to `app:3000` |
| `app` | `tutor-app` | internal `:3000` | Node.js + Express REST API |
| `db` | `tutor-db` | `127.0.0.1:5432` | PostgreSQL 16 database with persistent `pgdata` volume |

## Frontend pages

All pages live in `src/fe/src/` and share `<app-header>`, `<app-footer>`, `<app-modal>`, `<payment-modal>`, and `i18n` (`lv`, `en`, `cs`):

- `home.html` — Landing studio, interactive problem solver, AI Tutor assistant, Skola 2030 curriculum table, and FAQ.
- `formulas.html` — Interactive Formula Reference with click-to-explain tiles, variable breakdowns, VIAA PDF links, and Pro/Plus unlock view.
- `exams.html` — VPD national exam task catalog with subject, grade, year, level, topic, difficulty, status filters, and mode selector.
- `exam-task.html` — VPD task detail view supporting Learning, Exam (timed), and Review modes, 3-level progressive hints, KaTeX rendering, and official criteria.
- `virtual_lab.html` — Virtual Physics & Motion Lab for projectile kinematics simulation.
- `account.html` — Student profile, mastery statistics, practice history, AI recommendations, assigned tasks, and subscription/payment history.
- `dashboard.html` — Role-separated console for Teachers (topics, exercises, assignments, student analytics) and Admins (AI recalibration, user roles/plans, VPD exam publishing).
- `sign_in.html`, `sign_up.html`, `forgot_password.html`, `reset_password.html` — Authentication and password recovery flows.

## Backend

### Structure
- `src/be/src/app.js` configures `helmet`, `cors`, `express.json`, `cookie-parser`, rate limiting on `/auth`, `loadUser`, and mounts routes without the `/api` prefix (Nginx strips `/api`).
- Routes: `auth.js`, `curriculum.js`, `exercises.js`, `progress.js`, `simulation.js`, `billing.js`, `assignments.js`, `admin.js`, and `exam-tasks/examTasksRoutes.js`.

### Auth & Security
- Passwords hashed with Node `crypto.scrypt` + per-user salt (`services/password.js`).
- Sessions stored in signed JWTs inside HTTP-only cookies (`sid`, `services/tokens.js`).
- Parameterized SQL queries via `pg` (`db.js`) and Zod input validation (`validation.js`).
- Role-based guards (`requireAuth`, `requireInstructor`, `requireAdmin` in `middleware/auth.js`) and `/auth` rate limiting (`express-rate-limit`).

### Stubs and Simulated Features
The following features are **intentionally simulated / stubbed** for local development:
- **AI Tutor Q&A (`POST /api/ai/ask` in `routes/billing.js`):** Uses deterministic keyword/rule-based responses (`generateAiReply`) instead of calling an external LLM API; enforces the 15-question Free quota in PostgreSQL.
- **AI Recommendation Recalibration (`POST /api/admin/ai/recalibrate` in `routes/admin.js`):** Stub endpoint returning `{ ok: true, message: ... }` without running an ML training job; student recommendations (`GET /api/me/recommendations`) are computed dynamically from topic accuracy (`< 75%`).
- **Subscription Checkout (`POST /api/billing/checkout` in `routes/billing.js`):** Simulated payment gateway validating card format and writing payment/plan records to `payments` and `users` without charging a real card.
- **Password Reset Email (`services/mailer.js`):** Development stub that logs recovery links/tokens to the server console instead of sending real SMTP email.
- **Optional Browser Mock (`src/fe/src/js/mock-api.js`):** When `USE_MOCK = true`, simulates the entire REST API in `localStorage`.

## Virtual lab

`virtual_lab.html` (`src/fe/src/js/pages/virtual-lab.js`) connects to `POST /api/simulation/simulate` (`services/simulation.js`):
1. Configure initial velocity ($v_0$), launch angle ($\theta$), gravity ($g$ presets for Earth, Moon, Mars, Jupiter), and optional target distance.
2. Launch the projectile to animate the trajectory and velocity vectors on an SVG canvas.
3. Inspect calculated flight time ($t$), range ($R$), max height ($h_{\max}$), and trial history.

## Testing

### Automated tests
Run inside `src/be/src/` (or inside the running `tutor-app` container):
```powershell
docker exec tutor-app npm test
```
Or locally with Node.js (requires PostgreSQL running or unit tests only):
```powershell
cd src\be\src
npm test
```

### Manual verification flow
1. Open <http://localhost:8080> -> verify `home.html` loads, solve an exercise, and switch language (`lv`/`en`/`cs`).
2. Open `sign_in.html` -> sign in as **Demo Student** (`student@tutor.local` / `student123`) -> verify `account.html` displays stats, recommendations, and assignments.
3. Open `formulas.html` and `exams.html` -> open a VPD task (`exam-task.html`), test hints, and submit an answer.
4. Open `virtual_lab.html` -> launch a projectile simulation.
5. Sign in as **Demo Teacher** (`teacher@tutor.local` / `teacher123`) -> verify `dashboard.html` manages topics, exercises, and assignments.
6. Sign in as **Demo Admin** (`admin@tutor.local` / `admin123`) -> verify `dashboard.html` shows AI recalibration, user management, and VPD exam task management.

## Source code outside the container

Both frontend and backend directories are bind-mounted in `docker/docker-compose.yaml`:
- `../src/fe/src` -> `/usr/share/nginx/html:ro` (refresh browser to see changes).
- `../src/be/src` -> `/usr/src/app` (reloaded automatically by `nodemon -L`).

## Database

- **Schema:** Defined in `docker/postgres/initdb/initdb.sql` (15 tables: `users`, `subjects`, `topics`, `lessons`, `exercises`, `progress`, `recommendations`, `payments`, `assignments`, `exam_tasks`, `exam_task_criteria`, `exam_task_steps`, `exam_task_hints`, `exam_task_attempts`, `exam_documents`) and documented in `docs/ERD diagram.puml`.
- **Re-initialize database (wipe & re-seed):**
  ```powershell
  docker compose -f docker\docker-compose.yaml down -v
  docker compose -f docker\docker-compose.yaml up --build -d
  ```
- **Migrations:** Schema updates are applied to `docker/postgres/initdb/initdb.sql` and re-seeded via `src/be/src/seed.js` on startup when `SEED_DEMO_DATA=true`.
- **DB client:**
  ```powershell
  docker exec -it tutor-db psql -U tutor_user -d math_physics_tutor
  ```

## Useful commands

```powershell
docker compose -f docker\docker-compose.yaml up --build -d   # build and start stack
docker compose -f docker\docker-compose.yaml ps              # check container status
docker compose -f docker\docker-compose.yaml logs -f app     # stream backend logs
docker compose -f docker\docker-compose.yaml down            # stop containers
docker compose -f docker\docker-compose.yaml down -v         # stop and wipe database volume
```
