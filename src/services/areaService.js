import { apiRequest } from './apiService';

export const areaService = {
  // GET /api/area/analysis?q=<query>
  async getAreaAnalysis(query = '') {
    const qs = query ? `?q=${encodeURIComponent(query)}` : '';
    return apiRequest(`/area/analysis${qs}`);
  }
};
