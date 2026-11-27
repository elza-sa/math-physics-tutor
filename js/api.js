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

  // VPD exam tasks
  getExamTasks: (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '' && value !== 'all') params.set(key, value);
    });
    const qs = params.toString();
    return request('GET', `/exam-tasks${qs ? `?${qs}` : ''}`);
  },
  getExamTask: (id) => request('GET', `/exam-tasks/${q(id)}`),
  getExamTaskYears: () => request('GET', '/exam-tasks/years'),
  getExamTaskTopics: () => request('GET', '/exam-tasks/topics'),
  getExamTaskHints: (id) => request('GET', `/exam-tasks/${q(id)}/hints`),
  getExamTaskSolution: (id) => request('GET', `/exam-tasks/${q(id)}/solution`),
  submitExamTaskAttempt: (id, data) => request('POST', `/exam-tasks/${q(id)}/attempts`, data),
  getExamTaskProgress: () => request('GET', '/exam-tasks/progress'),
  getExamDocuments: () => request('GET', '/exam-tasks/documents'),
  createExamTask: (data) => request('POST', '/exam-tasks', data),
  updateExamTask: (id, data) => request('PUT', `/exam-tasks/${q(id)}`, data),
  setExamTaskStatus: (id, status) => request('PUT', `/exam-tasks/${q(id)}/status`, { status }),
  importExamTasks: (tasks) => request('POST', '/exam-tasks/import', { tasks }),

  // Admin & Instructor management
  getStudentAnalytics: () => request('GET', '/admin/students'),
  getUsers: () => request('GET', '/admin/users'),
  updateUser: (id, data) => request('PUT', `/admin/users/${id}`, data),
  recalibrateAI: () => request('POST', '/admin/ai/recalibrate'),
};

