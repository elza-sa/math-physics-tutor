\set ON_ERROR_STOP on

-- Executed once on an empty data volume, connected to ${POSTGRES_DB} as ${POSTGRES_USER}.
-- Schema follows docs/ERD diagram.puml and docs/data_model.md

-- Enumerations
CREATE TYPE user_role AS ENUM ('student', 'teacher', 'admin');
CREATE TYPE difficulty_level AS ENUM ('beginner', 'intermediate', 'advanced');

-- Users table
CREATE TABLE users
(
    user_id                 SERIAL PRIMARY KEY,
    username                VARCHAR(255) NOT NULL UNIQUE,
    email                   VARCHAR(255) NOT NULL UNIQUE,
    password                VARCHAR(255) NOT NULL,
    role                    user_role    NOT NULL DEFAULT 'student',
    plan                    VARCHAR(50)  NOT NULL DEFAULT 'free',
    ai_questions_used       INTEGER      NOT NULL DEFAULT 0,
    subscription_expires_at TIMESTAMPTZ,
    created_at              TIMESTAMPTZ  NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at              TIMESTAMPTZ  NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Subjects table
CREATE TABLE subjects
(
    subject_id  SERIAL PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    slug        VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
);

-- Topics table
CREATE TABLE topics
(
    topic_id      VARCHAR(100) PRIMARY KEY,
    subject_id    INTEGER NOT NULL REFERENCES subjects (subject_id) ON DELETE CASCADE,
    grade_level   VARCHAR(150) NOT NULL DEFAULT 'Skola 2030',
    title         VARCHAR(255) NOT NULL,
    difficulty    difficulty_level NOT NULL DEFAULT 'intermediate',
    lessons_count INTEGER NOT NULL DEFAULT 4,
    summary       TEXT
);

-- Lessons table
CREATE TABLE lessons
(
    lesson_id   SERIAL PRIMARY KEY,
    topic_id    VARCHAR(100) NOT NULL REFERENCES topics (topic_id) ON DELETE CASCADE,
    title       VARCHAR(255) NOT NULL,
    content     TEXT NOT NULL,
    order_index INTEGER NOT NULL DEFAULT 1
);

-- Exercises table
CREATE TABLE exercises
(
    exercise_id      SERIAL PRIMARY KEY,
    topic_id         VARCHAR(100) NOT NULL REFERENCES topics (topic_id) ON DELETE CASCADE,
    question_prompt  TEXT NOT NULL,
    difficulty       difficulty_level NOT NULL DEFAULT 'intermediate',
    correct_answer   VARCHAR(255) NOT NULL,
    hint_text        TEXT,
    explanation_text TEXT,
    formula_ref      VARCHAR(100),
    category         VARCHAR(50) NOT NULL DEFAULT 'practice',
    exam_level       VARCHAR(100)
);

-- Student Progress table
CREATE TABLE progress
(
    progress_id      SERIAL PRIMARY KEY,
    user_id          INTEGER NOT NULL REFERENCES users (user_id) ON DELETE CASCADE,
    topic_id         VARCHAR(100) NOT NULL REFERENCES topics (topic_id) ON DELETE CASCADE,
    exercise_id      INTEGER REFERENCES exercises (exercise_id) ON DELETE SET NULL,
    submitted_answer VARCHAR(255) NOT NULL,
    is_correct       BOOLEAN NOT NULL,
    score            INTEGER NOT NULL DEFAULT 0,
    submitted_at     TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Recommendations table
CREATE TABLE recommendations
(
    recommendation_id SERIAL PRIMARY KEY,
    user_id           INTEGER NOT NULL REFERENCES users (user_id) ON DELETE CASCADE,
    topic_id          VARCHAR(100) NOT NULL REFERENCES topics (topic_id) ON DELETE CASCADE,
    reason            TEXT NOT NULL,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Simulated subscription payments table
CREATE TABLE payments
(
    payment_id   SERIAL PRIMARY KEY,
    user_id      INTEGER NOT NULL REFERENCES users (user_id) ON DELETE CASCADE,
    plan         VARCHAR(50) NOT NULL DEFAULT 'pro_monthly',
    amount_eur   NUMERIC(6, 2) NOT NULL DEFAULT 5.00,
    currency     VARCHAR(10) NOT NULL DEFAULT 'EUR',
    card_last4   VARCHAR(4) NOT NULL,
    card_holder  VARCHAR(255) NOT NULL,
    status       VARCHAR(50) NOT NULL DEFAULT 'paid',
    paid_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    valid_until  TIMESTAMPTZ NOT NULL
);

-- Teacher assignments table
CREATE TABLE assignments
(
    assignment_id SERIAL PRIMARY KEY,
    exercise_id   INTEGER NOT NULL REFERENCES exercises (exercise_id) ON DELETE CASCADE,
    topic_id      VARCHAR(100) NOT NULL REFERENCES topics (topic_id) ON DELETE CASCADE,
    student_id    INTEGER REFERENCES users (user_id) ON DELETE CASCADE,
    class_group   VARCHAR(100) NOT NULL DEFAULT '9.A klase',
    due_date      DATE,
    status        VARCHAR(30) NOT NULL DEFAULT 'assigned',
    assigned_by   INTEGER REFERENCES users (user_id) ON DELETE SET NULL,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completed_at  TIMESTAMPTZ
);

-- Indexes
CREATE INDEX idx_topics_subject_id ON topics (subject_id);
CREATE INDEX idx_exercises_topic_id ON exercises (topic_id);
CREATE INDEX idx_progress_user_id ON progress (user_id);
CREATE INDEX idx_progress_topic_id ON progress (topic_id);
CREATE INDEX idx_recommendations_user_id ON recommendations (user_id);
CREATE INDEX idx_payments_user_id ON payments (user_id);
CREATE INDEX idx_assignments_student_id ON assignments (student_id);

-- Application role with restricted DML privileges
CREATE ROLE tutor_user_app LOGIN PASSWORD 'tutor_user_pwd';

GRANT USAGE ON SCHEMA public TO tutor_user_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO tutor_user_app;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO tutor_user_app;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO tutor_user_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO tutor_user_app;

