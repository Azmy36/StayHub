import api from './api';

const hostProfileService = {
  getMyProfile: async () => {
    const response = await api.get('/api/host-profiles/my');
    return response.data;
  },

  createProfile: async (profileData) => {
    const response = await api.post('/api/host-profiles', profileData);
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put('/api/host-profiles', profileData);
    return response.data;
  }
};

export default hostProfileService;
