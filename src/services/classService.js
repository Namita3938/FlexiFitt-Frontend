import apiClient from './api';

const rows = (result, key) => Array.isArray(result) ? result : (result?.[key] || []);
const categoryMap = { 'High Intensity': 'HIIT', 'Mind & Body': 'Yoga', 'Combat & Cardio': 'Boxing', 'Functional Fitness': 'Other' };
const normalize = (item) => ({
  ...item,
  id: item._id,
  trainerId: item.defaultTrainerId?._id || item.defaultTrainerId || '',
  branchId: item.branchId?._id || item.branchId || '',
  title: item.name,
  trainer: item.defaultTrainerId?.name || item.defaultTrainerId?.userId?.name || '',
  branch: item.branchId?.name || '',
  duration: item.durationMinutes ? `${item.durationMinutes} mins` : '',
  calories: item.caloriesBurnEstimate ? `${item.caloriesBurnEstimate} kcal` : '',
  intensity: item.difficulty || '',
  date: item.date || '',
  startTime: item.startTime || '',
  endTime: item.endTime || '',
  room: item.room || '',
});
async function classPayload(data) {
  let branchId = data.branchId;
  if (!branchId && data.branch) {
    const branches = rows(await apiClient.get('/branches', { params: { search: data.branch, limit: 100 } }), 'branches');
    branchId = branches.find((item) => item.name?.toLowerCase() === data.branch.toLowerCase())?._id;
  }
  if (!branchId) throw new Error('Select an existing branch before saving this class.');
  const defaultTrainerId = data.defaultTrainerId || data.trainer || null;
  const category = categoryMap[data.category] || data.category;
  return {
    name: data.name || data.title,
    description: data.description || '',
    category,
    difficulty: data.difficulty || data.intensity || 'All Levels',
    durationMinutes: Number.parseInt(data.durationMinutes || data.duration, 10) || 45,
    capacity: Number(data.capacity) || 20,
    branchId,
    defaultTrainerId: defaultTrainerId || null,
  };
}

export const classService = {
  async getAllClasses(params = {}) {
    const query = { ...params };
    const selectedBranch = query.branch;
    if (query.branchId) query.branchId = query.branchId;
    else delete query.branchId;
    delete query.day;
    delete query.branch;
    if (query.category === 'All') delete query.category;
    else if (categoryMap[query.category]) query.category = categoryMap[query.category];
    let classes = rows(await apiClient.get('/classes', { params: query }), 'classes').map(normalize);
    if (selectedBranch && selectedBranch !== 'All') classes = classes.filter((item) => item.branch === selectedBranch);
    return classes;
  },
  async getClassById(id) { return normalize(await apiClient.get(`/classes/${id}`)); },
  async createClass(data) {
  return normalize(await apiClient.post('/classes', await classPayload(data)));
},
  async updateClass(id, data) { return normalize(await apiClient.put(`/classes/${id}`, await classPayload(data))); },
  deleteClass: (id) => apiClient.delete(`/classes/${id}`),
};

export default classService;
