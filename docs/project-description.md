# Math-Physics Tutor

## 1. Description
The Math-Physics Tutor is an intelligent educational platform designed to help students improve their understanding of mathematics and physics through interactive lessons, guided problem solving, and AI-assisted learning support. The system provides personalized exercises, explanations, hints, and progress tracking to support learners at different academic levels.

The project aims to make learning more interactive, adaptive, and accessible by combining educational content with artificial intelligence. Students can study topics, solve problems, receive feedback, and monitor their improvement over time. Teachers or administrators can manage content and track learning outcomes.

## 2. Functional and Non-Functional Requirements 

### Functional Requirements
- The system shall allow users to register, log in, and log out securely.
- The system shall support three user roles: Student, Teacher, and Administrator.
- The system shall allow students to select either Mathematics or Physics.
- The system shall display topics, lessons, and practice problems according to the selected subject.
- The system shall allow users to solve exercises and submit answers for evaluation.
- The system shall provide step-by-step explanations for solved problems.
- The system shall generate hints and guidance when a student is stuck.
- The system shall use AI to recommend personalized exercises based on user performance and learning history.
- The system shall automatically detect weak areas and suggest additional practice in those topics.
- The system shall provide adaptive difficulty levels for questions based on the learner's progress.
- The system shall store and display user progress, including completed lessons, scores, and accuracy.
- The system shall support quiz generation for different difficulty levels.
- The system shall allow teachers to create, edit, and delete learning content.
- The system shall allow administrators to manage users, subjects, and system configuration.
- The system shall validate user input and provide meaningful error messages.
- The system shall notify users about the result of an exercise or quiz immediately after submission.

### Non-Functional Requirements
- The system shall be user-friendly and easy to use for students, teachers, and administrators.
- The system shall respond to user actions within a reasonable time, ideally under 2 seconds for normal operations.
- The system shall be reliable and available for daily educational use.
- The system shall ensure secure handling of personal and academic data.
- The system shall support access from desktop, tablet, and mobile devices.
- The system shall be scalable to support increasing numbers of students and learning materials.
- The system shall maintain data consistency and integrity across all features.
- The system shall provide accessibility support, including readable text, clear colors, and simple interfaces.
- The system shall be maintainable and easy to extend with additional subjects, features, or AI capabilities.
- The system shall comply with basic data protection and privacy standards.

## 3. Use Case Diagram (UML), Use Case Scenarios, and Activity Diagram

### 3.1 Use Case Diagram (UML)
```mermaid
@startuml
left to right direction
skinparam actorStyle awesome

actor Student
actor Teacher
actor Admin

rectangle "Math-Physics Tutor" {
  usecase "Register / Login" as UC1
  usecase "Select Subject" as UC2
  usecase "View Lessons" as UC3
  usecase "Solve Exercise" as UC4
  usecase "Receive Hint" as UC5
  usecase "View Explanation" as UC6
  usecase "Check Progress" as UC7
  usecase "Use AI Recommendation" as UC8
  usecase "Manage Course Content" as UC9
  usecase "Create Quiz" as UC10
  usecase "Monitor Student Performance" as UC11
  usecase "Manage Users" as UC12
}

Student --> UC1
Student --> UC2
Student --> UC3
Student --> UC4
Student --> UC5
Student --> UC6
Student --> UC7
Student --> UC8

Teacher --> UC1
Teacher --> UC9
Teacher --> UC10
Teacher --> UC11

Admin --> UC1
Admin --> UC12

UC4 ..> UC5 : includes
UC4 ..> UC6 : includes
UC8 ..> UC4 : extends
@enduml
```

### 3.2 Use Case Scenarios

#### Scenario 1: Student logs in and studies a topic
1. The student opens the application and logs in.
2. The student selects Mathematics or Physics.
3. The system displays available topics and lessons.
4. The student chooses a lesson and reads the explanation.
5. The system records the lesson as started.

#### Scenario 2: Student attempts an exercise
1. The student opens a practice exercise.
2. The system displays the problem and input field.
3. The student submits an answer.
4. The system checks the answer.
5. If correct, the system shows success feedback and updates progress.
6. If incorrect, the system shows guidance and allows retry or hint use.

#### Scenario 3: AI-based recommendation
1. The system analyzes the student's recent performance.
2. It identifies weak topics based on incorrect answers and low scores.
3. The system recommends a new practice set or review lesson.
4. The student can accept or skip the recommendation.

#### Scenario 4: Teacher adds content
1. The teacher logs in to the admin or teacher dashboard.
2. The teacher creates or updates a lesson or exercise.
3. The system validates and stores the new content.
4. Students can access the content immediately.

### 3.3 Activity Diagram (UML)
```mermaid
@startuml
start
:User logs in;
if (User role valid?) then (yes)
  :Select subject;
  :Open lesson or exercise;
  if (Exercise available?) then (yes)
    :Read problem;
    :Submit answer;
    if (Answer correct?) then (yes)
      :Update score and progress;
      :Show success feedback;
    else (no)
      :Provide hint;
      :Allow retry;
    endif
  else (no)
    :Display no content message;
  endif
else (no)
  :Show login error;
endif
stop
@enduml
```

## 4. Architecture of Application
The application architecture follows a modular client-server design. The frontend handles user interaction, the backend manages business logic and API communication, and the database stores persistent application data. An AI module is integrated to provide personalized recommendations and adaptive learning support.

### 4.1 Main Components
- Frontend Layer: User interface for students, teachers, and admins
- Backend Layer: Authentication, lesson logic, scoring, and content management
- AI Layer: Recommendation engine, performance analysis, and adaptive learning
- Database Layer: Storage for users, lessons, questions, progress, and content
- API Layer: Communication between frontend and backend

### 4.2 Application Architecture Diagram
```mermaid
flowchart LR
A[Frontend UI] --> B[REST API]
B --> C[Backend Services]
C --> D[Business Logic]
D --> E[Database]
D --> F[AI Recommendation Engine]
F --> D
C --> G[Authentication Service]
```

The proposed architecture ensures separation of concerns, easier maintenance, and future scalability.

## 5. Frontend - UI/UX - Wireframes (Pencil)
The frontend should be simple, modern, and responsive. It must support students and teachers with minimal complexity and clear navigation.

### 5.1 Main UI Features
- Home page with subject selection
- Student dashboard with progress and recommended topics
- Lesson page with reading material and examples
- Exercise page with problem statement and answer input
- Progress dashboard with charts and completion rate
- Teacher dashboard for creating and editing content

### 5.2 Simple Pencil Wireframe Sketch
```text
+------------------------------------------------------+
| Math-Physics Tutor                                   |
| [Home] [Subjects] [Progress] [Profile]               |
+------------------------------------------------------+
|                                                    |
|  Welcome, Student                                   |
|  Choose a subject:                                  |
|  [ Mathematics ]   [ Physics ]                     |
|                                                    |
|  Recommended Topics:                                |
|  - Algebra      - Mechanics                         |
|  - Calculus     - Optics                            |
|                                                    |
|  Continue Learning                                  |
+------------------------------------------------------+
```

```text
+------------------------------------------------------+
| Back | Topic: Algebra                                |
+------------------------------------------------------+
| Lesson 1: Linear Equations                           |
| Explanation text ...                                  |
| Example problem ...                                   |
| [Next Lesson]                                         |
+------------------------------------------------------+
```

```text
+------------------------------------------------------+
| Problem: Solve 2x + 5 = 15                          |
| Input: [________]                                   |
| [Submit Answer] [Hint]                              |
|                                                    |
| Correct answer: 5                                    |
| Step-by-step explanation: ...                        |
+------------------------------------------------------+
```

## 6. API
The system will expose a RESTful API for frontend-backend communication. The API provides endpoints for authentication, learning content, exercises, progress, and AI recommendations.

### 6.1 API Endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET /api/subjects
- GET /api/subjects/{id}/topics
- GET /api/topics/{id}/lessons
- GET /api/lessons/{id}
- GET /api/exercises/{id}
- POST /api/exercises/submit
- GET /api/progress/{userId}
- GET /api/recommendations/{userId}
- POST /api/admin/lessons
- PUT /api/admin/lessons/{id}
- DELETE /api/admin/lessons/{id}
- POST /api/admin/questions
- PUT /api/admin/questions/{id}

### 6.2 API Design Principles
- Use JSON request and response formats.
- Use meaningful HTTP status codes.
- Validate all requests on the backend.
- Protect endpoints with authentication and authorization.
- Use consistent error handling and response messages.
- Keep endpoints modular and versioned when needed.

## 7. Backend - Application Logic
The backend contains the core business logic that drives the whole educational platform. It processes registration, authentication, subject access, score calculation, and AI recommendation requests.

### 7.1 Backend Modules
- Authentication Module: register, login, permissions
- Subject Management Module: list and filter subjects/topics
- Lesson Module: read content, show explanations, manage learning resources
- Exercise Engine: validate answers, calculate scores, provide hints
- Progress Module: update progress metrics and history
- AI Recommendation Module: analyze performance and suggest next lessons
- Admin Module: content management and user oversight

### 7.2 Business Rules
- Only registered users can access learning materials.
- Students can only view exercises for allowed subjects.
- Correct answers increase score and academic progress.
- Incorrect answers may trigger hint generation or retry logic.
- Teachers and admins can manage educational content.
- AI recommendations should be based on recent learner performance and mastery level.
- System logs should be created for critical updates such as content changes or user activity.

## 8. Database Layer - ERD Diagram
The database should be relational to support structured academic records, user roles, content management, and learner progress tracking.

### 8.1 Main Entities
- User
- Role
- Subject
- Topic
- Lesson
- Exercise
- Option
- Hint
- Quiz
- Progress
- Recommendation
- Log

### 8.2 ERD Diagram
```mermaid
erDiagram
USER ||--o{ PROGRESS : has
USER }o--|| ROLE : has
ROLE ||--o{ USER : includes
SUBJECT ||--o{ TOPIC : contains
TOPIC ||--o{ LESSON : includes
TOPIC ||--o{ EXERCISE : contains
EXERCISE ||--o{ OPTION : has
EXERCISE ||--o{ HINT : has
USER ||--o{ QUIZ_RESULT : attempts
QUIZ ||--o{ QUIZ_RESULT : includes
TOPIC ||--o{ RECOMMENDATION : generates
USER ||--o{ LOG : creates

USER {
  int user_id PK
  string full_name
  string email
  string password
  int role_id FK
}

ROLE {
  int role_id PK
  string role_name
}

SUBJECT {
  int subject_id PK
  string subject_name
}

TOPIC {
  int topic_id PK
  int subject_id FK
  string topic_name
}

LESSON {
  int lesson_id PK
  int topic_id FK
  string lesson_title
  text content
}

EXERCISE {
  int exercise_id PK
  int topic_id FK
  string question_text
  string difficulty
  string correct_answer
}

OPTION {
  int option_id PK
  int exercise_id FK
  string option_text
  boolean is_correct
}

HINT {
  int hint_id PK
  int exercise_id FK
  string hint_text
}

PROGRESS {
  int progress_id PK
  int user_id FK
  int topic_id FK
  int completed_lessons
  float score
  datetime last_activity
}

QUIZ {
  int quiz_id PK
  int topic_id FK
  string title
}

QUIZ_RESULT {
  int quiz_result_id PK
  int user_id FK
  int quiz_id FK
  int score
  datetime submitted_at
}

RECOMMENDATION {
  int recommendation_id PK
  int user_id FK
  int topic_id FK
  string recommendation_text
}

LOG {
  int log_id PK
  int user_id FK
  string action
  datetime timestamp
}
```

This database structure supports content organization, user progress tracking, quiz management, and AI-based recommendations.
