import { HOME_ROOMS_DATA } from '../data/mockData';

export const homeService = {
  // GET /api/home/analysis
  async getHomeAnalysis() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          ok: true,
          data: {
            rooms: HOME_ROOMS_DATA,
            overallRecommendation: {
              topIsp: "Airtel Xstream",
              score: 92,
              reason: "Airtel demonstrates superior signal wall-penetration across distant rooms (Master Bedroom & Balcony), providing 14% higher average house-wide stability."
            }
          }
        });
      }, 300);
    });
  }
};
