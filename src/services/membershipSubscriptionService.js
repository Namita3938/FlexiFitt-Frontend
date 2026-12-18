import apiClient from './api';

export const membershipSubscriptionService = {
  async getAll(params = {}) {
    const response = await apiClient.get('/memberships', { params });
    return response?.memberships || response?.data?.memberships || [];
  },

  async createSubscription(data) {
    return apiClient.post('/memberships', {
      memberId: data.memberId,
      planId: data.planId,
      branchId: data.branchId,
      startDate: data.startDate,
      autoRenew: data.autoRenew ?? false,
    });
  },
};

export default membershipSubscriptionService;