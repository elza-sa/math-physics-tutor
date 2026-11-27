# Math-Physics Tutor — Architecture & UML Documentation

This directory contains the software engineering specification, API contract, data model, and UML/architecture diagrams for **Math-Physics Tutor**.

## Diagrams Overview

| # | Diagram | Category | Source (`.puml`) | PNG Export | SVG Export | Purpose |
|---|---------|----------|------------------|------------|------------|---------|
| 1 | Use Case Diagram | UML Use Case | [Usecase diagram.puml](Usecase%20diagram.puml) | [usecase-diagram.png](diagrams/usecase-diagram.png) | [usecase-diagram.svg](diagrams/usecase-diagram.svg) | Shows interactions between Guest, Student, Teacher, Administrator, and the AI Tutor Engine across learning, VPD exams, Virtual Lab, billing, and administration. |
| 2 | Entity Relationship Diagram | Database ERD | [ERD diagram.puml](ERD%20diagram.puml) | [erd-diagram.png](diagrams/erd-diagram.png) | [erd-diagram.svg](diagrams/erd-diagram.svg) | Documents the PostgreSQL schema (`docker/postgres/initdb/initdb.sql`) with all 15 tables, primary/foreign keys, enums, and cardinalities. |
| 3 | Deployment Diagram | UML Deployment | [Deployment diagram.puml](Deployment%20diagram.puml) | [deployment-diagram.png](diagrams/deployment-diagram.png) | [deployment-diagram.svg](diagrams/deployment-diagram.svg) | Maps browser clients, `USE_MOCK = true` (`localStorage`), Docker Compose containers (`tutor-frontend-server`, `tutor-backend-server`, `tutor-app`, `tutor-db`), and networks. |
| 4 | Student Learning Workflows | UML Activity | [activity-student-learning.puml](diagrams/activity-student-learning.puml) | [activity-student-learning.png](diagrams/activity-student-learning.png) | [activity-student-learning.svg](diagrams/activity-student-learning.svg) | Models student registration/sign-in, solving practice exercises, requesting AI Tutor hints (15-question Free quota), and viewing step-by-step solutions. |
| 5 | VPD Exam & Teacher Workflows | UML Activity | [activity-vpd-and-teacher.puml](diagrams/activity-vpd-and-teacher.puml) | [activity-vpd-and-teacher.png](diagrams/activity-vpd-and-teacher.png) | [activity-vpd-and-teacher.svg](diagrams/activity-vpd-and-teacher.svg) | Models completing a VPD exam task (Learning, Exam, and Review modes) and teacher exercise creation/assignment in `dashboard.html`. |
| 6 | Authentication Sequence | UML Sequence | [sequence-auth.puml](diagrams/sequence-auth.puml) | [sequence-auth.png](diagrams/sequence-auth.png) | [sequence-auth.svg](diagrams/sequence-auth.svg) | Details sign-in/sign-up communication across UI, `api.js`, `mock-api.js` (`localStorage`), Nginx proxy, Express `/auth/*`, and PostgreSQL `users`. |
| 7 | Exercise Solving Sequence | UML Sequence | [sequence-exercise-solving.puml](diagrams/sequence-exercise-solving.puml) | [sequence-exercise-solving.png](diagrams/sequence-exercise-solving.png) | [sequence-exercise-solving.svg](diagrams/sequence-exercise-solving.svg) | Details `POST /exercises/solve`, numeric tolerance normalization (`±0.05`), progress persistence, and automatic assignment completion. |
| 8 | AI Tutor Hint Sequence | UML Sequence | [sequence-ai-hint.puml](diagrams/sequence-ai-hint.puml) | [sequence-ai-hint.png](diagrams/sequence-ai-hint.png) | [sequence-ai-hint.svg](diagrams/sequence-ai-hint.svg) | Details `POST /ai/ask`, Free 15-question quota enforcement (`402 quota_exceeded`), Pro/Plus plan checks, and localized guidance generation. |
| 9 | Student Progress Sequence | UML Sequence | [sequence-student-progress.puml](diagrams/sequence-student-progress.puml) | [sequence-student-progress.png](diagrams/sequence-student-progress.png) | [sequence-student-progress.svg](diagrams/sequence-student-progress.svg) | Details loading `account.html`: progress history, accuracy-based recommendations, assigned tasks, and subscription status. |
| 10 | VPD Exam Task Sequence | UML Sequence | [sequence-exam-task.puml](diagrams/sequence-exam-task.puml) | [sequence-exam-task.png](diagrams/sequence-exam-task.png) | [sequence-exam-task.svg](diagrams/sequence-exam-task.svg) | Details VPD catalog filtering, task retrieval, 3-level hints, step-by-step solutions/criteria, and attempt submission. |
| 11 | Domain Class Diagram | UML Class | [class-diagram.puml](diagrams/class-diagram.puml) | [class-diagram.png](diagrams/class-diagram.png) | [class-diagram.svg](diagrams/class-diagram.svg) | Shows core domain entities (`User`, `Subject`, `Topic`, `Lesson`, `Exercise`, `Formula`, `Assignment`, `Progress`, `Recommendation`, `Payment`, `ExamTask*`) and relationships. |
| 12 | System Component Diagram | UML Component | [component-diagram.puml](diagrams/component-diagram.puml) | [component-diagram.png](diagrams/component-diagram.png) | [component-diagram.svg](diagrams/component-diagram.svg) | Maps frontend pages, Web Components, ES modules, `api.js`/`mock-api.js`, Express routes/middleware, services, and PostgreSQL. |
| 13 | Lifecycle State Diagrams | UML State | [state-diagram.puml](diagrams/state-diagram.puml) | [state-diagram.png](diagrams/state-diagram.png) | [state-diagram.svg](diagrams/state-diagram.svg) | Captures state transitions for user auth/plans, VPD solve status, VPD admin publication workflow (`draft` -> `published`), and assignments. |

## Other Documentation Files

- [software_requirement_design_document.md](software_requirement_design_document.md) — Requirements and architecture specification
- [data_model.md](data_model.md) — Relational schema notes
- [openapi.yaml](openapi.yaml) — OpenAPI 3.0 REST API contract
- [ui.md](ui.md) — UI structure and page breakdown
- [lessons/README.md](lessons/README.md) — Step-by-step implementation guide

## Regenerating Diagrams from PlantUML

### Option 1: Local PlantUML CLI (Java + Graphviz)
```powershell
plantuml -tpng -o diagrams "docs/*.puml" "docs/diagrams/*.puml"
plantuml -tsvg -o diagrams "docs/*.puml" "docs/diagrams/*.puml"
```

### Option 2: Kroki HTTP API (no local Java/Graphviz required)
```powershell
curl.exe -s -o docs/diagrams/class-diagram.svg -X POST -H "Content-Type: text/plain; charset=utf-8" --data-binary "@docs/diagrams/class-diagram.puml" https://kroki.io/plantuml/svg
curl.exe -s -o docs/diagrams/class-diagram.png -X POST -H "Content-Type: text/plain; charset=utf-8" --data-binary "@docs/diagrams/class-diagram.puml" https://kroki.io/plantuml/png
```
