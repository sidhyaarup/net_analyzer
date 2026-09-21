/**
 * GET /api/area/analysis — Returns area/zone analysis with optional search query
 */

const express = require('express');
const router = express.Router();
const { store } = require('../data/seed');

// GET /api/area/analysis?q=<search>
router.get('/analysis', (req, res, next) => {
  try {
    const { q = '' } = req.query;

    let zones = store.areaZones;

    // Filter zones by name or ISP name if search query provided
    if (q.trim()) {
      const query = q.toLowerCase().trim();
      zones = zones.filter(
        (zone) =>
          zone.name.toLowerCase().includes(query) ||
          zone.topIsp.toLowerCase().includes(query) ||
          zone.isps.some((isp) => isp.name.toLowerCase().includes(query))
      );
    }

    const totalMeasurements = zones.reduce((acc, z) => acc + z.totalMeasurements, 0);

    res.json({
      ok: true,
      data: {
        currentArea: 'Salt Lake, Sector V',
        totalRegionalTests: totalMeasurements,
        topIsp: zones.length > 0 ? zones[0].topIsp : 'N/A',
        confidence: 'High',
        zones,
        query: q || null
      }
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
