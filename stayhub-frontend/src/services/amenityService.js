import api from './api';

const amenityService = {
  getAll: async () => {
    const response = await api.get('/api/amenities');
    return response.data;
  },

  create: async (amenityData) => {
    const response = await api.post('/api/amenities', amenityData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/api/amenities/${id}`);
    return response.data;
  }
};

export default amenityService;
