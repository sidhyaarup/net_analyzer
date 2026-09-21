/**
 * GET /api/home/analysis — Returns per-room home signal analysis and overall recommendation
 */

const express = require('express');
const router = express.Router();
const { store } = require('../data/seed');

// GET /api/home/analysis
router.get('/analysis', (req, res, next) => {
  try {
    res.json({
      ok: true,
      data: {
        rooms: store.homeRooms,
        overallRecommendation: {
          topIsp: 'Airtel Xstream',
          score: 92,
          reason:
            'Airtel demonstrates superior signal wall-penetration across distant rooms (Master Bedroom & Balcony), providing 14% higher average house-wide stability.'
        }
      }
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
