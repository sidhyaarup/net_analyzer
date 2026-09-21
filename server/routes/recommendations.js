/**
 * GET /api/recommendations — Returns prioritized network recommendations list
 */

const express = require('express');
const router = express.Router();
const { store } = require('../data/seed');

// GET /api/recommendations?type=warning|positive|opportunity|info
router.get('/', (req, res, next) => {
  try {
    const { type } = req.query;

    let data = store.recommendations;
    if (type) {
      data = data.filter((r) => r.type === type);
    }

    // Priority order: warning > opportunity > info > positive
    const priority = { warning: 0, opportunity: 1, info: 2, positive: 3 };
    data = [...data].sort((a, b) => (priority[a.type] ?? 99) - (priority[b.type] ?? 99));

    res.json({ ok: true, count: data.length, data });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
