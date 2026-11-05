# Lesson 1 – Requirements and Use Cases

**Goal:** Formulate *what* the Math-Physics Tutor must accomplish before committing to *how* it will be built.
**Result:** Chapter "1. Software requirement specification" in `docs/software_requirement_design_document.md` and the diagram `docs/Usecase diagram.puml`.

## 1. Project Initialization

1. Establish the repository layout with `README.md`, `LICENSE`, and `docs/`.
2. Create `AGENTS.md` to define instructions, operational rules, and source-of-truth pointers for AI coding assistants.
3. Outline the main specification chapters in `docs/software_requirement_design_document.md`:
   - `# 1. Software requirement specification`
   - `# 2. Architecture & Design`

## 2. Define Goals & Pedagogical Scope (Chapter 1.A)

Articulate the foundational mission of the platform:
- Bridging conceptual STEM understanding through interactive lessons and guided problem solving.
- Implementing the pedagogical sequence: *hint → plan → symbolic steps → check*.
- Delivering personalized adaptive recommendations based on student performance vectors.
- Providing multi-role access for Students, Teachers, and Administrators.

## 3. Functional and Non-Functional Requirements (Chapter 1.B)

- **Functional Requirements (FR-1 to FR-17):**
  - Account authentication, profile access, and session management.
  - Subject and topic curriculum navigation (Mathematics and Physics).
  - Exercise presentation, input validation, and real-time numeric/symbolic verification.
  - Layered hint revelation and step-by-step formula derivation.
  - Progress metrics, points, and adaptive AI diagnostic recommendations.
  - Instructor authoring for topics, exercises, and student analytics.
  - Bilingual localization (English and Czech).
- **Non-Functional Requirements (NFR-1 to NFR-8):** Usability, responsiveness under 200 ms, privacy compliance, accessible semantic HTML (WCAG 2.1 AA), and zero-build client portability.

## 4. Actors & Use Cases (Chapter 1.C)

1. **Actors:**
   - **Student:** Studies topics, solves problems, uses hints, views solutions, monitors progress.
   - **Teacher:** Authors topics and exercises, reviews student performance analytics.
   - **Administrator:** Manages system users, configuration, and recalibrates the AI recommendation engine.
   - **AI Recommendation Engine:** System service analyzing error patterns and suggesting targeted review.
2. **PlantUML Use Case Diagram (`docs/Usecase diagram.puml`):**
   - Generalization: `Admin --|> Teacher`
   - Includes: `UC5 Solve Exercise ..> UC7 View Step-by-Step Solution : <<include>>`
   - Extends: `UC5 ..> UC6 Request Hint : <<extend>>`, `UC9 Receive Recommendations ..> UC5 : <<extend>>`
3. **Use Case Scenarios:** Detailed pre-conditions, main flow, and alternative flows for every use case.
4. **UML Activity Diagram:** Visual flow of the student learning and practice loop.

## 5. Verification

- All functional requirements map directly to use cases and testable user scenarios.
- The specification stays technology-agnostic (focusing on system capabilities rather than framework choices).
- PlantUML diagrams render cleanly without syntax errors.

## Commit

```powershell
git add docs
git commit -m "lesson 1: requirements and use cases"
```

