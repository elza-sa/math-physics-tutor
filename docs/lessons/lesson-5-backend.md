# Lesson 5 – API Contract, Backend, Tests & Virtual Simulation Lab

**Goal:** Establish the formal OpenAPI 3.0 contract, deploy the application backend and database schema, verify with automated tests, and build the **Virtual Physics & Motion Lab** simulation page.
**Result:** `docs/openapi.yaml`, database initialization DDL, backend routes and services, test suite, and `virtual_lab.html`.

## 1. Formal OpenAPI Contract (`docs/openapi.yaml`)

Formulate the definitive API interface:
- Standardized request/response JSON schemas.
- Consistent error envelope `{ "code": "...", "message": "..." }` mapped to localized messages in `js/i18n/*.js`.
- Security schemes (`cookieAuth`) protecting authenticated endpoints and role guards for instructor actions.
- Lint contract with Redocly CLI:
  ```powershell
  npx --yes @redocly/cli@latest lint docs\openapi.yaml
  ```

## 2. Relational Database Schema (`initdb.sql`)

Implement the SQL tables derived from `docs/ERD diagram.puml`:
- Tables: `users`, `subjects`, `topics`, `lessons`, `exercises`, `progress`, `recommendations`, `logs`.
- Referential foreign keys with `ON DELETE CASCADE` where appropriate.
- Seed initial curricula and demo accounts:
  - Student: `student@tutor.local` (password: `student123`)
  - Teacher: `teacher@tutor.local` (password: `teacher123`)
  - Admin: `admin@tutor.local` (password: `admin123`)

## 3. Backend Implementation

- **Layered Structure:**
  - `routes/`: HTTP controllers for authentication, topics, exercises, progress, recommendations, and simulation.
  - `services/`: Pedagogical verification engine, numerical tolerance matching, recommendation algorithm, and password hashing.
  - `middleware/`: Authentication token/cookie verification and role access guards.
- **Answer Verification:**
  - Handles numeric values within tolerance ($\pm 0.05$).
  - Handles symbolic equation answers with case/whitespace normalization.
  - Returns structured feedback with hints and step-by-step solution derivations.

## 4. Virtual Physics & Motion Lab (`virtual_lab.html`)

An interactive STEM laboratory page demonstrating real-time physical simulation without requiring specialized desktop software:
- **Interactive Controls:** Launch velocity ($v_0$), projection angle ($\theta$), and gravitational acceleration ($g$).
- **Live SVG Kinematic Canvas:** Animated projectile trajectory with dynamic velocity vector arrows ($\vec{v}_x, \vec{v}_y$), apex height marker, and ground impact.
- **Real-Time Physics Readout:** Maximum altitude ($h_{\max} = \frac{v_0^2 \sin^2\theta}{2g}$), range ($R = \frac{v_0^2 \sin 2\theta}{g}$), and total flight duration ($t = \frac{2v_0 \sin\theta}{g}$).
- **Experiment Trial Log:** History of simulated runs allowing students to compare trajectories and investigate gravitational phenomena.

## 5. Automated Testing

Run integration tests against the live API stack or mock endpoints:
- User registration, sign-in, and role validation.
- Problem solving: verify correct answer scores points and incorrect attempts return pedagogical hints.
- Curriculum CRUD: ensure non-instructors receive 403 Forbidden on management endpoints.
- Kinematics calculation: verify physics formulas against expected analytical results.

## Commit

```powershell
git add .
git commit -m "lesson 5: openapi contract, backend, tests and virtual simulation lab"
```

