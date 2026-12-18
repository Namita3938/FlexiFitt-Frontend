import api from './api';

const adminService = {
  getSettings: async () => {
    const response = await api.get('/admin/settings');
    return response;
  },

  updateSettings: async (data) => {
    const response = await api.post('/admin/settings', data);
    return response;
  },
};

export default adminService;