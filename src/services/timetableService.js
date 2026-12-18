import apiClient from './api';

const rows = (result) => Array.isArray(result) ? result : (result?.slots || []);
const categoryFilters = {
  'High Intensity': ['HIIT'],
  Strength: ['Strength'],
  Pilates: ['Pilates'],
  'Mind & Body': ['Yoga', 'Pilates'],
  'Combat & Cardio': ['Boxing', 'Cardio', 'Cycling'],
  Cycling: ['Cycling'],
};

const normalize = (slot) => {
  const date = new Date(`${slot.date}T00:00:00`);
  const durationMinutes = slot.classId?.durationMinutes || 0;
  const [hour, minute] = String(slot.startTime || '').split(':').map(Number);
  const end = Number.isFinite(hour) ? `${String((hour + Math.floor((minute + durationMinutes) / 60)) % 24).padStart(2, '0')}:${String((minute + durationMinutes) % 60).padStart(2, '0')}` : '';
  return {
    ...slot,
    id: slot._id,
    title: slot.classId?.name || '',
    category: slot.classId?.category || '',
    description: slot.classId?.description || '',
    image: slot.classId?.imageUrl || '',
    intensity: slot.classId?.difficulty || '',
    duration: durationMinutes ? `${durationMinutes} mins` : '',
    calories: slot.classId?.caloriesBurnEstimate ? `${slot.classId.caloriesBurnEstimate} kcal` : '',
    trainer: slot.trainerId?.userId?.name || '',
    branch: slot.branchId?.name || '',
    day: Number.isNaN(date.getTime()) ? slot.date : date.toLocaleDateString('en-US', { weekday: 'long' }),
    time: `${slot.startTime || ''}${end ? ` - ${end}` : ''}`,
    booked: Number(slot.bookedCount) || 0,
    capacity: Number(slot.capacity) || 0,
    room: slot.room || '',
  };
};

export const timetableService = {
  async getAllSlots({ day = 'All', category = 'All', branch = 'All' } = {}) {
    let slots = rows(await apiClient.get('/timetable', { params: { limit: 100 } })).map(normalize);

    if (day !== 'All') slots = slots.filter((slot) => slot.day === day);

    if (category !== 'All') {
      const allowed = categoryFilters[category] || [category];
      slots = slots.filter((slot) => allowed.includes(slot.category));
    }

    if (branch !== 'All') slots = slots.filter((slot) => slot.branch === branch);

    return slots;
  },

  async createSlot(data) {
    return apiClient.post('/timetable', data);
  },

  async updateSlot(id, data) {
    return apiClient.put(`/timetable/${id}`, data);
  },
};

export default timetableService;
