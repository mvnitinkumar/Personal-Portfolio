const TOKEN_KEY = 'nitin_portfolio_token';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function apiRequest(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`/api${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

export const api = {
  health: () => apiRequest('/health'),
  login: (username, password) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  signup: (username, email, fullName, password) =>
    apiRequest('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ username, email, fullName, password }),
    }),
  forgotPassword: (username, email) =>
    apiRequest('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ username, email }),
    }),
  resetPassword: (username, resetCode, newPassword) =>
    apiRequest('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ username, resetCode, newPassword }),
    }),
  getMe: () => apiRequest('/auth/me'),
  getPortfolio: () => apiRequest('/portfolio'),
  getMessages: () => apiRequest('/contact'),
  sendMessage: (payload) =>
    apiRequest('/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
