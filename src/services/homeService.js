import { apiRequest } from './apiService';

export const homeService = {
  // GET /api/home/analysis
  async getHomeAnalysis() {
    return apiRequest('/home/analysis');
  }
};
