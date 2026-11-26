# Math-Physics Tutor

**Math-Physics Tutor** – intelligent educational web platform for interactive learning, guided problem-solving, and adaptive tutoring in mathematics and physics. Documentation is in `docs/`.

## Local development

### Requirements

- A modern web browser (Chrome, Edge, Firefox, Safari)
- Docker with Docker Compose (Docker Desktop on Windows/macOS) for full containerized deployment

### Quick start

1. Clone or open the repository in your editor.
2. Create `docker/.env` from the template: `Copy-Item docker\.env.example docker\.env` (see [Configuration](#configuration-dockerenv)). Without the file, built-in defaults are used.
3. Start the containerized stack from the repository root:

   ```powershell
   docker compose -f docker\docker-compose.yaml up --build -d
   ```

   The first start builds images, sets up the database schema, and seeds demo curriculum data.
4. Verify backend availability: `curl.exe http://localhost:8081/api/health` returns `{"status":"ok"}`.
5. Open http://localhost:8080 (or open `home.html` / `index.html` directly) and sign in with a demo account:

   | Account | Password | Role | Permissions |
   |---------|----------|------|-------------|
   | `student@tutor.local` | `student123` | Student | Solve exercises, request hints, view step-by-step solutions, personal progress stats, and AI recommendations |
   | `teacher@tutor.local` | `teacher123` | Teacher | Everything above plus management dashboard (author topics and exercises, monitor student analytics) |
   | `admin@tutor.local` | `admin123` | Admin | Full platform access, user management, and AI recommendation model recalibration |

6. Stop with `docker compose -f docker\docker-compose.yaml down` (add `-v` to also wipe the database volume and re-seed demo data on next start).

Alternatively, run in **standalone browser mode** without Docker by opening `home.html` in any browser or static server (`python -m http.server 8080`). The built-in mock engine (`USE_MOCK = true`) simulates the entire API in `localStorage`.

### Project layout

| Path | Description |
|------|-------------|
| `docs/` | System specification, data model, OpenAPI contract, and PlantUML diagrams |
| `docs/lessons/` | 5-step engineering course guide (`lesson-1-requirements.md` to `lesson-5-backend.md`) |
| `css/` | CSS token-driven design system (`tokens.css`, `base.css`, `components.css`, `utilities.css`, `pages.css`) |
| `js/` | Modular ES architecture (`main.js`, `api.js`, `config.js`, `mock-api.js`, `i18n.js`, `icons.js`, `utils.js`) |
| `js/components/` | Custom Web Components (`<app-header>`, `<app-footer>`, `<app-modal>`) |
| `js/pages/` | Page-specific controllers (`home.js`, `sign_in.js`, `account.js`, `dashboard.js`, `virtual-lab.js`) |
| `js/i18n/` | Multilingual translation dictionaries (`en.js`, `cs.js`, `lv.js`) |
| `docker/` | Docker Compose, Nginx configurations, and PostgreSQL initialization schema |
| `src/be/src/` | Node.js + Express REST API backend (`app.js`, `server.js`, `routes/`, `services/`, `test/`) |
| `src/fe/src/` | Mirrored frontend source tree mounted by containerized servers |

### Configuration (`docker/.env`)

Create `docker/.env` before starting the containers. It is **gitignored** for security. Template:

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

### Start the system

```powershell
docker compose -f docker\docker-compose.yaml up --build -d
```

| Service | URL / Port | Description |
|---------|------------|-------------|
| **frontend-server** | http://localhost:8080 | Frontend web server (Nginx serving `home.html` and static assets) |
| **backend-server** | http://localhost:8081/api/ | Reverse proxy forwarding API requests to the application layer |
| **app** | internal `app:3000` | Application backend runtime (Node.js / Express) |
| **db** | `127.0.0.1:5432` | PostgreSQL database with persistent volume |

### Frontend pages

Open http://localhost:8080 (redirects to `home.html`).

- `home.html` – Interactive studio, feature showcase, live problem solver card, AI Tutor assistant (15 free questions), Skola 2030 curriculum catalog, FAQ, and contact information.
- `formulas.html` – Mathematics & Physics Formula Reference with variable explanations, units, worked examples, official VIAA PDF links, and Pro (€5/month) unlock simulation.
- `sign_in.html` – Authentication with instant 1-click demo account buttons.
- `sign_up.html` – Registration with role selection (Student or Teacher).
- `forgot_password.html` & `reset_password.html` – Password recovery workflow.
- `account.html` – Student learning profile, mastery statistics cards, practice history, AI recommended focus topics, and Pro subscription/payment history.
- `dashboard.html` – Instructor & Admin management console for topics, exercises, student accuracy analytics, and AI model recalibration.
- `virtual_lab.html` – **Virtual Physics & Motion Lab** for real-time kinematic simulation, projectile trajectories, and vector analysis.

### API mode (`USE_MOCK`)

In `js/config.js`:
- `USE_MOCK = true` (default): Simulates the full backend in the browser (`localStorage`), enabling complete offline exploration and client evaluation. To reset mock data, call `localStorage.removeItem('tutor_mock_db')` in the developer console.
- `USE_MOCK = false`: Sends network requests to `API_BASE` (`http://localhost:8081/api`).

### Virtual Physics & Motion Lab (`virtual_lab.html`)

The virtual laboratory provides interactive STEM simulations:
1. Adjust launch velocity ($v_0$), projection angle ($\theta$), and gravitational acceleration ($g$ with presets for Earth, Moon, Mars, and Jupiter).
2. Set a target distance challenge (e.g. 60 meters).
3. Click **Launch Projectile** to view real-time SVG kinematic animation, dynamic tangent velocity vectors, and peak altitude apex indicator.
4. Review calculated parameters: Total Range ($R$), Peak Altitude ($h_{\max}$), and Flight Duration ($t$).
5. Inspect the trial run history log to compare gravitational effects across different celestial bodies.

### Source code outside the container

Sources are bind-mounted directly from the host filesystem:
- `src/fe/src` / root static assets reflect immediately upon browser refresh (Ctrl+F5 to bypass cached modules).
- Backend sources in `src/be/src` are reloaded automatically by `nodemon -L`.

### Database management

- DDL schema is defined in `docker/postgres/initdb/initdb.sql` following `docs/ERD diagram.puml`.
- To re-initialize an empty database:
  ```powershell
  docker compose -f docker\docker-compose.yaml down -v
  docker compose -f docker\docker-compose.yaml up -d db
  ```
- Open a SQL shell:
  ```powershell
  docker exec -it tutor-db psql -U tutor_user -d math_physics_tutor
  ```

### Step-by-step curriculum course

Follow the step-by-step engineering course in `docs/lessons/`:
- [`Lesson 1 – Requirements and Use Cases`](docs/lessons/lesson-1-requirements.md)
- [`Lesson 2 – Architecture Decisions`](docs/lessons/lesson-2-architecture.md)
- [`Lesson 3 – Docker & Local Environment`](docs/lessons/lesson-3-docker.md)
- [`Lesson 4 – Data Model, Design System & Frontend Implementation`](docs/lessons/lesson-4-frontend.md)
- [`Lesson 5 – API Contract, Backend, Tests & Virtual Simulation Lab`](docs/lessons/lesson-5-backend.md)

### Useful commands

```powershell
docker compose -f docker\docker-compose.yaml ps          # check service status
docker compose -f docker\docker-compose.yaml logs -f app # stream application logs
docker compose -f docker\docker-compose.yaml down        # stop containers
docker compose -f docker\docker-compose.yaml down -v     # stop containers and wipe database volume
```
