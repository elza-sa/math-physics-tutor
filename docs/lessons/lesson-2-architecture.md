# Lesson 2 – Architecture Decisions

**Goal:** Formulate architectural choices, technology boundaries, and multi-tier deployment topology.
**Result:** Chapter "2.A Architecture" in `docs/software_requirement_design_document.md` and `docs/Deployment diagram.puml`.

## 1. Architectural Decisions

Document the fundamental architectural choices, their justification, and engineering consequences:

| Decision | Choice | Rationale |
|----------|--------|-----------|
| **Tier Separation** | Frontend decoupled from Backend via REST API | Independent evolution, clean interface boundaries, support for multiple client platforms. |
| **Frontend Stack** | Plain HTML5, CSS3 Tokens, Vanilla JavaScript ES Modules, Web Components | Web standards, zero bundler overhead, high performance, native browser custom elements. |
| **Backend Stack** | Node.js / PHP microservice runtime | Asynchronous I/O, rapid JSON processing, and straightforward container integration. |
| **Data Layer** | Relational Database (PostgreSQL / MariaDB) | ACID compliance, transactional score integrity, referential integrity across curriculum and user progress. |
| **Web Servers** | Dual Nginx architecture (`frontend-server` & `backend-server`) | Separation of static asset delivery from reverse proxying `/api/` calls to internal application services. |
| **Environment** | Docker & Docker Compose | Uniform runtime across development and production environments with single-command startup. |

## 2. Deployment Topology (`docs/Deployment diagram.puml`)

The deployment architecture defines:
- **Client Device / Web Browser:** Executes custom Web Components (`<app-header>`, `<app-footer>`, `<app-modal>`), processes client-side mock storage, and renders interactive SVG simulations.
- **frontend-server (Nginx :8080):** Serves static files, stylesheets, icons, and modular page scripts.
- **backend-server (Nginx :8081):** Acts as an API gateway reverse proxying `/api/*` to the application container while stripping the `/api` prefix.
- **app-service (:3000 internal):** Houses business logic, exercise verification engine, auth handlers, and adaptive recommendation scoring.
- **db-service (:5432 / :3306):** Relational persistence with named Docker volume `tutor_data_vol`.

## 3. Preparation for Subsequent Chapters

Reserve structured design chapters:
- *B. UI & UX*
- *C. Data Layer*
- *D. API*
- *E. Application Logic*

## Verification

- The deployment diagram aligns with container roles and network bridges.
- Reverse proxy rules and prefix-stripping behavior are explicitly documented.

## Commit

```powershell
git add docs
git commit -m "lesson 2: architecture decisions and deployment diagram"
```

