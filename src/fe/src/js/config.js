// Base URL of the backend web server (reverse proxy or API server).
export const API_BASE = 'http://localhost:8081/api';

// false = send requests to API_BASE (Node.js + Express + PostgreSQL backend).
// Set to true for standalone browser mode simulated via mock-api.js (localStorage).
export const USE_MOCK = false;

export const DEFAULT_LANG = 'en';

