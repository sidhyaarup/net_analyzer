// Base API client simulation matching FastAPI backend endpoint structure

const MOCK_DELAY_MS = 300;

export async function apiRequest(endpoint, options = {}) {
  // In production with FastAPI:
  // const response = await fetch(`/api${endpoint}`, options);
  // return await response.json();

  // Simulated REST API call:
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ status: 200, ok: true });
    }, MOCK_DELAY_MS);
  });
}
