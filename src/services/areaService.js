import { AREA_ZONES_DATA } from '../data/mockData';

export const areaService = {
  // GET /api/area/analysis
  async getAreaAnalysis(query = "") {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          ok: true,
          data: {
            currentArea: "Salt Lake, Sector V",
            totalRegionalTests: 848,
            topIsp: "Jio Fiber",
            confidence: "High",
            zones: AREA_ZONES_DATA
          }
        });
      }, 300);
    });
  }
};
