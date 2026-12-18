import apiClient from './api';
import membershipSubscriptionService from './membershipSubscriptionService';

const rows = (result, key) => Array.isArray(result) ? result : (result?.[key] || []);
const normalize = (member) => ({
  ...member,
  id: member._id,
  name: member.userId?.name || '',
  email: member.userId?.email || '',
  phone: member.userId?.phone || '',
  branch: member.branchId?.name || '',
  plan: member.currentMembershipId?.planId?.name || '',
  status: member.status ? member.status[0].toUpperCase() + member.status.slice(1) : '',
  joinDate: member.createdAt,
  attendanceCount: member.stats?.totalCheckIns ?? 0,
});
async function resolveBranchId(data) {
  if (data.branchId) return data.branchId;
  if (!data.branch) throw new Error('Select an existing branch before creating this member profile.');
  const result = rows(await apiClient.get('/branches', { params: { search: data.branch, limit: 100 } }), 'branches');
  const branch = result.find((item) => item.name?.toLowerCase() === data.branch.toLowerCase());
  if (!branch) throw new Error('Select an existing branch before creating this member profile.');
  return branch._id;
}

export const memberService = {
  async getAllMembers(params = {}) {
    const apiParams=Object.fromEntries(
      Object.entries(params).filter(
        ([key,value]) => value && value  !== 'All'
      )
    );
    const result = rows(await apiClient.get('/members', { params:apiParams }), 'members').map(normalize);
    return result.filter((member) => {
      const statusMatches = !params.status || params.status === 'All' || member.status.toLowerCase() === params.status.toLowerCase();
      const planMatches = !params.plan || params.plan === 'All' || member.plan === params.plan;
      return statusMatches && planMatches;
    });
  },
  async getMemberById(id) { return normalize(await apiClient.get(`/members/${id}`)); },
  async createMember(data) {
  const branchId = await resolveBranchId(data);

  return apiClient.post('/auth/register', {
    name: data.name,
    email: data.email,
    password: data.password,
    phone: data.phone,
    branchId,
  });
},
  async updateMember(id, data) {
  const current = await apiClient.get(`/members/${id}`);

  const currentPlanName =
    current.currentMembershipId?.planId?.name || '';

  // Update user details
  if (current.userId?._id) {
    await apiClient.put(`/users/${current.userId._id}`, {
      name: data.name,
      email: data.email,
      phone: data.phone,
    });
  }

  // Update branch if changed
  const branchId =
    data.branchId ||
    current.branchId?._id ||
    current.branchId;

  const payload = {
    status: data.status?.toLowerCase(),
  };

  if (branchId) {
    payload.branchId = branchId;
  }

  await apiClient.put(`/members/${id}`, payload);

  // Change subscription only when plan is different
  if (data.plan && data.plan !== currentPlanName) {
    const response = await apiClient.get('/membership-plans');

    const plans = Array.isArray(response)
      ? response
      : response?.plans || response?.items || [];

    const selectedPlan = plans.find(
      (plan) => plan.name === data.plan && plan.isActive
    );

    if (!selectedPlan) {
      throw new Error('Selected membership plan not found.');
    }

    await membershipSubscriptionService.createSubscription({
      memberId: id,
      planId: selectedPlan._id,
      branchId,
      startDate: new Date().toISOString().split('T')[0],
      autoRenew: false,
    });
  }

  return normalize(await apiClient.get(`/members/${id}`));
},
  
  deleteMember: (id) => apiClient.delete(`/members/${id}`),
};

export default memberService;
