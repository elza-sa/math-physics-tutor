const { transaction } = require('./db');
const { hashPassword } = require('./services/password');

// Development demo data, created only when the database has no users yet.
async function seedDemoData() {
  await transaction(async (client) => {
    const { rows } = await client.query('SELECT count(*)::int AS n FROM users');
    if (rows[0].n > 0) return;

    const defaultPwdHash = await hashPassword('123456');

    const student = await client.query(
      "INSERT INTO users (username, password, email, role) VALUES ('student', $1, 'student@tutor.local', 'student') RETURNING user_id",
      [defaultPwdHash],
    );
    const teacher = await client.query(
      "INSERT INTO users (username, password, email, role) VALUES ('teacher', $1, 'teacher@tutor.local', 'teacher') RETURNING user_id",
      [defaultPwdHash],
    );
    const admin = await client.query(
      "INSERT INTO users (username, password, email, role) VALUES ('admin', $1, 'admin@tutor.local', 'admin') RETURNING user_id",
      [defaultPwdHash],
    );

    // Seed Subjects
    const mathSub = await client.query(
      "INSERT INTO subjects (name, slug, description) VALUES ('Mathematics', 'math', 'Algebra, vectors, geometry and calculus for upper secondary.') RETURNING subject_id",
    );
    const physSub = await client.query(
      "INSERT INTO subjects (name, slug, description) VALUES ('Physics', 'physics', 'Kinematics, mechanics, oscillations, thermodynamics and fields.') RETURNING subject_id",
    );

    const mathId = mathSub.rows[0].subject_id;
    const physId = physSub.rows[0].subject_id;

    // Seed Topics
    await client.query(`
      INSERT INTO topics (topic_id, subject_id, title, difficulty, lessons_count, summary) VALUES
        ('math-linear', ${mathId}, 'Linear Equations & Systems', 'beginner', 4, 'Isolating variables, balancing equations, and matrix reduction.'),
        ('math-vectors', ${mathId}, 'Vectors & 2D Geometry', 'intermediate', 4, 'Components, dot products, vector magnitudes, and coordinates.'),
        ('math-rational', ${mathId}, 'Rational Equations & Quadratics', 'advanced', 4, 'Factoring polynomials, discriminant analysis, and roots.'),
        ('phys-motion', ${physId}, 'Kinematics & Free Fall', 'beginner', 4, 'Constant acceleration, projectile motion, and velocity vectors.'),
        ('phys-oscillations', ${physId}, 'Oscillations & Harmonic Waves', 'intermediate', 4, 'Pendulum periods, spring oscillation, frequencies, and resonance.'),
        ('phys-thermo', ${physId}, 'Heat, Work & Thermodynamics', 'advanced', 4, 'Specific heat capacity, enthalpy, gas laws, and Carnot efficiency.')
    `);

    // Seed Exercises
    await client.query(`
      INSERT INTO exercises (topic_id, question_prompt, difficulty, correct_answer, hint_text, explanation_text) VALUES
        ('math-linear', 'Solve for x: 3x - 7 = 14', 'beginner', '7', 'Add 7 to both sides, then divide by 3.', '3x - 7 = 14 => 3x = 21 => x = 7.'),
        ('math-linear', 'Find x when 2(x + 4) = 22', 'beginner', '7', 'Divide both sides by 2 first: x + 4 = 11.', 'x + 4 = 11 => x = 7.'),
        ('math-vectors', 'Given vector u = (3, 4), calculate its Euclidean magnitude |u|.', 'intermediate', '5', 'Apply Pythagorean theorem: sqrt(3^2 + 4^2).', '|u| = sqrt(3^2 + 4^2) = sqrt(9 + 16) = sqrt(25) = 5.'),
        ('math-rational', 'Find the positive root of the quadratic equation: x^2 - 5x + 6 = 0', 'advanced', '3', 'Factor as (x - 2)(x - 3) = 0.', 'Roots are x = 2 and x = 3. The larger/positive root specified is 3 (or 2).'),
        ('phys-motion', 'A stone is dropped from a cliff. What is its downward velocity after 3 seconds? (Assume g = 9.8 m/s²)', 'beginner', '29.4', 'Use v = g * t.', 'v = 9.8 * 3 = 29.4 m/s.'),
        ('phys-motion', 'Calculate the range (in meters) of a projectile launched at 20 m/s at 45° with g = 10 m/s².', 'intermediate', '40', 'Range formula: R = (v0^2 * sin(2*theta)) / g. Here sin(90°) = 1.', 'R = (20^2 * 1) / 10 = 400 / 10 = 40 meters.'),
        ('phys-oscillations', 'A simple pendulum has length L = 0.994 m on Earth (g = 9.81 m/s²). What is its period T in seconds? (Round to 1 decimal place)', 'intermediate', '2.0', 'T = 2 * pi * sqrt(L / g). Notice sqrt(0.994/9.81) is approx 0.318, times 2*pi approx 2.0.', 'T = 2 * pi * sqrt(0.994 / 9.81) = 2.00 s.'),
        ('phys-thermo', 'How much energy (in Joules) is required to heat 2 kg of water by 5 °C? (Specific heat c = 4184 J/(kg·K))', 'advanced', '41840', 'Q = m * c * deltaT = 2 * 4184 * 5.', 'Q = 2 * 4184 * 5 = 41840 J.')
    `);

    // Seed sample progress for student
    const studentId = student.rows[0].user_id;
    await client.query(`
      INSERT INTO progress (user_id, topic_id, submitted_answer, is_correct, score) VALUES
        (${studentId}, 'math-linear', '7', true, 10),
        (${studentId}, 'phys-motion', '29.4', true, 10),
        (${studentId}, 'math-vectors', '4', false, 0)
    `);

    console.log(`[seed] Math-Physics Tutor demo data created:
      Student #${studentId} (student@tutor.local / 123456)
      Teacher #${teacher.rows[0].user_id} (teacher@tutor.local / 123456)
      Admin #${admin.rows[0].user_id} (admin@tutor.local / 123456)
    `);
  });
}

module.exports = { seedDemoData };

