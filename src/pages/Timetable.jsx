import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarDays,
  Clock,
  Flame,
  User,
  MapPin,
  Sparkles,
  CheckCircle,
  Search,
} from 'lucide-react';
import timetableService from '../services/timetableService';
import bookingService from '../services/bookingService';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import { useToast } from '../hooks/useToast';
import { useAuth } from '../hooks/useAuth';

export const Timetable = () => {
  const [classes, setClasses] = useState([]);
  const [activeDay, setActiveDay] = useState('All');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeBranch, setActiveBranch] = useState('All');
  const [selectedClass, setSelectedClass] = useState(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const daysOfWeek = ['All', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const categories = ['All', 'High Intensity', 'Strength', 'Pilates', 'Mind & Body', 'Combat & Cardio', 'Cycling'];

  useEffect(() => {
    loadClasses();
  }, [activeDay, activeCategory, activeBranch]);

  const loadClasses = async () => {
    try {
      const data = await timetableService.getAllSlots({
        day: activeDay,
        category: activeCategory,
        branch: activeBranch,
      });
      setClasses(data);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'The schedule could not be loaded.');
      setClasses([]);
    }
  };

  const handleOpenBooking = (cls) => {
    if (!isAuthenticated || user?.role !== 'Member') {
      toast.info('Sign in with a member account to reserve a class.');
      navigate('/login');
      return;
    }
    setSelectedClass(cls);
    setBookingModalOpen(true);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingLoading(true);
    try {
      await bookingService.createBooking({ timetableId: selectedClass?.id });
      setBookingLoading(false);
      setBookingModalOpen(false);
      toast.success(
        `Class booked! Your spot is confirmed for ${selectedClass?.title} on ${selectedClass?.day}.`
      );
      await loadClasses();
    } catch (error) {
      setBookingLoading(false);
      toast.error(error.response?.data?.message || error.message || 'Booking could not be completed. Please try again.');
    }
  };

  return (
    <div className="timetable-page">
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-primary badge-md page-hero-badge">
            <CalendarDays size={14} /> Weekly Schedule
          </span>
          <h1 className="page-hero-title">Studio Classes & Group Energy</h1>
          <p className="page-hero-desc">
            Reserve your spot up to 7 days in advance. Every class is led by an accredited coach with real-time biometric telemetry.
          </p>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: '5rem' }}>
        {/* Controls Toolbar */}
        <div className="timetable-controls-bar">
          <div className="days-tabs-wrapper">
            {daysOfWeek.map((day) => (
              <button
                key={day}
                type="button"
                className={`day-tab-btn ${activeDay === day ? 'active' : ''}`}
                onClick={() => setActiveDay(day)}
              >
                {day}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <select
              className="select-field"
              style={{ width: 'auto', minWidth: '160px' }}
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Formats' : c}
                </option>
              ))}
            </select>

            <select
              className="select-field"
              style={{ width: 'auto', minWidth: '180px' }}
              value={activeBranch}
              onChange={(e) => setActiveBranch(e.target.value)}
            >
              <option value="All">All Club Locations</option>
              <option value="Downtown Flagship">Downtown Flagship</option>
              <option value="Westside Athletic Hub">Westside Hub</option>
              <option value="Uptown Wellness & Spa">Uptown Wellness</option>
              <option value="Bayfront Performance">Bayfront Performance</option>
            </select>
          </div>
        </div>

        {/* Classes Grid */}
        <div className="timetable-grid">
          {classes.map((cls) => (
            <div key={cls.id} className="class-card">
              <div className="class-media">
                <img src={cls.image} alt={cls.title} />
              </div>
              <div className="class-info-col">
                <div className="class-meta-row">
                  <Badge variant="primary" size="sm">{cls.category}</Badge>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                    {cls.day} • {cls.time}
                  </span>
                </div>
                <h3 className="class-title">{cls.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', lineHeight: '1.5' }}>
                  {cls.description}
                </p>

                <div className="class-details-list">
                  <span className="class-details-item">
                    <Clock size={14} className="text-primary" /> {cls.duration}
                  </span>
                  <span className="class-details-item">
                    <Flame size={14} style={{ color: 'var(--status-warning)' }} /> {cls.calories}
                  </span>
                  <span className="class-details-item">
                    <User size={14} className="text-secondary" /> Coach {cls.trainer}
                  </span>
                  <span className="class-details-item">
                    <MapPin size={14} /> {cls.room}
                  </span>
                </div>

                <div className="class-card-footer">
                  <div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
                      {cls.capacity - cls.booked} slots remaining
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>
                      ({cls.booked} of {cls.capacity} booked)
                    </span>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleOpenBooking(cls)}
                    disabled={cls.capacity <= cls.booked}
                  >
                    {cls.capacity <= cls.booked ? 'Class Full' : 'Book Spot'}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Class Booking Modal */}
      <Modal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        title={`Confirm Spot: ${selectedClass?.title}`}
        subtitle={`${selectedClass?.day} at ${selectedClass?.time} • ${selectedClass?.room}`}
      >
        <form onSubmit={handleBookingSubmit}>
          <div className="card card-bordered card-p-sm" style={{ backgroundColor: 'var(--bg-secondary)', marginBottom: '1.25rem' }}>
            <p style={{ fontSize: '0.85rem', margin: '0 0 0.35rem 0' }}>
              <strong>Instructor:</strong> {selectedClass?.trainer}
            </p>
            <p style={{ fontSize: '0.85rem', margin: '0 0 0.35rem 0' }}>
              <strong>Club Branch:</strong> {selectedClass?.branch}
            </p>
            <p style={{ fontSize: '0.85rem', margin: 0 }}>
              <strong>Target Intensity:</strong> {selectedClass?.intensity} ({selectedClass?.calories})
            </p>
          </div>

          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Booking as <strong>{user?.name}</strong> ({user?.email})
          </p>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="outline" size="md" onClick={() => setBookingModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md" loading={bookingLoading}>
              Reserve My Spot
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Timetable;

