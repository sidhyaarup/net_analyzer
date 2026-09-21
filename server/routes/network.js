/**
 * GET  /api/network/current  — Returns current network state + latest test metrics
 * GET  /api/network/history  — Returns trend series data (?range=7d|30d|90d)
 */

const express = require('express');
const router = express.Router();
const { store } = require('../data/seed');

// GET /api/network/current
router.get('/current', (req, res, next) => {
  try {
    res.json({ ok: true, data: store.networkState });
  } catch (err) {
    next(err);
  }
});

// GET /api/network/history?range=7d
router.get('/history', (req, res, next) => {
  try {
    const { range = '7d' } = req.query;

    // For 30d / 90d ranges, extrapolate by repeating the 7-day series
    let data = [...store.trendSeries];
    if (range === '30d') {
      // Extend dataset with slight random variation to simulate 30 days
      const extended = [];
      for (let week = 0; week < 4; week++) {
        store.trendSeries.forEach((pt, i) => {
          extended.push({
            time: `Day ${week * 7 + i + 1}`,
            download: +(pt.download + (Math.random() * 6 - 3)).toFixed(1),
            upload: +(pt.upload + (Math.random() * 4 - 2)).toFixed(1),
            ping: Math.max(10, Math.round(pt.ping + (Math.random() * 6 - 3))),
            packetLoss: +Math.max(0, pt.packetLoss + (Math.random() * 0.6 - 0.3)).toFixed(1),
            score: Math.min(100, Math.max(50, Math.round(pt.score + (Math.random() * 6 - 3))))
          });
        });
      }
      data = extended;
    } else if (range === '90d') {
      const extended = [];
      for (let week = 0; week < 13; week++) {
        store.trendSeries.forEach((pt, i) => {
          extended.push({
            time: `Day ${week * 7 + i + 1}`,
            download: +(pt.download + (Math.random() * 10 - 5)).toFixed(1),
            upload: +(pt.upload + (Math.random() * 6 - 3)).toFixed(1),
            ping: Math.max(10, Math.round(pt.ping + (Math.random() * 10 - 5))),
            packetLoss: +Math.max(0, pt.packetLoss + (Math.random() * 1 - 0.5)).toFixed(1),
            score: Math.min(100, Math.max(50, Math.round(pt.score + (Math.random() * 10 - 5))))
          });
        });
      }
      data = extended;
    }

    res.json({ ok: true, range, data });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
