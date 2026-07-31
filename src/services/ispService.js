import { ISP_COMPARISON_DATA } from '../data/mockData';

export const ispService = {
  // GET /api/isps/compare
  async getIspComparison(filters = {}) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ ok: true, data: ISP_COMPARISON_DATA });
      }, 300);
    });
  }
};
