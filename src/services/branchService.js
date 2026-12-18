import apiClient from './api';

const rows = (result, key) => Array.isArray(result) ? result : (result?.[key] || []);
const normalize = (branch) => ({
  ...branch,
  id: branch._id,
  city: branch.address?.city || '',
  address: [branch.address?.street, branch.address?.city, branch.address?.state, branch.address?.zipCode].filter(Boolean).join(', '),
  manager: branch.managerId?.name || '',
  hours: branch.operatingHours?.mondayToFriday || '',
  amenities: branch.facilities || [],
  activeMembers: branch.activeMembers || 0,
  capacity: branch.capacity || 0,
});
const payload = (data) => ({
  name: data.name,
  code: data.code || data.name.toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-|-$/g, ''),
  address: typeof data.address === 'string'
    ? { street: data.address, city: data.city || '' }
    : data.address,
  phone: data.phone,
  email: data.email,
  facilities: data.amenities || [],
});

export const branchService = {
  async getAllBranches(params = {}) {
    return rows(await apiClient.get('/branches', { params }), 'branches').map(normalize);
  },
  async getBranchById(id) { return normalize(await apiClient.get(`/branches/${id}`)); },
  createBranch: (data) => apiClient.post('/branches', payload(data)),
  updateBranch: (id, data) => apiClient.put(`/branches/${id}`, payload(data)),
  deleteBranch: (id) => apiClient.delete(`/branches/${id}`),
};

export default branchService;
