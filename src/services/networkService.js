import { apiRequest } from './apiService';

export const networkService = {
  // GET /api/network/current
  async getCurrentNetwork() {
    return apiRequest('/network/current');
  },

  // GET /api/tests
  async getTestHistory() {
    return apiRequest('/tests');
  },

  // GET /api/tests/:id
  async getTestById(id) {
    return apiRequest(`/tests/${id}`);
  },

  // GET /api/network/history?range=7d|30d|90d
  async getTrendSeries(range = '7d') {
    return apiRequest(`/network/history?range=${range}`);
  },

  // POST /api/tests — Runs a new speed test and returns the result
  async runSpeedTest(onProgress) {
    // Simulate the multi-stage progress animation on the client side
    // while the real test result is computed by the backend.
    const stages = [
      { stage: 'connecting', message: 'Connecting to test server...', progress: 10, ping: 0, download: 0, upload: 0 },
      { stage: 'server', message: 'Finding optimal test server (Mumbai #4)...', progress: 25, ping: 19, download: 0, upload: 0 },
      { stage: 'latency', message: 'Testing latency & jitter...', progress: 40, ping: 19, jitter: 3.1, download: 0, upload: 0 },
      { stage: 'download', message: 'Testing download performance...', progress: 65, ping: 19, jitter: 3.1, download: 84.2, upload: 0 },
      { stage: 'upload', message: 'Testing upload performance...', progress: 85, ping: 19, jitter: 3.1, download: 84.2, upload: 28.6 },
      { stage: 'analyzing', message: 'Analyzing stability & packet loss...', progress: 95, ping: 19, jitter: 3.1, download: 82.4, upload: 28.1, packetLoss: 1.0 }
    ];

    // Fire off the real HTTP request immediately (runs in parallel with animation)
    const testPromise = apiRequest('/tests', { method: 'POST', body: JSON.stringify({}) });

    for (let i = 0; i < stages.length; i++) {
      if (onProgress) onProgress(stages[i]);
      await new Promise((r) => setTimeout(r, 600));
    }

    // Wait for the real backend result
    const result = await testPromise;

    if (onProgress) {
      onProgress({
        stage: 'complete',
        message: 'Finalizing network analysis...',
        progress: 100,
        ping: result.data.ping,
        jitter: result.data.jitter,
        download: result.data.download,
        upload: result.data.upload,
        packetLoss: result.data.packetLoss,
        healthScore: result.data.healthScore
      });
    }

    return result;
  }
};
