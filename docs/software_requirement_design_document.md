# 1. Software requirement specification

## A. Goals

**Math-Physics Tutor** is an intelligent educational web platform designed to support students in upper-secondary and introductory university levels in mastering mathematics and physics. The platform bridges the gap between theoretical knowledge and practical problem-solving through interactive lessons, guided step-by-step problem solving, contextual hints, and adaptive AI-driven learning recommendations.

**Main goals**

- **Interactive and structured learning.** Provide organized curricula in mathematics (algebra, analytic geometry, calculus, statistics, vectors) and physics (mechanics, kinematics, oscillations, heat, atomic structure) adhering to contemporary educational frameworks (such as Skola 2030 and STEM standards).
- **Guided problem solving & instant feedback.** Enable learners to practice problems with instantaneous answer evaluation, gradual hint revelation, and worked symbolic step-by-step solutions following the pedagogical principle: *hint → plan → symbolic steps → check*.
- **Adaptive AI recommendations.** Automatically diagnose student performance and error patterns to identify conceptual weak spots and recommend tailored practice exercises and review lessons.
- **Role-based collaboration.** Provide specialized interfaces for **Students** (practice, study, progress tracking), **Teachers** (content authoring, curriculum management, exercise creation, class analytics), and **Administrators** (user management, system configuration, AI engine supervision).
- **Multilingual & accessible design.** Deliver full multilingual support (Latvian, English, and Czech) with a responsive, modern design system complying with accessibility standards (WCAG 2.1 AA).

**Benefits**

For students, Math-Physics Tutor reduces learning anxiety, provides 24/7 on-demand guidance without giving away direct answers immediately, and builds deep problem-solving intuition. For teachers, the system automates diagnostic assessment, tracks student progress transparently, and reduces administrative grading workload while offering flexible curriculum management.

**Scope and expectations**

The platform encompasses the full learning lifecycle: registration and authentication, subject and topic navigation, interactive lesson viewing, exercise submission with instant evaluation, personalized learning recommendations, and analytical oversight for instructors. Personal user data and learning records are managed securely with strict role-based access control.

---

## B. Functional and Non-functional requirements

### Functional requirements

**Authentication & User Management**
- **FR-1:** The system shall allow users to register an account with username, email, password, and assigned role (Student or Teacher).
- **FR-2:** The system shall allow registered users to log in securely using email and password, and maintain session state.
- **FR-3:** The system shall support password reset functionality via email verification token.
- **FR-4:** The system shall provide distinct role-based access for Students, Teachers, and Administrators.

**Subject & Curriculum Navigation**
- **FR-5:** The system shall present available subjects (Mathematics, Physics) and structured topic modules.
- **FR-6:** The system shall display lesson reading materials, theoretical explanations, formula sheets, and worked demonstrations.

**Exercise Engine & Step-by-Step Guidance**
- **FR-7:** The system shall present practice exercises with varying difficulty levels (Beginner, Intermediate, Advanced).
- **FR-8:** The system shall evaluate submitted numeric and symbolic answers immediately and provide success or error status.
- **FR-9:** The system shall provide contextual hints on demand without revealing the full solution immediately.
- **FR-10:** The system shall display comprehensive step-by-step worked explanations upon request or after problem completion.

**Progress Tracking & Adaptive AI Recommendations**
- **FR-11:** The system shall record and display student practice history, completion rates, point totals, and accuracy statistics.
- **FR-12:** The system shall analyze recent student performance to identify weak topics and generate personalized practice recommendations.

**Content & System Administration**
- **FR-13:** Teachers and Administrators shall be able to create, view, update, and delete topics and lesson materials.
- **FR-14:** Teachers and Administrators shall be able to create, view, update, and delete exercise questions, hints, and correct answers.
- **FR-15:** Teachers and Administrators shall be able to monitor student activity, average test scores, and exercise attempts.
- **FR-16:** Administrators shall be able to trigger AI recommendation recalibrations and manage system caches.

**Localization & Subscription**
- **FR-17:** The application shall support Latvian, English, and Czech (`lv`, `en`, `cs`), allowing seamless on-the-fly language switching across all pages and dialogs.
- **FR-18:** The platform shall provide a Formula Reference page (`formulas.html`) aligned with VIAA Skola 2030 sheets, and simulate a Pro Monthly Plan (€5.00/month) unlocking full formula explanations and unlimited AI Tutor questions beyond the 15-question free tier.

### Non-functional requirements

- **NFR-1 Usability:** The user interface shall be clear, modern, intuitive, and responsive across desktop, tablet, and mobile devices.
- **NFR-2 Performance:** Page loads and exercise validations shall execute within 200 ms under standard network conditions.
- **NFR-3 Reliability & Availability:** The platform shall support offline-first mock operation for local evaluation and maintain 99.9% availability in production containerized deployment.
- **NFR-4 Security:** Passwords must be hashed; API endpoints must enforce authentication and role authorization checks.
- **NFR-5 Data Integrity:** Exercise submission scores, timestamps, and user progress records must be transactional and tamper-proof.
- **NFR-6 Extensibility:** The architecture shall support adding new subjects, curriculum frameworks, and external AI LLM endpoints without refactoring core logic.
- **NFR-7 Accessibility:** All UI controls must follow semantic HTML, provide accessible ARIA attributes, support keyboard navigation, and adhere to WCAG color contrast standards.
- **NFR-8 Maintainability:** Codebase must follow modular separation between UI Web Components, design system tokens, business service layer, and data persistence.

---

## C. Use cases

### Actors

- **Student:** A learner who explores lessons, solves practice problems, requests hints, views step-by-step solutions, and monitors personal progress.
- **Teacher:** An educator who creates and manages curriculum content, adds exercises, and reviews student performance metrics.
- **Administrator:** System administrator who manages users, platform configurations, and AI engine parameters (inherits Teacher capabilities).
- **AI Recommendation Engine:** System service that computes student topic mastery and suggests adaptive review paths.

### Use case diagram (UML, PlantUML)

```plantuml
@startuml
left to right direction
skinparam packageStyle rectangle

actor Student
actor Teacher
actor Administrator as Admin
actor "AI Recommendation Engine" as AIEngine

Admin --|> Teacher

rectangle "Math-Physics Tutor" {
  usecase "UC1 Register Account" as UC1
  usecase "UC2 Sign In / Sign Out" as UC2
  usecase "UC3 Select Subject & Topic" as UC3
  usecase "UC4 View Lesson Material" as UC4
  usecase "UC5 Solve Exercise" as UC5
  usecase "UC6 Request Hint" as UC6
  usecase "UC7 View Step-by-Step Solution" as UC7
  usecase "UC8 View Personal Progress & Stats" as UC8
  usecase "UC9 Receive AI Recommendations" as UC9
  usecase "UC10 Manage Topics & Lessons" as UC10
  usecase "UC11 Manage Exercises & Questions" as UC11
  usecase "UC12 Monitor Student Analytics" as UC12
  usecase "UC13 Recalibrate AI Engine" as UC13
  usecase "UC14 Change Language (EN / CS)" as UC14
}

Student --> UC1
Student --> UC2
Student --> UC3
Student --> UC4
Student --> UC5
Student --> UC8
Student --> UC14

Teacher --> UC10
Teacher --> UC11
Teacher --> UC12

Admin --> UC13

UC5 ..> UC6 : <<extend>>
UC5 ..> UC7 : <<include>>
UC9 ..> UC5 : <<extend>>
UC9 -- AIEngine
@enduml
```

### Use case scenarios

#### UC1 Register Account
- **Primary Actor:** Unregistered User (Student or Teacher)
- **Preconditions:** User has opened the registration page.
- **Main Flow:**
  1. User navigates to `sign_up.html`.
  2. User enters username, email, password, and selects role (`student` or `teacher`).
  3. User submits the form.
  4. System validates that the email is unique and password meets complexity criteria.
  5. System creates the user record and automatically establishes an active authenticated session.
  6. System redirects user to `home.html` with authenticated navigation state.
- **Alternate Flow (4a):** Email is already registered. System displays an error message and highlights the email input field.

#### UC2 Sign In / Sign Out
- **Primary Actor:** Registered User
- **Preconditions:** Account exists.
- **Main Flow (Sign In):**
  1. User navigates to `sign_in.html`.
  2. User inputs registered email and password (or selects a quick demo account).
  3. System validates credentials, establishes user session, and redirects to `home.html` (or `dashboard.html` for operators/teachers).
- **Main Flow (Sign Out):**
  1. Authenticated user clicks "Sign Out" in header navigation.
  2. System terminates session and redirects to `home.html`.

#### UC3 Select Subject & Topic
- **Primary Actor:** Student
- **Preconditions:** User is on the home page or subject catalog.
- **Main Flow:**
  1. User views list of available subjects (Mathematics, Physics).
  2. User selects a subject to see associated modules (e.g., Linear Equations, Vectors, Mechanics, Thermodynamics).
  3. System loads topic details, lesson count, and difficulty rating.

#### UC4 View Lesson Material
- **Primary Actor:** Student
- **Preconditions:** Subject and topic selected.
- **Main Flow:**
  1. Student selects a lesson within a topic module.
  2. System renders structured educational text, key formulas, diagrams, and illustrative examples.
  3. System records that the student has opened and studied the lesson.

#### UC5 Solve Exercise
- **Primary Actor:** Student
- **Preconditions:** Topic or practice exercise loaded.
- **Main Flow:**
  1. System displays problem statement (e.g., "$2x + 5 = 15$ - Solve for $x$") and input field.
  2. Student enters numeric/symbolic answer and clicks "Submit Answer".
  3. System compares submitted value against expected answer key.
  4. If correct, system awards score points, displays green success badge, and logs practice entry.
  5. System enables option to inspect step-by-step mathematical reasoning.
- **Alternate Flow (4a):** Answer is incorrect. System displays feedback alert, logs the attempt, and suggests requesting a hint.

#### UC6 Request Hint
- **Primary Actor:** Student
- **Preconditions:** Exercise is active on screen.
- **Main Flow:**
  1. Student clicks "Get Hint".
  2. System reveals pedagogical clue (e.g., "Subtract 5 from both sides before dividing by 2").
  3. Student updates answer and re-submits.

#### UC7 View Step-by-Step Solution
- **Primary Actor:** Student
- **Preconditions:** Exercise has been attempted or solved.
- **Main Flow:**
  1. Student clicks "View Explanation".
  2. System unrolls full symbolic derivation: mathematical principle, intermediate algebraic operations, and final verification.

#### UC8 View Personal Progress & Stats
- **Primary Actor:** Student
- **Preconditions:** Student is logged in.
- **Main Flow:**
  1. Student navigates to `account.html`.
  2. System loads student profile, total problems solved, accuracy percentage, and accumulated score.
  3. System renders historical practice log table (Topic, Answer, Result, Timestamp).
  4. System displays recommended focus areas.

#### UC9 Receive AI Recommendations
- **Primary Actor:** Student / AI Recommendation Engine
- **Preconditions:** Student has solved at least one exercise.
- **Main Flow:**
  1. AI Engine evaluates student's error rate per topic module.
  2. Engine flags topics with accuracy below 75% as "Needs Review".
  3. System generates personalized exercise recommendations and presents them on the student dashboard.

#### UC10 Manage Topics & Lessons
- **Primary Actor:** Teacher / Administrator
- **Preconditions:** User is authenticated with `teacher` or `admin` role.
- **Main Flow:**
  1. Teacher navigates to `dashboard.html`.
  2. System displays curriculum table with existing topics.
  3. Teacher clicks "Add Topic" or "Edit Topic" to open modal form.
  4. Teacher submits topic title, subject, difficulty, and description.
  5. System validates and updates database, immediately reflecting updates in student views.

#### UC11 Manage Exercises & Questions
- **Primary Actor:** Teacher / Administrator
- **Preconditions:** User has teacher/admin privileges.
- **Main Flow:**
  1. Teacher navigates to Exercise Management in `dashboard.html`.
  2. Teacher clicks "Add Exercise", filling question prompt, difficulty, correct answer, and hint.
  3. System validates input, stores exercise, and adds it to the active practice pool.

#### UC12 Monitor Student Analytics
- **Primary Actor:** Teacher / Administrator
- **Preconditions:** Logged in as teacher or admin.
- **Main Flow:**
  1. Teacher accesses Student Analytics section in `dashboard.html`.
  2. System renders aggregated class metrics: total registered students, completion rate, average score, and recent activity log.

#### UC13 Recalibrate AI Engine
- **Primary Actor:** Administrator
- **Preconditions:** Logged in as administrator.
- **Main Flow:**
  1. Administrator clicks "Recalculate Recommendations" on dashboard.
  2. System triggers analytical batch processing, recalculates student mastery metrics, and refreshes recommendation caches.

#### UC14 Change Language (EN / CS)
- **Primary Actor:** Any User
- **Preconditions:** Any page open.
- **Main Flow:**
  1. User clicks the Language Switcher icon in the header.
  2. Modal opens displaying available languages (English, Česky).
  3. User selects preferred language.
  4. System updates language dictionary, persists preference in localStorage, and dynamically re-translates all visible UI text.

---

### Business process (UML activity diagram)

```plantuml
@startuml
start
:User visits Math-Physics Tutor;
if (User authenticated?) then (yes)
  :Display personalized dashboard / recommendations;
else (no)
  :Display public studio with guest practice & course overview;
endif

:Select Subject (Math or Physics);
:Select Topic Module;
:Open Lesson or Practice Problem;

repeat
  :Read problem statement;
  if (Need guidance?) then (yes)
    :Request hint;
    :Review contextual hint;
  endif
  :Enter answer and submit;
  if (Answer correct?) then (yes)
    :Record successful attempt;
    :Award points and update accuracy;
    :Display step-by-step solution;
    break
  else (no)
    :Record incorrect attempt;
    :Display guidance and allow retry;
  endif
repeat while (Student chooses to retry?) is (yes)
->no;

:AI Engine analyzes attempt performance;
:Update topic mastery score;
if (Accuracy < 75%?) then (yes)
  :Generate targeted review recommendation;
else (no)
  :Recommend next level difficulty topic;
endif

stop
@enduml
```

---

# 2. Architecture & Design

## A. Architecture

The application adopts a decoupled, multi-tier containerized client-server architecture designed for reliability, responsiveness, and clean separation of concerns.

### Deployment diagram (UML, PlantUML)

```plantuml
@startuml
skinparam componentStyle uml2
skinparam nodeBackgroundColor #F8FAFC
skinparam nodeBorderColor #64748B

node "Client Device" as Client <<device>> {
  node "Web Browser" as Browser <<execution environment>> {
    artifact "Web Components\n(HTML5, CSS3, JavaScript ES Modules)" as WC
    artifact "Design System & Tokens\n(design-system.css)" as CSS
    artifact "Bilingual Dictionary Engine\n(i18n.js / en.js / cs.js)" as I18N
    artifact "Client Storage / Mock Engine\n(localStorage API)" as ClientDB
  }
}

node "Docker Host / Server Environment" <<device>> {
  node "Docker Engine" <<execution environment>> {

    node "frontend-server" <<Docker container>> {
      node "Nginx Web Server" as FrontSrv <<web server>> {
        artifact "home.html, index.html" as HTML
        artifact "Static Assets (JS, CSS, SVG)" as Assets
      }
    }

    node "backend-server" <<Docker container>> {
      node "API Gateway / Nginx Proxy" as BackSrv <<web server>>
    }

    node "app-service" <<Docker container>> {
      node "Application Runtime (Node.js / PHP)" <<execution environment>> {
        artifact "REST API Controller" as API
        artifact "Pedagogical Logic & Validator" as Logic
        artifact "AI Recommendation Service" as AIService
      }
    }

    node "db-service" <<Docker container>> {
      node "Database Server (MariaDB / PostgreSQL)" as DBServer <<database server>> {
        database "math_physics_tutor" as DB
      }
    }

    database "tutor_data_vol" as Vol <<Docker volume>>
  }
}

node "External AI Provider (Optional)" <<device>> {
  node "Live LLM API" as LLM <<cloud service>>
}

Browser --> FrontSrv : HTTP(S) :8080\nFetch static assets & pages
Browser --> BackSrv : HTTP(S) :8081/api\nREST API calls
BackSrv --> API : Proxy pass
API --> Logic : Execute operations
Logic --> DBServer : SQL queries :3306/:5432
DBServer ..> Vol : Persistent database storage
Logic --> AIService : Performance vector analysis
AIService --> LLM : Optional chat completions (OpenAI/Anthropic)
@enduml
```

**Nodes and responsibilities**

| Node | Technology | Responsibility |
|------|------------|----------------|
| **Web Browser** | HTML5, CSS3 Tokens, Vanilla JS ES Modules, Web Components | Renders accessible UI, manages client state, executes interactive exercises, handles local storage mock mode. |
| **frontend-server** | Nginx in Docker | Serves static HTML pages, modular JavaScript, CSS design system, and vector icons. |
| **backend-server** | Nginx in Docker | Reverse proxy routing `/api/*` traffic to the backend runtime container. |
| **app-service** | Node.js (Express) / PHP 8.x in Docker | Implements REST API, user authentication, score calculation, exercise verification, and adaptive recommendation algorithms. |
| **db-service** | MariaDB 10.11+ / PostgreSQL in Docker | Persistent relational storage for user profiles, topics, lessons, exercises, quiz submissions, and audit logs. |
| **AI Cloud Service** | External HTTPS REST | Optional external generative model providing deep contextual tutoring responses when an API key is configured. |

---

## B. UI & UX

The user experience is designed according to a clean design system based on design tokens (primitives and semantic tokens) supporting responsive layouts, high accessibility, and instant multilingual switching.

### Pages Overview

1. **`home.html` (Landing & Interactive Studio)**:
   - **Header (`<app-header>`)**: Brand logo, title, navigation drawer trigger, and bilingual language selector.
   - **Hero Section**: Value proposition headline, subtitle, and primary call-to-actions.
   - **Feature Highlights (3-column grid)**: Interactive visual learning, step-by-step problem solver, and AI adaptive feedback.
   - **Interactive Problem Solver Widget (Core Interactive Feature)**: Instant topic selection, problem statement rendering, interactive input, instant score validation, on-demand hint reveal, and step-by-step derivation accordion.
   - **About Section**: Pedagogical methodology (Skola 2030 / STEM alignment).
   - **Subject & Topic Catalog Table**: Comprehensive overview of topics, difficulty, lesson count, and practice buttons.
   - **FAQ Accordion**: Common questions with `<details><summary>` expandable answers.
   - **Contact & Academic Attribution**: Institutional contact, department info, and links.
   - **Footer (`<app-footer>`)**: Copyright, terms, navigation links.

2. **`sign_in.html` (Authentication)**:
   - Centered card layout (`.auth`).
   - Email and password inputs with real-time validation.
   - One-click demo credentials loader (Student, Teacher, Admin) for immediate evaluation.
   - Links to registration and password reset.

3. **`sign_up.html` (Registration)**:
   - Registration form with username, email, password, and role selector (`student` or `teacher`).
   - Instant validation and redirection upon successful account creation.

4. **`forgot_password.html` & `reset_password.html` (Account Recovery)**:
   - Email submission to request reset token.
   - Secure password update form.

5. **`account.html` (Student Learning Profile)**:
   - User profile summary (Username, Email, Role, Joined date).
   - Summary statistics cards: Exercises solved, accuracy percentage, total points earned.
   - History table: Completed exercises, submitted answers, correct/incorrect status badges, and timestamps.
   - AI Recommendations: Personalized topic suggestions with quick-practice shortcuts.

6. **`dashboard.html` (Teacher & Admin Management Console)**:
   - **AI Engine Controls**: Recalibrate recommendations and clear caches.
   - **Topic & Lesson Management**: Table of topics with Add Topic modal (`<app-modal>`), edit, and delete actions.
   - **Exercise Management**: Question pool table with Add Exercise modal (`<app-modal>`), difficulty levels, correct answers, hints, and delete actions.
   - **Student Performance Monitor**: Table of enrolled learners, completed tasks, and average accuracy.

---

## C. Data layer

The persistent data model is relational, ensuring referential integrity across users, roles, subjects, topics, lessons, exercises, student progress, and recommendations.

### Entities and Relationships

- **users**: Stores registered accounts (`user_id`, `username`, `email`, `password_hash`, `role`, `created_at`, `updated_at`).
- **subjects**: Academic domains (`subject_id`, `name`, `slug`, `description`).
- **topics**: Modular study units (`topic_id`, `subject_id` FK, `title`, `difficulty`, `summary`).
- **lessons**: Instructional content (`lesson_id`, `topic_id` FK, `title`, `content_markdown`, `order_index`).
- **exercises**: Practice problems (`exercise_id`, `topic_id` FK, `question_prompt`, `difficulty`, `correct_answer`, `hint_text`, `explanation_text`).
- **progress**: Student activity records (`progress_id`, `user_id` FK, `topic_id` FK, `exercise_id` FK, `submitted_answer`, `is_correct`, `score_awarded`, `created_at`).
- **recommendations**: Adaptive AI suggestions (`recommendation_id`, `user_id` FK, `topic_id` FK, `reason`, `created_at`).

---

## D. API

The platform exposes a standard RESTful JSON API. When running in local evaluation mode without live server containers, requests are intercepted transparently by `mock-api.js` backed by browser `localStorage`.

### Endpoints Table

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/api/auth/sign-up` | Public | Register new account (`username`, `email`, `password`, `role`). |
| `POST` | `/api/auth/sign-in` | Public | Authenticate user credentials and establish session. |
| `POST` | `/api/auth/sign-out` | Authenticated | Invalidate user session. |
| `GET` | `/api/auth/me` | Authenticated | Retrieve current session user profile. |
| `POST` | `/api/auth/forgot-password` | Public | Request password recovery email. |
| `POST` | `/api/auth/reset-password` | Public | Submit new password with reset token. |
| `GET` | `/api/subjects` | Public | List all active subjects (Math, Physics). |
| `GET` | `/api/topics` | Public | List all curriculum topic modules. |
| `POST` | `/api/topics` | Teacher / Admin | Create a new curriculum topic. |
| `PUT` | `/api/topics/:id` | Teacher / Admin | Update existing topic. |
| `DELETE` | `/api/topics/:id` | Teacher / Admin | Delete topic and associated lessons. |
| `GET` | `/api/exercises` | Public | List practice exercises (optionally filtered by topic). |
| `POST` | `/api/exercises` | Teacher / Admin | Create new exercise question with hints. |
| `DELETE` | `/api/exercises/:id` | Teacher / Admin | Remove exercise from question bank. |
| `POST` | `/api/exercises/solve` | Public / Student | Submit answer for verification; returns evaluation, hint, and solution steps. |
| `GET` | `/api/me/progress` | Student | Retrieve logged-in student's exercise history and statistics. |
| `GET` | `/api/me/recommendations` | Student | Retrieve AI-generated practice recommendations. |
| `GET` | `/api/admin/students` | Teacher / Admin | View overall student progress and metrics. |
| `POST` | `/api/admin/ai/recalibrate` | Admin | Trigger recommendation recalculation. |

---

## E. Application logic

### Business rules and validation

1. **Answer Evaluation**: Numeric answers are normalized (trimmed, whitespace removed, comma converted to decimal dot, tolerance of ±0.01 for floating-point calculations). Symbolic answers are case-normalized.
2. **Pedagogical Hint Sequencing**: Hints are revealed progressively. Requesting a hint does not disqualify the student from earning partial completion points.
3. **Adaptive Recommendation Algorithm**:
   - For any topic where student accuracy is below 70%, the AI engine flags the topic as high-priority review.
   - For topics with accuracy $\ge 90\%$, the engine recommends advanced modules or complementary topics (e.g., advancing from *Linear Equations* to *Rational Equations*, or from *Vectors* to *Kinematics*).
4. **Role Authorization**:
   - Students can access learning modules, practice exercises, and personal progress history.
   - Teachers and Administrators can create, modify, and delete curriculum content and exercises, and monitor student metrics.
5. **Session & Security Integrity**: Passwords must be at least 6 characters; user email must be uniquely registered; unauthorized access attempts to dashboard routes redirect to the sign-in page.

