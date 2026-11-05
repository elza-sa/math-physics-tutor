const crypto = require('crypto');
const { promisify } = require('util');

const scrypt = promisify(crypto.scrypt);
const KEY_LENGTH = 64;

async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const key = await scrypt(password, salt, KEY_LENGTH);
  return `scrypt$${salt.toString('base64')}$${key.toString('base64')}`;
}

async function verifyPassword(password, stored) {
  const [algorithm, salt, key] = String(stored).split('$');
  if (algorithm !== 'scrypt' || !salt || !key) return false;
  const expected = Buffer.from(key, 'base64');
  const actual = await scrypt(password, Buffer.from(salt, 'base64'), expected.length);
  return crypto.timingSafeEqual(actual, expected);
}

// Used when the email is unknown, so that response timing does not reveal which emails exist.
let dummyHash;
async function verifyAgainstDummy(password) {
  dummyHash ??= await hashPassword('dummy-password-value-for-timing');
  await verifyPassword(password, dummyHash);
}

module.exports = { hashPassword, verifyPassword, verifyAgainstDummy };

