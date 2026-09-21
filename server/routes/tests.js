/**
 * GET  /api/tests       — Returns full test history (sorted newest-first)
 * GET  /api/tests/:id   — Returns a single test by ID
 * POST /api/tests       — Simulates a new speed test, saves and returns the result
 */

const express = require('express');
const router = express.Router();
const { store } = require('../data/seed');
const { v4: uuidv4 } = require('uuid');

// ─── Helpers ─────────────────────────────────────────────────────────────

function computeHealthScore({ download, upload, ping, jitter, packetLoss }) {
  let score = 100;
  // Download: penalise below 50 Mbps
  if (download < 25) score -= 20;
  else if (download < 50) score -= 10;
  // Upload: penalise below 10 Mbps
  if (upload < 5) score -= 15;
  else if (upload < 15) score -= 5;
  // Ping: penalise high latency
  if (ping > 100) score -= 20;
  else if (ping > 50) score -= 10;
  else if (ping > 30) score -= 5;
  // Jitter
  if (jitter > 10) score -= 10;
  else if (jitter > 5) score -= 5;
  // Packet loss
  score -= Math.round(packetLoss * 5);
  return Math.max(0, Math.min(100, score));
}

function classifyStatus(score) {
  if (score >= 90) return 'Excellent';
  if (score >= 75) return 'Good';
  if (score >= 55) return 'Fair';
  return 'Poor';
}

// ─── GET /api/tests ──────────────────────────────────────────────────────

router.get('/', (req, res, next) => {
  try {
    const sorted = [...store.tests].sort((a, b) => new Date(b.date) - new Date(a.date));
    res.json({ ok: true, count: sorted.length, data: sorted });
  } catch (err) {
    next(err);
  }
});

// ─── GET /api/tests/:id ───────────────────────────────────────────────────

router.get('/:id', (req, res, next) => {
  try {
    const test = store.tests.find((t) => t.id === req.params.id);
    if (!test) {
      const err = new Error(`Test with id "${req.params.id}" not found.`);
      err.status = 404;
      return next(err);
    }
    res.json({ ok: true, data: test });
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/tests — Run a new speed test ───────────────────────────────

router.post('/', async (req, res, next) => {
  try {
    // Simulate real-world test variance around the baseline
    const baseline = {
      download: store.networkState.latestTest.download,
      upload: store.networkState.latestTest.upload,
      ping: store.networkState.latestTest.ping
    };

    const jitter = (v, spread) => +(v + (Math.random() * spread * 2 - spread)).toFixed(1);

    const download = Math.max(10, jitter(baseline.download, 8));
    const upload = Math.max(2, jitter(baseline.upload, 4));
    const ping = Math.max(5, Math.round(jitter(baseline.ping, 5)));
    const jitterMs = +Math.max(0.5, (Math.random() * 5)).toFixed(1);
    const packetLoss = +Math.max(0, (Math.random() * 3)).toFixed(1);
    const signalStrength = store.networkState.signalStrength;
    const healthScore = computeHealthScore({ download, upload, ping, jitter: jitterMs, packetLoss });
    const status = classifyStatus(healthScore);

    const newTest = {
      id: `test-${uuidv4()}`,
      date: new Date().toISOString(),
      isp: store.networkState.isp,
      connection: store.networkState.connectionType,
      server: store.networkState.server,
      download,
      upload,
      ping,
      jitter: jitterMs,
      packetLoss,
      signalStrength,
      healthScore,
      score: healthScore,
      status,
      location: req.body?.location || 'Unknown'
    };

    // Prepend to history store
    store.tests.unshift(newTest);

    // Update the network current state
    store.networkState.latestTest = {
      ...newTest,
      id: newTest.id,
      timestamp: newTest.date,
      trend: {
        download: +(((download - baseline.download) / baseline.download) * 100).toFixed(1),
        upload: +(((upload - baseline.upload) / baseline.upload) * 100).toFixed(1),
        ping: +(((ping - baseline.ping) / baseline.ping) * 100).toFixed(1),
        packetLoss: 0
      }
    };

    res.status(201).json({ ok: true, data: newTest });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
