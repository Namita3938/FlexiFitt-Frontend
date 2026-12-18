import apiClient from './api';

const rows = (result, key) => Array.isArray(result) ? result : (result?.[key] || []);
const normalize = (plan) => ({
  ...plan,
  id: plan._id,
  period: plan.type || `${plan.durationDays} days`,
  featured: Boolean(plan.isPopular),
  features: plan.perks || [],
  badge: plan.isPopular ? 'Popular' : '',
  limitations: [],
});
const payload = (data) => {
  const period = String(data.period || 'month').toLowerCase();
  const knownPeriods = { month: ['Monthly', 30], monthly: ['Monthly', 30], quarter: ['Quarterly', 90], quarterly: ['Quarterly', 90], 'half-year': ['Half-Yearly', 180], annual: ['Annual', 365], year: ['Annual', 365] };
  const [type, durationDays] = knownPeriods[period] || ['Custom', Number(data.durationDays) || 30];
  const perks = Array.isArray(data.features) ? data.features : String(data.features || '').split('\n').filter(Boolean);
  return { name: data.name, description: data.description, price: Number(data.price), type, durationDays, perks, isPopular: Boolean(data.featured) };
};

export const membershipService = {
  async getAllPlans(params = {}) {
    return rows(await apiClient.get('/membership-plans', { params }), 'plans').map(normalize);
  },
  async getPlanById(id) { return normalize(await apiClient.get(`/membership-plans/${id}`)); },
  createPlan: (data) => apiClient.post('/membership-plans', payload(data)),
  updatePlan: (id, data) => apiClient.put(`/membership-plans/${id}`, payload(data)),
  deletePlan: (id) => apiClient.delete(`/membership-plans/${id}`),
};

export default membershipService;
