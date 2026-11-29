const API_BASE = 'http://localhost:3001/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
}

export const api = {
  getFeed: () => request('/feed'),
  swipe: (profileId, action) => request('/swipe', {
    method: 'POST',
    body: JSON.stringify({ profileId, action }),
  }),
  getMatches: () => request('/matches'),
};