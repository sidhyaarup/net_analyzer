import { INITIAL_NETWORK_STATE, HISTORICAL_TESTS, TREND_SERIES_DATA } from '../data/mockData';

export const networkService = {
  // GET /api/network/current
  async getCurrentNetwork() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ ok: true, data: INITIAL_NETWORK_STATE });
      }, 250);
    });
  },

  // GET /api/tests
  async getTestHistory() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ ok: true, data: HISTORICAL_TESTS });
      }, 300);
    });
  },

  // GET /api/tests/:id
  async getTestById(id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const found = HISTORICAL_TESTS.find((t) => t.id === id) || HISTORICAL_TESTS[0];
        resolve({ ok: true, data: found });
      }, 200);
    });
  },

  // GET /api/network/history
  async getTrendSeries(range = "7d") {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ ok: true, data: TREND_SERIES_DATA });
      }, 250);
    });
  },

  // Simulated live test runner: POST /api/tests
  async runSpeedTest(onProgress) {
    const stages = [
      { stage: 'connecting', message: 'Connecting to test server...', progress: 10, ping: 0, download: 0, upload: 0 },
      { stage: 'server', message: 'Finding optimal test server (Mumbai #4)...', progress: 25, ping: 19, download: 0, upload: 0 },
      { stage: 'latency', message: 'Testing latency & jitter...', progress: 40, ping: 19, jitter: 3.1, download: 0, upload: 0 },
      { stage: 'download', message: 'Testing download performance...', progress: 65, ping: 19, jitter: 3.1, download: 84.2, upload: 0 },
      { stage: 'upload', message: 'Testing upload performance...', progress: 85, ping: 19, jitter: 3.1, download: 84.2, upload: 28.6 },
      { stage: 'analyzing', message: 'Analyzing stability & packet loss...', progress: 95, ping: 19, jitter: 3.1, download: 82.4, upload: 28.1, packetLoss: 1.0 },
      { stage: 'complete', message: 'Finalizing network analysis...', progress: 100, ping: 19, jitter: 3.2, download: 82.4, upload: 28.1, packetLoss: 1.0, healthScore: 91 }
    ];

    for (let i = 0; i < stages.length; i++) {
      if (onProgress) onProgress(stages[i]);
      await new Promise((r) => setTimeout(r, 600));
    }

    const newTest = {
      id: `test-${Date.now()}`,
      timestamp: new Date().toISOString(),
      download: 82.4,
      upload: 28.1,
      ping: 19,
      jitter: 3.2,
      packetLoss: 1.0,
      signalStrength: -58,
      healthScore: 91,
      isp: "Jio Fiber",
      connection: "Wi-Fi 6 (5GHz)",
      server: "Mumbai (Jio Server #4)",
      status: "Excellent"
    };

    return { ok: true, data: newTest };
  }
};
