/**
 * Base API client — makes real HTTP fetch calls to the Node.js backend.
 * All service modules use this as their single HTTP transport layer.
 */

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

/**
 * @param {string} endpoint  - e.g. '/network/current'
 * @param {RequestInit} options - fetch options (method, body, headers, etc.)
 * @returns {Promise<{ ok: boolean, data?: any, error?: string }>}
 */
export async function apiRequest(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;

  const defaultHeaders = {
    'Content-Type': 'application/json'
  };

  // Attach auth token if present in localStorage
  const token = localStorage.getItem('netsense_token');
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...(options.headers || {})
    }
  });

  const json = await response.json();

  if (!response.ok) {
    throw Object.assign(new Error(json.error || 'API Error'), {
      status: response.status,
      data: json
    });
  }

  return json;
}
