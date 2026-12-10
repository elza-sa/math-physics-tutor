# AGENTS.md

Instructions for AI coding agents working on **Math-Physics Tutor**, a web platform for interactive learning, guided problem-solving and tutoring in mathematics and physics.

## Project overview

- **Frontend:** static HTML, CSS and JavaScript (ES modules, Web Components), served by Nginx on port 8080.
- **Backend:** Node.js + Express REST API, behind an Nginx reverse proxy on port 8081 (the app listens on `app:3000` inside Docker).
- **Database:** PostgreSQL, schema in `docker/postgres/initdb/initdb.sql`.
- **Runtime:** Docker Compose (`docker/docker-compose.yaml`).
- **Languages in the UI:** English (`en`), Czech (`cs`), Latvian (`lv`).
- **Roles:** Student, Teacher, Admin.

## Repository layout

| Path | Purpose |
|---|---|
| `src/fe/src/` | Frontend source (HTML, `css/`, `js/`, assets) |
| `src/be/src/` | Backend: `app.js`, `server.js`, `routes/`, `services/`, `test/` |
| `docker/` | Compose file, Nginx configs, PostgreSQL init schema, `.env.example` |
| `docs/` | Specification, OpenAPI contract, `diagrams/` (PlantUML), `lessons/` |
| `css/` | Design system: `tokens.css`, `base.css`, `components.css`, `utilities.css`, `pages.css` |
| `js/` | `main.js`, `api.js`, `config.js`, `mock-api.js`, `i18n.js`, `icons.js`, `utils.js` |
| `js/components/` | Web Components: `<app-header>`, `<app-footer>`, `<app-modal>` |
| `js/pages/` | One controller per page (`home.js`, `sign_in.js`, `account.js`, `dashboard.js`, `virtual-lab.js`) |
| `js/i18n/` | Translation dictionaries (`en.js`, `cs.js`, `lv.js`) |

> Keep a single source of truth for the frontend. Do not create or edit duplicate copies of `css/`, `js/` or HTML files in other folders. Before editing, check which copy Docker and Nginx actually serve.

## Setup and run

Run all commands from the repository root (PowerShell on Windows).

```powershell
Copy-Item docker\.env.example docker\.env
docker compose -f docker\docker-compose.yaml up --build -d
curl.exe http://localhost:8081/api/health        # expect {"status":"ok"}
```

- App: http://localhost:8080
- API: http://localhost:8081/api/
- Stop: `docker compose -f docker\docker-compose.yaml down` (add `-v` to wipe the database and re-seed demo data).
- Logs: `docker compose -f docker\docker-compose.yaml logs -f app`
- Standalone (no Docker): `python -m http.server 8080` in the frontend folder, with `USE_MOCK = true`.

Demo accounts:

| Email | Password | Role |
|---|---|---|
| `student@tutor.local` | `student123` | Student |
| `teacher@tutor.local` | `teacher123` | Teacher |
| `admin@tutor.local` | `admin123` | Admin |

## API mode

`js/config.js` controls how the frontend talks to the backend:

- `USE_MOCK = false`: real requests to `API_BASE` (`http://localhost:8081/api`).
- `USE_MOCK = true`: the whole API is simulated in the browser (`localStorage`, key `tutor_mock_db`).

When you add or change an API call, update **both** the real backend and `js/mock-api.js` so the two modes behave the same.

## Testing

- Backend tests live in `src/be/src/test/`. Run them with the stack running: `cd src/be/src; npm install; npm test`.
- Lint the API contract: `npx --yes @redocly/cli@latest lint docs/openapi.yaml`.
- After any change, verify manually: sign in as each role, open every page, check the browser console for errors, and run the virtual lab once.

## Code conventions

- Use plain JavaScript ES modules. Do not add a frontend framework or a build step without being asked.
- Use the CSS tokens from `css/tokens.css` instead of hard-coded colors, spacing or fonts.
- All user-visible text must come from `js/i18n/` and be added to **all three** languages (`en`, `cs`, `lv`).
- One controller per page in `js/pages/`. Shared UI goes into `js/components/`.
- Backend: routes in `routes/`, business logic in `services/`, no logic in `app.js` beyond wiring.
- Keep the API consistent with `docs/openapi.yaml`. Update the contract when endpoints change.
- Database changes: edit `docker/postgres/initdb/initdb.sql` and `docs/diagrams` (ERD) together. The init script only runs on an empty database, so re-create it with `down -v`.

## Security rules

- Never commit `docker/.env`, secrets or real credentials. Only `docker/.env.example` belongs in git.
- Never log passwords, tokens or session secrets.
- Validate all input on the backend, even if the frontend also validates it.
- Check roles on the backend. Hiding a button in the frontend is not access control.

## Simulated features

These parts are demo or simulated. Do not present them as real in code comments or documentation, and keep them labeled as such:

- Pro subscription and payment (`formulas.html`, `account.html`)
- AI recommendations and AI tutor assistant (verify what is real versus mock before describing them)
- Mock API mode (`USE_MOCK = true`)

## Documentation

- Keep `README.md` in sync with the real project structure, commands and ports.
- Diagrams are PlantUML files in `docs/diagrams/`. Keep only diagrams that add information (use case, ERD, deployment, one sequence diagram).
- Lessons in `docs/lessons/` explain the design decisions. Update them if you change architecture.

## Agent working rules

1. Make small, focused changes and explain what you changed and why.
2. Do not delete or move files unless asked. Report duplicates or unused files first.
3. Do not break either run mode (Docker and standalone mock).
4. Do not add dependencies without asking.
5. After changes, run the health check and the tests, and report the results.
6. When unsure, ask instead of guessing.