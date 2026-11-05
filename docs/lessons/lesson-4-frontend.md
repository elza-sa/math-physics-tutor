# Lesson 4 – Data Model, Design System & Frontend Implementation

**Goal:** Design the data schema, develop the CSS design system, and implement all frontend views against a client-side **mock API** so the application is fully interactive before backend deployment.
**Result:** `docs/data_model.md`, `docs/ERD diagram.puml`, `docs/ui.md`, `css/*`, `js/*`, and all HTML pages.

## 1. Relational Data Model & ERD

1. Specify entity schemas in `docs/data_model.md`: `users`, `subjects`, `topics`, `lessons`, `exercises`, `progress`, `recommendations`, `logs`.
2. Generate the PlantUML ERD in `docs/ERD diagram.puml` specifying primary keys, foreign keys, and enumerated types (`difficulty_level`, `user_role`).

## 2. UI Tree Specification (`docs/ui.md`)

Document the global layout (`<app-header>`, `<main>`, `<app-footer>`) and page component trees:
- `home.html`: Hero banner, feature highlights, interactive problem solver card, curriculum catalog table, FAQ accordion, contact card.
- `sign_in.html`: Sign-in form with 1-click demo accounts.
- `sign_up.html`: Registration with role selector (Student / Teacher).
- `forgot_password.html` & `reset_password.html`: Password recovery flow.
- `account.html`: Student profile, mastery stats cards, practice history table, and AI recommended focus topics.
- `dashboard.html`: Instructor management console for topics, exercises, student accuracy metrics, and AI model recalibration.
- `virtual_lab.html`: Virtual Physics & Motion Lab with real-time SVG kinematic simulation and trajectory calculations.

## 3. Design System Architecture (`css/`)

Build a token-driven stylesheet system imported via `css/design-system.css`:
- `tokens.css`: Primitives (colors, fonts, spacing 4px base scale, elevations, radius) and semantic tokens with automatic dark mode support (`@media (prefers-color-scheme: dark)` and `[data-theme="dark"]`).
- `base.css`: CSS reset, font scaling, focus rings, accessibility resets.
- `utilities.css`: Layout primitives (`.stack`, `.cluster`, `.container`, `.elevation-*`).
- `components.css`: Button variations (`.btn`, `.btn--secondary`, `.btn--ghost`, `.btn--danger`), form fields (`.field`, `.input`, `.select`), cards, alerts, badges, tables, and modal dialogs.
- `pages.css`: Specialized styles for hero, drawer navigation, problem solver box, stat cards, and SVG simulation canvas.

## 4. Frontend Architecture (`js/`)

- Modular ES standard JavaScript: zero build tools, no webpack/vite or npm dependencies in the browser.
- Custom Web Components:
  - `<app-header>`: Brand logo, sliding drawer navigation, and bilingual modal trigger.
  - `<app-footer>`: Educational attribution and documentation links.
  - `<app-modal>`: Accessible dialog with focus trap and escape handling.
- Localization (`js/i18n.js`): On-the-fly bilingual dictionary switching (English in `en.js` and Czech in `cs.js`).
- Mock API Engine (`js/mock-api.js`): Intercepts API calls when `USE_MOCK = true`, storing active state in `localStorage` with pre-seeded demo accounts and curriculum questions.

## 5. Verification

- All pages load and function seamlessly using the client mock API.
- Instant language switching updates all text elements dynamically.
- Form inputs validate properly with accessible ARIA notifications.

## Commit

```powershell
git add .
git commit -m "lesson 4: data model, design system, frontend and mock API"
```

