/**
 * LifeHub 2.0 Frontend API Service
 * Handles unified communication between React and Backend (Express / Flask / Render)
 */

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL 
  ? import.meta.env.VITE_API_BASE_URL.replace(/\/$/, '') 
  : '';

export async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  return response.json();
}

export const apiService = {
  getHealth: () => request('/api/status'),
  chatWithAI: (message, contextSummary) => request('/api/ai/chat', {
    method: 'POST',
    body: JSON.stringify({ message, contextSummary }),
  }),
  clarifyGoal: (goalText, category, userContext) => request('/api/ai/clarify-goal', {
    method: 'POST',
    body: JSON.stringify({ goalText, category, userContext }),
  }),
  planGoal: (payload) => request('/api/ai/plan-goal', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),
};
