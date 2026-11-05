const { z } = require('zod');
const { badRequest } = require('./errors');

// Validates data against a schema; throws a 400 ApiError with a readable message.
function parse(schema, data) {
  const result = schema.safeParse(data ?? {});
  if (!result.success) {
    const message = result.error.issues.map((i) => `${i.path.join('.') || 'body'}: ${i.message}`).join('; ');
    throw badRequest(message);
  }
  return result.data;
}

const dateTime = z.string().datetime({ offset: true }).optional();

const email = z.string().trim().toLowerCase().pipe(z.string().email().max(255));
const password = z.string().min(6).max(200);
const username = z.string().trim().min(2).max(100);
const role = z.enum(['student', 'teacher', 'admin']);
const difficulty = z.enum(['beginner', 'intermediate', 'advanced']);

const numParam = (name) => z.object({ [name]: z.coerce.number().int().min(1) });

module.exports = { parse, dateTime, email, password, username, role, difficulty, numParam, z };

