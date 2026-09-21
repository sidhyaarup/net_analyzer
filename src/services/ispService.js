import { apiRequest } from './apiService';

export const ispService = {
  // GET /api/isps/compare?sort=score|avgDownload|avgPing
  async getIspComparison(filters = {}) {
    const { sort = 'score' } = filters;
    return apiRequest(`/isps/compare?sort=${sort}`);
  }
};
