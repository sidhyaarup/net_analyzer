/**
 * GET /api/isps/compare — Returns ISP comparison data with optional sort
 */

const express = require('express');
const router = express.Router();
const { store } = require('../data/seed');

// GET /api/isps/compare?sort=score|download|ping|upload
router.get('/compare', (req, res, next) => {
  try {
    const { sort = 'score' } = req.query;

    const validSorts = ['score', 'avgDownload', 'avgUpload', 'avgPing', 'stabilityScore'];
    const sortKey = validSorts.includes(sort) ? sort : 'score';

    const sorted = [...store.isps].sort((a, b) => {
      // For ping: lower is better
      if (sortKey === 'avgPing') return a[sortKey] - b[sortKey];
      return b[sortKey] - a[sortKey];
    });

    res.json({ ok: true, count: sorted.length, data: sorted });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
