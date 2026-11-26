layout: default
content:
  - header:
      - logo (SVG atom/compass image)
      - Math-Physics Tutor (text, title)
      - nav:
          - language switcher (icon globe - modal window)
              - language options:
                  - Latviešu
                  - English
                  - Česky
          - hamburger menu (icon bars - open drawer from left)
              - menu for anonymous:
                  - Home
                  - Practice
                  - Formulas
                  - Virtual Lab
                  - Curriculum
                  - Sign in
                  - Sign up
              - menu for student:
                  - Home
                  - Practice
                  - Formulas
                  - Virtual Lab
                  - Curriculum
                  - My Learning (account)
                  - Sign out
              - menu for teacher / admin:
                  - Home
                  - Practice
                  - Formulas
                  - Virtual Lab
                  - Curriculum
                  - My Learning (account)
                  - Dashboard (management)
                  - Sign out
  - main:
      - page content
  - footer:
      - copyright notice
      - curriculum standards reference (Skola 2030 / STEM)
      - terms & privacy links

page: home.html
content:
  - hero section:
      - title: "Master Mathematics & Physics with Guided AI Tutoring"
      - subtitle: "Interactive lessons, step-by-step problem solving, contextual hints, and adaptive recommendations."
  - features section:
      - feature 1: "Interactive Step-by-Step Learning" (guided worked solutions)
      - feature 2: "Adaptive AI Recommendations" (detects weak spots and personalizes practice)
      - feature 3: "Real-Time Feedback & Hints" (instant evaluation and progressive hints)
  - practice section (interactive problem solver card):
      - subject selector: Mathematics / Physics
      - topic selector: Linear Equations, Vectors, Rational Equations, Kinematics, Heat, etc.
      - problem card:
          - problem prompt text
          - input field for student's answer
          - submit answer button
          - get hint button
      - result feedback card:
          - score & correctness status badge
          - hint display box
          - step-by-step mathematical explanation & formula derivation
          - try another problem button
  - about section:
      - overview of educational methodology (hint -> plan -> symbolic steps -> check)
  - curriculum catalog section:
      - table of topics with:
          - Subject
          - Topic Name
          - Difficulty level
          - Lesson count
          - Practice Now action button
  - faq section:
      - collapsible details/summary questions & answers
  - contact section:
      - department contact, support email, university info

page: sign_up.html
content:
  - form:
      - input: username
      - input: email
      - input: password
      - select: role (Student, Teacher)
      - button: sign up
  - link to sign in page
  - link to home page

page: sign_in.html
content:
  - form:
      - input: email
      - input: password
      - button: sign in
  - quick demo accounts buttons (Student, Teacher, Admin)
  - link to sign up page
  - link to forgot password page
  - link to home page

page: forgot_password.html
content:
  - form:
      - input: email
      - button: send reset link
  - link to sign in page
  - link to sign up page
  - link to home page

page: reset_password.html
content:
  - form:
      - input: email
      - input: new password
      - input: confirm new password
      - button: reset password

page: account.html
content:
  - user info section:
      - email
      - username
      - role
      - member since
  - learning statistics section:
      - exercises solved count
      - accuracy percentage
      - points earned
  - practice history section:
      - list of recent practice sessions:
          - subject
          - topic
          - problem prompt
          - submitted answer
          - status (Correct / Incorrect)
          - date & time
  - recommendations section:
      - list of AI suggested practice topics
      - action: practice topic button

page: dashboard.html
content:
  - AI engine controls section:
      - recalculate recommendations (button)
      - reset analytics cache (button)
      - status indicator
  - topic management section:
      - list of topics with details:
          - subject
          - topic title
          - difficulty
          - lessons count
          - edit button (opens modal)
          - delete button (triggers API request)
      - add topic button:
          - action: open modal window
          - form:
              - input: title
              - select: subject
              - select: difficulty
              - input: description
              - button: save topic
  - exercise management section:
      - list of exercises with details:
          - subject
          - topic
          - question prompt
          - difficulty
          - correct answer
          - edit button (opens modal)
          - delete button (triggers API request)
      - add exercise button:
          - action: open modal window
          - form:
              - select: topic
              - input: question prompt
              - select: difficulty
              - input: correct answer
              - input: hint
              - button: save exercise
  - student analytics section:
      - list of student accounts with progress summary:
          - student name
          - email
          - exercises solved
          - accuracy percentage
          - last active

page: virtual_lab.html
content:
  - header info:
      - title: "Virtual Physics & Motion Lab"
      - subtitle: "Experiment with kinematics, gravitational fields, and projectile trajectories in an interactive physics simulation."
  - controls panel (card):
      - slider: Initial Velocity v₀ (5 - 60 m/s)
      - slider: Launch Angle θ (10° - 85°)
      - select: Gravitational Field g (Earth, Moon, Mars, Jupiter)
      - input: Target Goal Distance (m)
      - button: Launch Projectile (triggers real-time physics calculation & animation)
      - button: Reset Simulation
      - card: Governing Kinematic Equations (Range, Peak Altitude, Flight Duration formulas)
  - simulation canvas panel (card):
      - status badge: Ready / Flying / Direct Hit / Landed
      - interactive SVG stage:
          - sky grid reference lines
          - launcher cannon base with rotating barrel
          - ground reference line
          - target flag marker
          - dynamic projectile trajectory curve (dashed path)
          - animated projectile particle
          - velocity tangent vector arrow
          - apex height indicator
      - live metrics readout:
          - Total Range (R)
          - Peak Altitude (h_max)
          - Flight Duration (t)
      - trial run history list:
          - run number, parameters, metrics, hit/landed badge

