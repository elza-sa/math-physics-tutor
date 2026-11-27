import { API_BASE, USE_MOCK } from './config.js';

export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function request(method, path, body) {
  if (USE_MOCK) {
    const { handle } = await import('./mock-api.js');
    return handle(method, path, body);
  }
  const response = await fetch(API_BASE + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'include',
  });
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(response.status, data?.code ?? 'generic', data?.message ?? response.statusText);
  }
  return data;
}

const q = encodeURIComponent;

export const api = {
  // Authentication
  signUp: (data) => request('POST', '/auth/sign-up', data),
  signIn: (data) => request('POST', '/auth/sign-in', data),
  signOut: () => request('POST', '/auth/sign-out'),
  me: () => request('GET', '/auth/me').catch((error) => {
    if (error.status === 401) return null;
    throw error;
  }),
  forgotPassword: (email) => request('POST', '/auth/forgot-password', { email }),
  resetPassword: (data) => request('POST', '/auth/reset-password', data),

  // Curriculum & Topics
  getSubjects: () => request('GET', '/subjects'),
  getTopics: (subject) => request('GET', `/topics${subject ? `?subject=${q(subject)}` : ''}`),
  createTopic: (data) => request('POST', '/topics', data),
  updateTopic: (id, data) => request('PUT', `/topics/${id}`, data),
  deleteTopic: (id) => request('DELETE', `/topics/${id}`),

  // Exercises
  getExercises: (topicId, category) => {
    const params = new URLSearchParams();
    if (topicId) params.set('topic', topicId);
    if (category) params.set('category', category);
    const qs = params.toString();
    return request('GET', `/exercises${qs ? `?${qs}` : ''}`);
  },
  createExercise: (data) => request('POST', '/exercises', data),
  deleteExercise: (id) => request('DELETE', `/exercises/${id}`),
  solveExercise: (data) => request('POST', '/exercises/solve', data),

  // Assignments
  getAssignments: () => request('GET', '/assignments'),
  createAssignment: (data) => request('POST', '/assignments', data),
  completeAssignment: (id) => request('POST', `/assignments/${id}/complete`),
  deleteAssignment: (id) => request('DELETE', `/assignments/${id}`),

  // Student progress & recommendations
  getMyProgress: () => request('GET', '/me/progress'),
  getMyRecommendations: () => request('GET', '/me/recommendations'),

  // Simulation
  simulateKinematics: (data) => request('POST', '/simulation/simulate', data),

  // Formulas, AI Tutor & Billing
  getFormulas: () => request('GET', '/formulas'),
  askAiTutor: (data) => request('POST', '/ai/ask', data),
  getBillingStatus: () => request('GET', '/billing/status'),
  subscribePro: (data) => request('POST', '/billing/checkout', data),
  cancelPro: () => request('POST', '/billing/cancel'),

  // Admin & Instructor management
  getStudentAnalytics: () => request('GET', '/admin/students'),
  getUsers: () => request('GET', '/admin/users'),
  updateUser: (id, data) => request('PUT', `/admin/users/${id}`, data),
  recalibrateAI: () => request('POST', '/admin/ai/recalibrate'),
};

