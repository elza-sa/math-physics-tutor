// Integration tests: run against a running stack (docker compose up) with demo data.
//   npm test (BASE_URL defaults to http://localhost:8081/api, i.e. through backend web server)
const test = require('node:test');
const assert = require('node:assert/strict');

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:8081/api';
const ORIGIN = 'http://localhost:8080';
const run = Date.now().toString(36).toUpperCase();
const DEMO_PASSWORD = process.env.DEMO_PASSWORD ?? '123456';

class Client {
  cookie = '';

  async call(method, path, { body, headers = {} } = {}) {
    const response = await fetch(BASE_URL + path, {
      method,
      headers: {
        Origin: ORIGIN,
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(this.cookie ? { Cookie: this.cookie } : {}),
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    const setCookie = response.headers.get('set-cookie');
    if (setCookie) this.cookie = setCookie.startsWith('sid=;') ? '' : setCookie.split(';')[0];
    const text = await response.text();
    return { status: response.status, headers: response.headers, body: text ? JSON.parse(text) : null };
  }

  async signIn(email, password) {
    const res = await this.call('POST', '/auth/sign-in', { body: { email, password } });
    assert.equal(res.status, 200);
    return res.body;
  }
}

const teacher = async () => {
  const c = new Client();
  await c.signIn(process.env.TEACHER_EMAIL ?? 'teacher@tutor.local', DEMO_PASSWORD);
  return c;
};

test('health and CORS headers', async () => {
  const c = new Client();
  const res = await c.call('GET', '/health');
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('access-control-allow-origin'), ORIGIN);
  assert.equal(res.headers.get('access-control-allow-credentials'), 'true');
});

test('unknown route returns 404 contract error', async () => {
  const res = await new Client().call('GET', '/not-existing');
  assert.equal(res.status, 404);
  assert.equal(res.body.code, 'not_found');
});

test('auth: sign-up, duplicates, sign-in, me, sign-out', async () => {
  const c = new Client();
  const email = `student_${run}@test.local`.toLowerCase();
  const signUp = await c.call('POST', '/auth/sign-up', {
    body: { email, username: `stud_${run}`, password: 'password123', role: 'student' },
  });
  assert.equal(signUp.status, 201);
  assert.equal(signUp.body.role, 'student');
  assert.equal(signUp.body.password, undefined);

  // Duplicate user check
  const dup = await c.call('POST', '/auth/sign-up', {
    body: { email: email.toUpperCase(), username: 'another', password: 'password123' },
  });
  assert.equal(dup.status, 409);
  assert.equal(dup.body.code, 'user_exists');

  // Sign in
  const user = await c.signIn(email, 'password123');
  assert.equal(user.email, email);

  // Me
  const me = await c.call('GET', '/auth/me');
  assert.equal(me.status, 200);
  assert.equal(me.body.email, email);

  // Sign out
  assert.equal((await c.call('POST', '/auth/sign-out')).status, 204);
  assert.equal((await c.call('GET', '/auth/me')).status, 401);
});

test('curriculum: list subjects and topics', async () => {
  const c = new Client();
  const subjects = await c.call('GET', '/subjects');
  assert.equal(subjects.status, 200);
  assert.ok(subjects.body.length >= 2);

  const topics = await c.call('GET', '/topics?subject=math');
  assert.equal(topics.status, 200);
  assert.ok(topics.body.length >= 1);
});

test('simulation: calculates kinematics trajectory', async () => {
  const c = new Client();
  const res = await c.call('POST', '/simulation/simulate', {
    body: { velocity: 25, angle: 45, gravity: 9.81 },
  });
  assert.equal(res.status, 200);
  assert.ok(res.body.range > 60);
  assert.ok(res.body.flightTime > 0);
  assert.ok(Array.isArray(res.body.trajectory));
});

test('authorization: instructor-only endpoints reject normal students', async () => {
  const studentClient = new Client();
  await studentClient.signIn('student@tutor.local', DEMO_PASSWORD);

  const adminStudents = await studentClient.call('GET', '/admin/students');
  assert.equal(adminStudents.status, 403);

  const t = await teacher();
  const adminOk = await t.call('GET', '/admin/students');
  assert.equal(adminOk.status, 200);
  assert.ok(Array.isArray(adminOk.body));
});

test('billing & AI quota: 15 free AI questions then 402 until €5/mo checkout', async () => {
  const c = new Client();
  const email = `quota_${run}@test.local`.toLowerCase();
  const signUp = await c.call('POST', '/auth/sign-up', {
    body: { email, username: `quota_${run}`, password: 'password123', role: 'student' },
  });
  assert.equal(signUp.status, 201);
  await c.signIn(email, 'password123');

  const initialStatus = await c.call('GET', '/billing/status');
  assert.equal(initialStatus.status, 200);
  assert.equal(initialStatus.body.isPro, false);
  assert.equal(initialStatus.body.aiQuestionsLimit, 15);

  for (let i = 1; i <= 15; i++) {
    const ask = await c.call('POST', '/ai/ask', { body: { question: `Question ${i}`, lang: 'lv' } });
    assert.equal(ask.status, 200);
    assert.equal(ask.body.aiQuestionsUsed, i);
  }

  const overLimit = await c.call('POST', '/ai/ask', { body: { question: 'Question 16', lang: 'lv' } });
  assert.equal(overLimit.status, 402);
  assert.equal(overLimit.body.code, 'quota_exceeded');

  const checkout = await c.call('POST', '/billing/checkout', {
    body: { cardHolder: 'Test User', cardNumber: '4242 4242 4242 4242', expiry: '12/28', cvv: '424' },
  });
  assert.equal(checkout.status, 200);
  assert.equal(checkout.body.subscription.isPro, true);
  assert.equal(checkout.body.payment.amountEur, 5);

  const afterPro = await c.call('POST', '/ai/ask', { body: { question: 'Question 16 unlocked', lang: 'lv' } });
  assert.equal(afterPro.status, 200);
  assert.equal(afterPro.body.isPro, true);

  const plusCheckout = await c.call('POST', '/billing/checkout', {
    body: { plan: 'plus', cardHolder: 'Test User', cardNumber: '4242 4242 4242 4242', expiry: '12/28', cvv: '424' },
  });
  assert.equal(plusCheckout.status, 200);
  assert.equal(plusCheckout.body.subscription.isPlus, true);
  assert.equal(plusCheckout.body.payment.amountEur, 12);
});

test('assignments & admin role separation', async () => {
  const t = await teacher();
  const exList = await t.call('GET', '/exercises');
  assert.equal(exList.status, 200);
  const firstEx = exList.body[0];

  const created = await t.call('POST', '/assignments', {
    body: { exerciseId: firstEx.id, topicId: firstEx.topicId, classGroup: '9.A klase' },
  });
  assert.equal(created.status, 201);

  const teacherUsers = await t.call('GET', '/admin/users');
  assert.equal(teacherUsers.status, 403);

  const a = new Client();
  await a.signIn('admin@tutor.local', DEMO_PASSWORD);
  const adminUsers = await a.call('GET', '/admin/users');
  assert.equal(adminUsers.status, 200);
  assert.ok(adminUsers.body.length >= 3);
});

