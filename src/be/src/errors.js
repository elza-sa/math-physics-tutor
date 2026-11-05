// Error codes are part of the API contract (docs/openapi.yaml); the frontend translates them.
class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const badRequest = (message = 'Invalid request', code = 'generic') => new ApiError(400, code, message);
const unauthorized = () => new ApiError(401, 'unauthorized', 'Not signed in');
const forbidden = () => new ApiError(403, 'forbidden', 'Forbidden');
const notFound = (message = 'Not found') => new ApiError(404, 'not_found', message);

// PostgreSQL error codes
const isUniqueViolation = (error) => error?.code === '23505';
const isForeignKeyViolation = (error) => error?.code === '23503';

function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error instanceof ApiError) {
    return res.status(error.status).json({ code: error.code, message: error.message });
  }
  if (error.type === 'entity.parse.failed' || error.type === 'entity.too.large') {
    return res.status(error.status ?? 400).json({ code: 'generic', message: 'Invalid request body' });
  }
  console.error(error);
  return res.status(500).json({ code: 'generic', message: 'Internal server error' });
}

module.exports = {
  ApiError,
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  isUniqueViolation,
  isForeignKeyViolation,
  errorHandler,
};

