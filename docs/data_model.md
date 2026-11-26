table: users
attributes:
  - user_id: integer
  - username: string
  - email: string
  - password: string
  - role: enum('student', 'teacher', 'admin')
  - plan: string ('free', 'pro')
  - ai_questions_used: integer
  - subscription_expires_at: datetime
  - created_at: datetime
  - updated_at: datetime

table: subjects
attributes:
  - subject_id: integer
  - name: string
  - slug: string
  - description: text

table: topics
attributes:
  - topic_id: integer
  - subject_id: integer
  - grade_level: string
  - title: string
  - difficulty: enum('beginner', 'intermediate', 'advanced')
  - summary: text

table: lessons
attributes:
  - lesson_id: integer
  - topic_id: integer
  - title: string
  - content: text
  - order_index: integer

table: exercises
attributes:
  - exercise_id: integer
  - topic_id: integer
  - question_prompt: text
  - difficulty: enum('beginner', 'intermediate', 'advanced')
  - correct_answer: string
  - hint_text: text
  - explanation_text: text

table: progress
attributes:
  - progress_id: integer
  - user_id: integer
  - topic_id: integer
  - exercise_id: integer
  - submitted_answer: string
  - is_correct: boolean
  - score: integer
  - submitted_at: datetime

table: recommendations
attributes:
  - recommendation_id: integer
  - user_id: integer
  - topic_id: integer
  - reason: text
  - created_at: datetime

table: logs
attributes:
  - log_id: integer
  - user_id: integer
  - action: string
  - details: text
  - created_at: datetime

table: payments
attributes:
  - payment_id: integer
  - user_id: integer
  - plan: string
  - amount_eur: decimal
  - currency: string
  - card_last4: string
  - card_holder: string
  - status: string
  - paid_at: datetime
  - valid_until: datetime

relationships:
  - topics.subject_id -> subjects.subject_id
  - lessons.topic_id -> topics.topic_id
  - exercises.topic_id -> topics.topic_id
  - progress.user_id -> users.user_id
  - progress.topic_id -> topics.topic_id
  - progress.exercise_id -> exercises.exercise_id
  - recommendations.user_id -> users.user_id
  - recommendations.topic_id -> topics.topic_id
  - logs.user_id -> users.user_id
  - payments.user_id -> users.user_id

