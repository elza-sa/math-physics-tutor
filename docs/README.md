# Math-Physics Tutor — Architecture & UML Documentation

This directory contains the software engineering specification, API contract, data model, and core PlantUML diagrams for **Math-Physics Tutor**.

## Diagrams Overview

| # | Diagram | Category | Source (`.puml`) | PNG Export | SVG Export | Purpose |
|---|---------|----------|------------------|------------|------------|---------|
| 1 | Use Case Diagram | UML Use Case | [Usecase diagram.puml](Usecase%20diagram.puml) | [usecase-diagram.png](diagrams/usecase-diagram.png) | [usecase-diagram.svg](diagrams/usecase-diagram.svg) | Interactions between Guest, Student, Teacher, Administrator, and the AI Tutor Engine. |
| 2 | Entity Relationship Diagram | Database ERD | [ERD diagram.puml](ERD%20diagram.puml) | [erd-diagram.png](diagrams/erd-diagram.png) | [erd-diagram.svg](diagrams/erd-diagram.svg) | PostgreSQL schema (`docker/postgres/initdb/initdb.sql`) with all tables, keys, enums, and cardinalities. |
| 3 | Deployment Diagram | UML Deployment | [Deployment diagram.puml](Deployment%20diagram.puml) | [deployment-diagram.png](diagrams/deployment-diagram.png) | [deployment-diagram.svg](diagrams/deployment-diagram.svg) | Browser client, Docker Compose containers (`tutor-frontend-server`, `tutor-backend-server`, `tutor-app`, `tutor-db`), and `USE_MOCK` fallback. |
| 4 | Exercise Solving Sequence | UML Sequence | [sequence-exercise-solving.puml](diagrams/sequence-exercise-solving.puml) | [sequence-exercise-solving.png](diagrams/sequence-exercise-solving.png) | [sequence-exercise-solving.svg](diagrams/sequence-exercise-solving.svg) | End-to-end flow for `POST /exercises/solve`, numeric normalization, progress saving, and assignment completion. |

## Other Documentation Files

- [software_requirement_design_document.md](software_requirement_design_document.md) — Requirements and architecture specification
- [data_model.md](data_model.md) — Relational schema notes
- [openapi.yaml](openapi.yaml) — OpenAPI 3.0 REST API contract
- [ui.md](ui.md) — UI structure and page breakdown
- [project-description.md](project-description.md) — Project overview
- [lessons/README.md](lessons/README.md) — Step-by-step implementation guide
