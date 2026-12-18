import {apiClient} from '../services/api';
import React, { useState, useEffect } from 'react';
import {
  CalendarCheck2,
  Search,
  Plus,
  CheckCircle,
  XCircle,
  Clock,
  Filter,
} from 'lucide-react';
import bookingService from '../services/bookingService';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import EmptyState from '../components/common/EmptyState';
import { useToast } from '../hooks/useToast';
import { isValidEmail } from '../utils/validators';

export const BookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [members, setMembers] = useState([]);
  const [timetableSlots, setTimetableSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [form, setForm] = useState({
    memberId: '',
    timetableId: '',
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  useEffect(() => {
    loadBookings();
    loadMembers();
    loadTimetableSlots();
  }, [search, statusFilter]);

  const loadMembers = async () => {
  try {
    const response = await apiClient.get('/members');
    setMembers(response?.members || []);
  } catch (error) {
    console.error('Failed to load members:', error);
  }
};

const loadTimetableSlots = async () => {
  try {
    const response = await apiClient.get('/timetable');
    setTimetableSlots(response?.slots || []);
  } catch (error) {
    console.error('Failed to load timetable slots:', error);
  }
};
  const loadBookings = async () => {
  try {
    const params = {};

    if (statusFilter !== 'All') {
      params.status = statusFilter.toLowerCase();
    }

    const data = await bookingService.getAllBookings(params);

    const filteredData = data.filter((b) => {
      const memberName = b.memberId?.userId?.name || '';
      const memberEmail = b.memberId?.userId?.email || '';
      const className = b.timetableId?.classId?.name || '';
      const trainerName = b.timetableId?.trainerId?.userId?.name || '';

      const searchText = search.toLowerCase();

      return (
        memberName.toLowerCase().includes(searchText) ||
        memberEmail.toLowerCase().includes(searchText) ||
        className.toLowerCase().includes(searchText) ||
        trainerName.toLowerCase().includes(searchText)
      );
    });

    setBookings(filteredData);
  } catch (error) {
    console.error('Failed to load bookings:', error);
    toast.error('Failed to load bookings.');
  }
};

  const handleStatusChange = async (id, newStatus) => {
    try {
      await bookingService.updateBookingStatus(id, newStatus);
      toast.success(`Booking ${id} marked as ${newStatus}.`);
      loadBookings();
    } catch {
      toast.error('Failed to update booking status.');
    }
  };

  const handleSaveBooking = async (e) => {
  e.preventDefault();

  if (!form.memberId || !form.timetableId) {
    toast.error('Please select a member and class slot.');
    return;
  }

  setSaving(true);

  try {
    await bookingService.createBooking(form);
    toast.success('Booking confirmed successfully!');
    setIsModalOpen(false);

    setForm({
      memberId: '',
      timetableId: '',
    });

    loadBookings();
  } catch (error) {
    toast.error(error?.message || 'Failed to create booking.');
  } finally {
    setSaving(false);
  }
};

  const getStatusBadge = (status) => {
  switch (String(status).toLowerCase()) {
    case 'confirmed':
      return <Badge variant="primary" size="sm">Confirmed</Badge>;
    case 'completed':
      return <Badge variant="success" size="sm">Completed</Badge>;
    case 'cancelled':
      return <Badge variant="danger" size="sm">Cancelled</Badge>;
    default:
      return <Badge variant="neutral" size="sm">{status}</Badge>;
  }
};

  return (
    <div className="booking-management-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Class Reservations & Bookings</h1>
          <p className="admin-page-subtitle">
            Track member attendance reservations, check-in statuses, and waitlist allocations.
          </p>
        </div>
        <Button variant="primary" size="md" icon={Plus} onClick={() => setIsModalOpen(true)}>
          Manual Reservation
        </Button>
      </div>

      <div className="admin-toolbar" style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-lg)' }}>
        <div className="admin-toolbar-search">
          <Search size={16} className="admin-search-icon" />
          <input
            type="text"
            placeholder="Search by member, class, or coach..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="admin-search-input"
          />
        </div>

        <div className="admin-toolbar-filters">
          <select
            className="select-field"
            style={{ width: 'auto' }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Booking Statuses</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {bookings.length === 0 ? (
        <EmptyState
          icon={CalendarCheck2}
          title="No Bookings Found"
          description="No class bookings match the filter criteria."
          actionLabel="Add Reservation"
          onAction={() => setIsModalOpen(true)}
        />
      ) : (
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Member Name & Email</th>
                <th>Reserved Class</th>
                <th>Coach</th>
                <th>Branch</th>
                <th>Date & Time Window</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td>
                    <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.8125rem' }}>
                      {b._id}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>
  {b.memberId?.userId?.name || 'Unknown Member'}
</span>
<span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
  {b.memberId?.userId?.email || 'No Email'}
</span>
                  </td>
                  <td>
                    <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{b.timetableId?.classId?.name || 'Unknown Class'}</span>
                  </td>
                  <td style={{ fontSize: '0.8125rem' }}>
  {b.timetableId?.trainerId?.userId?.name || 'Unknown Trainer'}
</td>
                  <td style={{ fontSize: '0.8125rem' }}>
  {b.timetableId?.branchId?.name || 'Unknown Branch'}
</td>
                  <td>
                    <span style={{ fontWeight: 600, display: 'block', fontSize: '0.8125rem' }}>{b.timetableId?.date || 'N/A'}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{b.timetableId?.startTime && b.timetableId?.endTime?`${b.timetableId.startTime}-${b.timetableId.endTime}` : 'N/A'}</span>
                  </td>
                  <td>{getStatusBadge(b.status)}</td>
                  <td>
                    <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                      {b.status !== 'Completed' && (
                        <button
                          type="button"
                          className="table-action-btn"
                          onClick={() => handleStatusChange(b._id, 'Completed')}
                          title="Mark Checked In / Completed"
                        >
                          <CheckCircle size={14} color="var(--color-secondary)" />
                        </button>
                      )}
                      {b.status !== 'Cancelled' && (
                        <button
                          type="button"
                          className="table-action-btn delete"
                          onClick={() => handleStatusChange(b._id, 'Cancelled')}
                          title="Cancel Reservation"
                        >
                          <XCircle size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Manual Booking Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create Manual Reservation"
        subtitle="Book a walk-in member into an active studio class."
      >
        <form onSubmit={handleSaveBooking}>
          <div className="input-group">
  <label className="input-label">Select Member</label>
  <select
    className="select-field"
    value={form.memberId}
    onChange={(e) =>
      setForm({ ...form, memberId: e.target.value })
    }
    required
  >
    <option value="">Choose Member</option>

    {members.map((member) => (
      <option key={member._id} value={member._id}>
        {member.userId?.name || 'Unknown Member'} - {member.memberCode}
      </option>
    ))}
  </select>
</div>

<div className="input-group">
  <label className="input-label">Select Class Slot</label>
  <select
    className="select-field"
    value={form.timetableId}
    onChange={(e) =>
      setForm({ ...form, timetableId: e.target.value })
    }
    required
  >
    <option value="">Choose Class Slot</option>

    {timetableSlots
      .filter((slot) => slot.status === 'scheduled')
      .map((slot) => (
        <option key={slot._id} value={slot._id}>
          {slot.classId?.name} - {slot.date} - {slot.startTime} to {slot.endTime}
        </option>
      ))}
  </select>
</div>
<div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
  <Button
    variant="outline"
    size="md"
    onClick={() => setIsModalOpen(false)}
  >
    Cancel
  </Button>

  <Button
    type="submit"
    variant="primary"
    size="md"
    loading={saving}
  >
    Confirm Booking
  </Button>
</div>
          
        </form>
      </Modal>
    </div>
  );
};

export default BookingManagement;

