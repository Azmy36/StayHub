import api from './api';

const reservationService = {
  create: async (reservationData) => {
    const response = await api.post('/api/reservations', reservationData);
    return response.data;
  },

  getMyReservations: async () => {
    const response = await api.get('/api/reservations/my');
    return response.data;
  },

  getHostReservations: async () => {
    const response = await api.get('/api/reservations/host');
    return response.data;
  },

  updateStatus: async (id, status) => {
    const response = await api.patch(`/api/reservations/${id}/status`, { status });
    return response.data;
  },

  cancel: async (id) => {
    const response = await api.post(`/api/reservations/${id}/cancel`);
    return response.data;
  }
};

export default reservationService;
