const test = require('node:test');
const assert = require('node:assert/strict');
const { computeKinematics } = require('../services/simulation');
const { hashPassword, verifyPassword } = require('../services/password');

test('simulation: 45 degree projectile motion math', () => {
  // v0 = 20 m/s, theta = 45 deg, g = 9.81 m/s^2
  // range = v0^2 * sin(90) / g = 400 / 9.81 = 40.77 m
  // max height = v0^2 * sin^2(45) / (2g) = 400 * 0.5 / 19.62 = 200 / 19.62 = 10.19 m
  const result = computeKinematics({ velocity: 20, angle: 45, gravity: 9.81 });
  assert.equal(result.range, 40.77);
  assert.equal(result.maxHeight, 10.19);
  assert.ok(result.flightTime > 0);
  assert.equal(result.trajectory.length, 51); // 0 to 50 inclusive
  assert.equal(result.trajectory[0].x, 0);
  assert.equal(result.trajectory[0].y, 0);
});

test('simulation: vertical launch (angle 90 deg via 89 deg approx)', () => {
  const result = computeKinematics({ velocity: 10, angle: 89, gravity: 9.81 });
  assert.ok(result.maxHeight > 5);
});

test('password hashing & verification with scrypt', async () => {
  const hash = await hashPassword('student123');
  assert.notEqual(hash, await hashPassword('student123'));
  assert.equal(await verifyPassword('student123', hash), true);
  assert.equal(await verifyPassword('wrongpassword', hash), false);
  assert.equal(await verifyPassword('student123', 'invalid$salt$hash'), false);
});

