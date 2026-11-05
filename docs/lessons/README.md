# Building Math-Physics Tutor Step by Step

This course walks through the engineering and pedagogical development of **Math-Physics Tutor**, an intelligent educational platform for STEM learning, organized into 5 structured lessons. Each lesson concludes with a verifiable milestone you can commit.

| Lesson | Topic | Result | Reference Artifacts |
|--------|-------|--------|---------------------|
| [1](lesson-1-requirements.md) | Requirements and Use Cases | Software requirements specification, PlantUML use cases, user scenarios | `docs/software_requirement_design_document.md`, `docs/Usecase diagram.puml` |
| [2](lesson-2-architecture.md) | Architecture Decisions | Deployment diagram, component breakdown, architectural rationale | `docs/Deployment diagram.puml` |
| [3](lesson-3-docker.md) | Docker & Local Environment | Multi-container setup: frontend nginx, backend reverse proxy, application server, relational DB | `docker/docker-compose.yaml`, `docker/nginx/*`, `.env.example` |
| [4](lesson-4-frontend.md) | Data Model, Design System & Frontend | Relational ERD, `docs/ui.md`, CSS design tokens, Web Components, and mock API | `docs/data_model.md`, `docs/ERD diagram.puml`, `css/*`, `js/*` |
| [5](lesson-5-backend.md) | API Contract, Database, Backend, Tests & Simulation | OpenAPI contract, SQL schema, REST API endpoints, integration tests, and Virtual Physics Lab | `docs/openapi.yaml`, `virtual_lab.html`, `js/pages/virtual-lab.js` |

## The Method

1. **Specify first, code later.** Requirements, architectural decisions, data model, and API contract are documented in `docs/` before implementation.
2. **Small, verifiable steps.** After each step, the system must start and be testable (a UI page, an interactive exercise, a mock API request, or an automated test).
3. **Layered progression.** System specifications → Containerized environment → Modular frontend with browser mock → API contract → Database schema → Application backend → Virtual simulation lab.
4. **Synchronized documentation.** Every functional update reflects simultaneously in `docs/openapi.yaml`, `docs/ui.md`, `README.md`, `AGENTS.md`, and translation dictionaries.
5. **AI as an interactive pair programmer.** Use `AGENTS.md` as context for AI assistants to collaborate on clean, consistent code.

## Tools & Prerequisites

- Modern Web Browser (Chrome, Edge, Firefox, Safari)
- Optional: Docker Desktop / Docker Compose
- Code editor (VS Code, Cursor, PhpStorm)
- PlantUML support (extension or <https://www.plantuml.com>)

## Final Result

A complete, responsive educational platform featuring interactive guided exercises, step-by-step mathematical reasoning, adaptive AI recommendations, instructor management console, and a real-time **Virtual Physics & Motion Lab**.

