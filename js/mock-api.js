import { ApiError } from './api.js';

const STORAGE_KEY = 'tutor_mock_db';
const SESSION_KEY = 'tutor_mock_session';

function initialData() {
  return {
    users: [
      {
        id: 1,
        username: 'Alex Novák',
        email: 'student@tutor.local',
        password: 'student123',
        role: 'student',
        created_at: new Date(Date.now() - 14 * 86400000).toISOString(),
      },
      {
        id: 2,
        username: 'Mgr. Eva Procházková',
        email: 'teacher@tutor.local',
        password: 'teacher123',
        role: 'teacher',
        created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
      },
      {
        id: 3,
        username: 'Ing. Lukáš Čegan, Ph.D.',
        email: 'admin@tutor.local',
        password: 'admin123',
        role: 'admin',
        created_at: new Date(Date.now() - 60 * 86400000).toISOString(),
      },
    ],
    subjects: [
      { id: 'math', name: 'Mathematics', slug: 'math', description: 'Algebra, analytical geometry, functions, and calculus.' },
      { id: 'physics', name: 'Physics', slug: 'physics', description: 'Mechanics, kinematics, thermodynamics, and wave theory.' },
    ],
    topics: [
      { id: 'linear', subject: 'math', title: 'Linear Equations & Systems', difficulty: 'beginner', lessonsCount: 6, summary: 'First-degree algebraic equations, balance method, and line systems.' },
      { id: 'vectors', subject: 'math', title: 'Vectors and Coordinate Geometry', difficulty: 'intermediate', lessonsCount: 8, summary: 'Vector addition, dot product, displacement, and magnitude calculation.' },
      { id: 'quadratic', subject: 'math', title: 'Quadratic Equations & Parabolas', difficulty: 'intermediate', lessonsCount: 7, summary: 'Factoring, discriminant formula, vertex form, and roots.' },
      { id: 'calculus', subject: 'math', title: 'Derivatives as Rate of Change', difficulty: 'advanced', lessonsCount: 12, summary: 'Differential calculus, tangents, rates of change, and optimization.' },
      { id: 'kinematics', subject: 'physics', title: 'Kinematics & Motion', difficulty: 'beginner', lessonsCount: 8, summary: 'Displacement, average vs instantaneous velocity, and uniform acceleration.' },
      { id: 'dynamics', subject: 'physics', title: 'Newtonian Dynamics & Forces', difficulty: 'intermediate', lessonsCount: 10, summary: "Newton's laws of motion, friction, and free-body force analysis." },
      { id: 'waves', subject: 'physics', title: 'Mechanical Oscillations & Waves', difficulty: 'intermediate', lessonsCount: 6, summary: 'Harmonic oscillators, frequency, amplitude, period, and resonance.' },
      { id: 'heat', subject: 'physics', title: 'Thermodynamics & Heat Transfer', difficulty: 'intermediate', lessonsCount: 5, summary: 'Heat capacity, thermal equilibrium, phase transitions, and Q = mcΔT.' },
    ],
    exercises: [
      {
        id: 1,
        topicId: 'linear',
        subject: 'math',
        prompt: 'Solve for x: 2x + 5 = 15',
        difficulty: 'beginner',
        correctAnswer: '5',
        hint: 'Subtract 5 from both sides of the equation first, then divide by 2.',
        explanation: 'Subtract 5: 2x = 10.\nDivide both sides by 2: x = 5.\nVerification: 2(5) + 5 = 10 + 5 = 15. Correct.',
      },
      {
        id: 2,
        topicId: 'vectors',
        subject: 'math',
        prompt: 'A hiker walks 3 km East, then 4 km North. What is the magnitude of total displacement (in km)?',
        difficulty: 'intermediate',
        correctAnswer: '5',
        hint: 'East and North vectors form a right-angled triangle. Use the Pythagorean theorem |s| = √(Δx² + Δy²).',
        explanation: 'Vector components: (3; 4) km.\nMagnitude: |s| = √(3² + 4²) = √(9 + 16) = √25 = 5 km.',
      },
      {
        id: 3,
        topicId: 'linear',
        subject: 'math',
        prompt: 'A line passes through points A(1; 3) and B(4; 9). What is the slope m?',
        difficulty: 'beginner',
        correctAnswer: '2',
        hint: 'Use the slope formula: m = (y₂ − y₁) / (x₂ − x₁).',
        explanation: 'Δy = 9 − 3 = 6.\nΔx = 4 − 1 = 3.\nSlope m = 6 / 3 = 2.',
      },
      {
        id: 4,
        topicId: 'quadratic',
        subject: 'math',
        prompt: 'Find the smallest real root of: x² − 5x + 6 = 0',
        difficulty: 'intermediate',
        correctAnswer: '2',
        hint: 'Factor the quadratic into (x − a)(x − b) = 0 where a + b = 5 and a · b = 6.',
        explanation: 'Factored form: (x − 2)(x − 3) = 0.\nRoots: x₁ = 2, x₂ = 3.\nThe smallest root is 2.',
      },
      {
        id: 5,
        topicId: 'kinematics',
        subject: 'physics',
        prompt: 'A vehicle accelerates uniformly from rest at a = 3 m/s² for t = 4 s. What is its final velocity v (in m/s)?',
        difficulty: 'beginner',
        correctAnswer: '12',
        hint: 'Use kinematics equation for velocity under uniform acceleration: v = v₀ + a · t, where v₀ = 0.',
        explanation: 'Given: v₀ = 0 m/s, a = 3 m/s², t = 4 s.\nv = 0 + (3 m/s²)(4 s) = 12 m/s.',
      },
      {
        id: 6,
        topicId: 'heat',
        subject: 'physics',
        prompt: 'How much energy (in kJ) is required to heat 2 kg of water by ΔT = 5 °C? (Specific heat c = 4200 J/(kg·K))',
        difficulty: 'intermediate',
        correctAnswer: '42',
        hint: 'Use thermal energy formula Q = m · c · ΔT, then convert Joules into kilojoules (kJ).',
        explanation: 'Q = 2 kg · 4200 J/(kg·K) · 5 K = 42,000 J.\nConvert to kJ: 42,000 / 1000 = 42 kJ.',
      },
    ],
    progress: [
      {
        id: 1,
        userId: 1,
        topicId: 'linear',
        exerciseId: 1,
        prompt: 'Solve for x: 2x + 5 = 15',
        submittedAnswer: '5',
        isCorrect: true,
        score: 10,
        submittedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      },
      {
        id: 2,
        userId: 1,
        topicId: 'vectors',
        exerciseId: 2,
        prompt: 'A hiker walks 3 km East, then 4 km North. What is the magnitude of total displacement (in km)?',
        submittedAnswer: '5',
        isCorrect: true,
        score: 10,
        submittedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      },
      {
        id: 3,
        userId: 1,
        topicId: 'kinematics',
        exerciseId: 5,
        prompt: 'A vehicle accelerates uniformly from rest at a = 3 m/s² for t = 4 s...',
        submittedAnswer: '10',
        isCorrect: false,
        score: 0,
        submittedAt: new Date(Date.now() - 3600000 * 1).toISOString(),
      },
    ],
  };
}

function loadDB() {
  const json = localStorage.getItem(STORAGE_KEY);
  if (!json) {
    const data = initialData();
    saveDB(data);
    return data;
  }
  try {
    return JSON.parse(json);
  } catch {
    const data = initialData();
    saveDB(data);
    return data;
  }
}

function saveDB(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function currentSession() {
  const json = localStorage.getItem(SESSION_KEY);
  return json ? JSON.parse(json) : null;
}

function setSession(user) {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}

export async function handle(method, path, body) {
  const db = loadDB();
  const session = currentSession();
  const [urlPath, queryString] = path.split('?');
  const params = new URLSearchParams(queryString || '');

  // Artificial short latency to simulate asynchronous network request (40ms)
  await new Promise((resolve) => setTimeout(resolve, 40));

  // --- AUTH ---
  if (method === 'POST' && urlPath === '/auth/sign-in') {
    const { email, password } = body || {};
    const user = db.users.find((u) => u.email.toLowerCase() === email?.toLowerCase().trim() && u.password === password);
    if (!user) {
      throw new ApiError(401, 'invalid_credentials', 'Invalid email or password');
    }
    const publicUser = { id: user.id, username: user.username, email: user.email, role: user.role, created_at: user.created_at };
    setSession(publicUser);
    return publicUser;
  }

  if (method === 'POST' && urlPath === '/auth/sign-up') {
    const { username, email, password, role } = body || {};
    if (!username || !email || !password) {
      throw new ApiError(400, 'generic', 'Missing required fields');
    }
    if (db.users.some((u) => u.email.toLowerCase() === email.toLowerCase().trim())) {
      throw new ApiError(409, 'user_exists', 'User with this email already exists');
    }
    const newUser = {
      id: Date.now(),
      username: username.trim(),
      email: email.trim(),
      password: password,
      role: role === 'teacher' ? 'teacher' : 'student',
      created_at: new Date().toISOString(),
    };
    db.users.push(newUser);
    saveDB(db);
    const publicUser = { id: newUser.id, username: newUser.username, email: newUser.email, role: newUser.role, created_at: newUser.created_at };
    setSession(publicUser);
    return publicUser;
  }

  if (method === 'POST' && urlPath === '/auth/sign-out') {
    setSession(null);
    return { ok: true };
  }

  if (method === 'GET' && urlPath === '/auth/me') {
    if (!session) {
      throw new ApiError(401, 'unauthorized', 'Not authenticated');
    }
    return session;
  }

  if (method === 'POST' && urlPath === '/auth/forgot-password') {
    const { email } = body || {};
    const user = db.users.find((u) => u.email.toLowerCase() === email?.toLowerCase().trim());
    if (!user) {
      throw new ApiError(404, 'user_not_found', 'User not found');
    }
    return { ok: true, message: 'Password reset link sent (simulated).' };
  }

  if (method === 'POST' && urlPath === '/auth/reset-password') {
    return { ok: true, message: 'Password reset successful.' };
  }

  // --- CURRICULUM & TOPICS ---
  if (method === 'GET' && urlPath === '/subjects') {
    return db.subjects;
  }

  if (method === 'GET' && urlPath === '/topics') {
    const subject = params.get('subject');
    return subject ? db.topics.filter((t) => t.subject === subject) : db.topics;
  }

  if (method === 'POST' && urlPath === '/topics') {
    if (!session || (session.role !== 'teacher' && session.role !== 'admin')) {
      throw new ApiError(403, 'forbidden', 'Only instructors can create topics');
    }
    const newTopic = {
      id: (body.title || 'topic').toLowerCase().replace(/\s+/g, '-').slice(0, 16) + '-' + Date.now().toString().slice(-4),
      subject: body.subject || 'math',
      title: body.title,
      difficulty: body.difficulty || 'intermediate',
      lessonsCount: Number(body.lessonsCount) || 4,
      summary: body.summary || '',
    };
    db.topics.push(newTopic);
    saveDB(db);
    return newTopic;
  }

  if (method === 'DELETE' && urlPath.startsWith('/topics/')) {
    if (!session || (session.role !== 'teacher' && session.role !== 'admin')) {
      throw new ApiError(403, 'forbidden', 'Only instructors can delete topics');
    }
    const id = urlPath.replace('/topics/', '');
    db.topics = db.topics.filter((t) => t.id !== id);
    saveDB(db);
    return { ok: true };
  }

  // --- EXERCISES ---
  if (method === 'GET' && urlPath === '/exercises') {
    const topic = params.get('topic');
    return topic ? db.exercises.filter((e) => e.topicId === topic) : db.exercises;
  }

  if (method === 'POST' && urlPath === '/exercises') {
    if (!session || (session.role !== 'teacher' && session.role !== 'admin')) {
      throw new ApiError(403, 'forbidden', 'Only instructors can create exercises');
    }
    const topic = db.topics.find((t) => t.id === body.topicId);
    const newEx = {
      id: Date.now(),
      topicId: body.topicId,
      subject: topic ? topic.subject : 'math',
      prompt: body.prompt,
      difficulty: body.difficulty || 'intermediate',
      correctAnswer: String(body.correctAnswer).trim(),
      hint: body.hint || '',
      explanation: body.explanation || '',
    };
    db.exercises.push(newEx);
    saveDB(db);
    return newEx;
  }

  if (method === 'DELETE' && urlPath.startsWith('/exercises/')) {
    if (!session || (session.role !== 'teacher' && session.role !== 'admin')) {
      throw new ApiError(403, 'forbidden', 'Only instructors can delete exercises');
    }
    const id = Number(urlPath.replace('/exercises/', ''));
    db.exercises = db.exercises.filter((e) => e.id !== id);
    saveDB(db);
    return { ok: true };
  }

  // --- SOLVE EXERCISE ---
  if (method === 'POST' && urlPath === '/exercises/solve') {
    const { exerciseId, submittedAnswer } = body || {};
    const exercise = db.exercises.find((e) => e.id === Number(exerciseId));
    if (!exercise) {
      throw new ApiError(404, 'generic', 'Exercise not found');
    }

    const cleanInput = String(submittedAnswer ?? '').trim().replace(/,/g, '.');
    const cleanTarget = String(exercise.correctAnswer).trim().replace(/,/g, '.');

    // Number matching with tolerance or case-insensitive string match
    const numInput = parseFloat(cleanInput);
    const numTarget = parseFloat(cleanTarget);
    const isNum = !isNaN(numInput) && !isNaN(numTarget);
    const isCorrect = isNum ? Math.abs(numInput - numTarget) < 0.05 : cleanInput.toLowerCase() === cleanTarget.toLowerCase();

    const result = {
      isCorrect,
      score: isCorrect ? 10 : 0,
      hint: exercise.hint,
      explanation: exercise.explanation,
      correctAnswer: exercise.correctAnswer,
    };

    // Save progress if a user session exists
    if (session) {
      db.progress.unshift({
        id: Date.now(),
        userId: session.id,
        topicId: exercise.topicId,
        exerciseId: exercise.id,
        prompt: exercise.prompt,
        submittedAnswer: cleanInput,
        isCorrect,
        score: result.score,
        submittedAt: new Date().toISOString(),
      });
      saveDB(db);
    }

    return result;
  }

  // --- PROGRESS & RECOMMENDATIONS ---
  if (method === 'GET' && urlPath === '/me/progress') {
    if (!session) {
      return { history: [], stats: { solved: 0, accuracy: 0, points: 0 } };
    }
    const userHistory = db.progress.filter((p) => p.userId === session.id);
    const solved = userHistory.length;
    const correctCount = userHistory.filter((p) => p.isCorrect).length;
    const accuracy = solved > 0 ? Math.round((correctCount / solved) * 100) : 0;
    const points = userHistory.reduce((acc, p) => acc + (p.score || 0), 0);

    return {
      history: userHistory,
      stats: { solved, accuracy, points },
    };
  }

  if (method === 'GET' && urlPath === '/me/recommendations') {
    const userHistory = session ? db.progress.filter((p) => p.userId === session.id) : [];
    // Compute topics with lowest accuracy or unvisited topics
    const topicStats = {};
    for (const p of userHistory) {
      if (!topicStats[p.topicId]) topicStats[p.topicId] = { correct: 0, total: 0 };
      topicStats[p.topicId].total++;
      if (p.isCorrect) topicStats[p.topicId].correct++;
    }

    const recs = [];
    for (const topic of db.topics) {
      const stat = topicStats[topic.id];
      if (stat && stat.total > 0) {
        const rate = (stat.correct / stat.total) * 100;
        if (rate < 75) {
          recs.push({ topic, reason: `Accuracy in ${topic.title} is ${Math.round(rate)}%. Targeted review recommended.` });
        }
      } else {
        recs.push({ topic, reason: `New topic ready to explore: ${topic.title}.` });
      }
      if (recs.length >= 3) break;
    }
    return recs;
  }

  // --- INSTRUCTOR ANALYTICS ---
  if (method === 'GET' && urlPath === '/admin/students') {
    if (!session || (session.role !== 'teacher' && session.role !== 'admin')) {
      throw new ApiError(403, 'forbidden', 'Unauthorized access');
    }
    const students = db.users.filter((u) => u.role === 'student');
    return students.map((s) => {
      const records = db.progress.filter((p) => p.userId === s.id);
      const correct = records.filter((p) => p.isCorrect).length;
      const accuracy = records.length > 0 ? Math.round((correct / records.length) * 100) : 0;
      const last = records.length > 0 ? records[0].submittedAt : s.created_at;
      return {
        id: s.id,
        username: s.username,
        email: s.email,
        solvedCount: records.length,
        accuracy,
        lastActive: last,
      };
    });
  }

  if (method === 'POST' && urlPath === '/admin/ai/recalibrate') {
    return { ok: true, message: 'AI Recommendation models successfully updated.' };
  }

  // --- SIMULATION ---
  if (method === 'POST' && urlPath === '/simulation/simulate') {
    const { velocity, angle, gravity = 9.81 } = body || {};
    const v0 = Number(velocity) || 20;
    const rad = ((Number(angle) || 45) * Math.PI) / 180;
    const g = Number(gravity) || 9.81;

    const vx = v0 * Math.cos(rad);
    const vy = v0 * Math.sin(rad);
    const flightTime = (2 * vy) / g;
    const range = vx * flightTime;
    const maxHeight = (vy * vy) / (2 * g);

    const steps = 50;
    const trajectory = [];
    for (let i = 0; i <= steps; i++) {
      const t = (flightTime * i) / steps;
      const x = vx * t;
      const y = Math.max(0, vy * t - 0.5 * g * t * t);
      trajectory.push({ t: Number(t.toFixed(3)), x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) });
    }

    return {
      flightTime: Number(flightTime.toFixed(2)),
      range: Number(range.toFixed(2)),
      maxHeight: Number(maxHeight.toFixed(2)),
      trajectory,
    };
  }

  throw new ApiError(404, 'generic', `Mock route not found: ${method} ${path}`);
}

