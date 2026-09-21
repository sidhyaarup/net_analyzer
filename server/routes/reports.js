/**
 * GET  /api/reports/summary — Returns an aggregated performance report
 * POST /api/reports/export  — Returns a full JSON export payload
 */

const express = require('express');
const router = express.Router();
const { store } = require('../data/seed');

// ─── GET /api/reports/summary ─────────────────────────────────────────────

router.get('/summary', (req, res, next) => {
  try {
    const tests = store.tests;

    if (tests.length === 0) {
      return res.json({
        ok: true,
        data: {
          message: 'No test data available yet.',
          totalTests: 0
        }
      });
    }

    const avg = (key) => {
      const vals = tests.map((t) => t[key]).filter((v) => v !== undefined && v !== null);
      return vals.length ? +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2) : null;
    };

    const best = tests.reduce((a, b) => ((a.score ?? 0) > (b.score ?? 0) ? a : b));
    const worst = tests.reduce((a, b) => ((a.score ?? 100) < (b.score ?? 100) ? a : b));

    const ispCounts = {};
    tests.forEach((t) => {
      ispCounts[t.isp] = (ispCounts[t.isp] || 0) + 1;
    });
    const topIsp = Object.entries(ispCounts).sort((a, b) => b[1] - a[1])[0]?.[0];

    const statusCounts = { Excellent: 0, Good: 0, Fair: 0, Poor: 0 };
    tests.forEach((t) => {
      if (statusCounts[t.status] !== undefined) statusCounts[t.status]++;
    });

    res.json({
      ok: true,
      data: {
        totalTests: tests.length,
        dateRange: {
          from: tests[tests.length - 1]?.date,
          to: tests[0]?.date
        },
        averages: {
          download: avg('download'),
          upload: avg('upload'),
          ping: avg('ping'),
          jitter: avg('jitter'),
          packetLoss: avg('packetLoss'),
          healthScore: avg('score')
        },
        bestTest: { id: best.id, score: best.score, date: best.date },
        worstTest: { id: worst.id, score: worst.score, date: worst.date },
        topIsp,
        ispUsage: ispCounts,
        statusBreakdown: statusCounts,
        generatedAt: new Date().toISOString()
      }
    });
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/reports/export ─────────────────────────────────────────────

router.post('/export', (req, res, next) => {
  try {
    const { format = 'json' } = req.body || {};

    const payload = {
      exportedAt: new Date().toISOString(),
      format,
      network: store.networkState,
      testHistory: store.tests,
      trendSeries: store.trendSeries,
      ispComparison: store.isps,
      recommendations: store.recommendations,
      homeAnalysis: {
        rooms: store.homeRooms,
        overallRecommendation: {
          topIsp: 'Airtel Xstream',
          score: 92,
          reason: 'Airtel demonstrates superior signal wall-penetration across distant rooms.'
        }
      },
      areaAnalysis: {
        currentArea: 'Salt Lake, Sector V',
        zones: store.areaZones
      }
    };

    res.json({ ok: true, data: payload });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
