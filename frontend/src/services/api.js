export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

/**
 * Centralized API fetch wrapper.
 * - Automatically injects Bearer token.
 * - Throws a structured error on non-2xx responses.
 * - Guarantees the caller receives: { success, data } or throws { code, message }.
 */
export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('nexa_token');

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch (networkErr) {
    // Network-level failure (server unreachable, CORS, etc.)
    const err = new Error('Unable to reach the server. Please check your connection.');
    err.code = 'NETWORK_ERROR';
    throw err;
  }

  let body;
  try {
    body = await response.json();
  } catch {
    const err = new Error('The server returned an unexpected response.');
    err.code = 'PARSE_ERROR';
    throw err;
  }

  if (!response.ok) {
    // Structured API error
    const errObj = body?.error;
    const err = new Error(
      errObj?.message ||
        `Request failed with status ${response.status}`
    );
    err.code = errObj?.code || `HTTP_${response.status}`;
    err.status = response.status;
    err.fields = errObj?.fields || null;

    // Auto-clear token on 401 (only for general auth failures, never for chat PIN checks)
    const isChatLockEndpoint = endpoint.includes('/unlock') || endpoint.includes('/lock') || endpoint.includes('/forgot-pin');
    if (response.status === 401 && !isChatLockEndpoint) {
      localStorage.removeItem('nexa_token');
      localStorage.removeItem('nexa_user');
    }

    // Preserve custom error properties
    err.requiresOtp = errObj?.requiresOtp || false;
    err.attemptsLeft = errObj?.attemptsLeft !== undefined ? errObj.attemptsLeft : null;

    throw err;
  }

  return body; // { success: true, data: {...} }
}
