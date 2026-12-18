
import apiClient from './api';


const rows = (result, key) => Array.isArray(result) ? result : (result?.[key] || []);

export const bookingService = {
  async getAllBookings(params = {}) {
    return rows(await apiClient.get('/bookings', { params }), 'bookings');
  },
  async createBooking(data) {
  if (!data?.memberId) {
    throw new Error('Please select a member.');
  }

  if (!data?.timetableId) {
    throw new Error('Please select a class slot.');
  }

  return apiClient.post('/bookings', {
    memberId: data.memberId,
    timetableId: data.timetableId,
  });
},
  async updateBookingStatus(id, status) {
    if (String(status).toLowerCase() !== 'cancelled') {
      throw new Error('The API supports cancelling a booking; it does not support setting this status.');
    }
    return apiClient.put(`/bookings/${id}/cancel`, { reason: 'Cancelled by administrator' });
  },
  cancelBooking(id) {
    return this.updateBookingStatus(id, 'cancelled');
  },
};

export default bookingService;
