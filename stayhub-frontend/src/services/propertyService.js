import api from './api';

const propertyService = {
  getAll: async () => {
    const response = await api.get('/api/properties');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/api/properties/${id}`);
    return response.data;
  },

  create: async (propertyData) => {
    const response = await api.post('/api/properties', propertyData);
    return response.data;
  },

  update: async (id, propertyData) => {
    const response = await api.put(`/api/properties/${id}`, propertyData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/api/properties/${id}`);
    return response.data;
  }
};

export default propertyService;
