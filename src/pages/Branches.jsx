import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  Search,
  Users,
  Check,
  Star,
  Sparkles,
} from 'lucide-react';
import branchService from '../services/branchService';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import { useToast } from '../hooks/useToast';
import { isValidEmail, isValidPhone } from '../utils/validators';

export const Branches = () => {
  const [branches, setBranches] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [isTourModalOpen, setIsTourModalOpen] = useState(false);
  const [tourForm, setTourForm] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '10:00 AM',
  });
  const [tourErrors, setTourErrors] = useState({});
  const [submittingTour, setSubmittingTour] = useState(false);
  const toast = useToast();

  useEffect(() => {
  let cancelled = false;

  const timer = setTimeout(async () => {
    try {
      const data = await branchService.getAllBranches({ search });

      if (!cancelled) {
        setBranches(data);
      }
    } catch (error) {
      if (!cancelled) {
        console.error('Failed to search branches:', error);
      }
    }
  }, 300);

  return () => {
    cancelled = true;
    clearTimeout(timer);
  };
}, [search]);

  const handleOpenTourModal = (branch) => {
    setSelectedBranch(branch);
    setIsTourModalOpen(true);
    setTourErrors({});
  };

  const handleTourSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!tourForm.name.trim()) errs.name = 'Full name is required';
    if (!isValidEmail(tourForm.email)) errs.email = 'Valid email is required';
    if (!isValidPhone(tourForm.phone)) errs.phone = 'Valid phone is required';
    if (!tourForm.preferredDate) errs.preferredDate = 'Date is required';

    if (Object.keys(errs).length > 0) {
      setTourErrors(errs);
      return;
    }

    setSubmittingTour(true);
    setTimeout(() => {
      setSubmittingTour(false);
      setIsTourModalOpen(false);
      toast.success(
        `Tour scheduled at ${selectedBranch?.name} for ${tourForm.preferredDate}! We sent a calendar invitation to ${tourForm.email}.`
      );
      setTourForm({ name: '', email: '', phone: '', preferredDate: '', preferredTime: '10:00 AM' });
    }, 600);
  };

  return (
    <div className="branches-page">
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-primary badge-md page-hero-badge">
            <MapPin size={14} /> Nationwide Athletic Centers
          </span>
          <h1 className="page-hero-title">Discover Your Local FlexiFit Club</h1>
          <p className="page-hero-desc">
            Explore our state-of-the-art facilities equipped with Olympic lifting platforms, recovery spas, and boutique workout lofts.
          </p>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: '5rem' }}>
        {/* Search & Filter Bar */}
        <div className="admin-toolbar" style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem 1.5rem', borderRadius: 'var(--radius-lg)', marginBottom: '2.5rem' }}>
          <div className="admin-toolbar-search" style={{ width: '100%', maxWidth: '420px' }}>
            <Search size={18} className="input-icon" />
            <input
              type="text"
              placeholder="Search by club name or city (e.g. New York, Chicago)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field with-icon"
            />
          </div>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Showing {branches.length} locations
          </span>
        </div>

        {/* Branches Grid */}
        <div className="branches-grid">
          {branches.map((branch) => (
            <div key={branch.id} className="branch-card">
              <div className="branch-card-media">
                <img src={branch.image} alt={branch.name} className="branch-card-img" />
                <div className="branch-rating-badge">
                  <Star size={13} fill="#EAB308" color="#EAB308" />
                  <span>{branch.rating} ({branch.reviewsCount} reviews)</span>
                </div>
              </div>
              <div className="branch-content">
                <h3 className="branch-name">{branch.name}</h3>
                <p className="branch-detail-row">
                  <MapPin size={16} />
                  <span>{branch.address}</span>
                </p>
                <p className="branch-detail-row">
                  <Clock size={16} />
                  <span>{branch.hours}</span>
                </p>
                <p className="branch-detail-row">
                  <Phone size={16} />
                  <span>{branch.phone}</span>
                </p>
                <p className="branch-detail-row">
                  <Users size={16} />
                  <span>Club Manager: <strong>{branch.manager}</strong></span>
                </p>

                <div className="branch-amenities-tags">
                  {branch.amenities.map((amenity, i) => (
                    <span key={i} className="badge badge-neutral badge-sm">
                      <Check size={11} color="var(--color-secondary)" />
                      {amenity}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full"
                    onClick={() => handleOpenTourModal(branch)}
                  >
                    Book Free Club Tour
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Book A Free Tour Modal */}
      <Modal
        isOpen={isTourModalOpen}
        onClose={() => setIsTourModalOpen(false)}
        title="Schedule VIP Club Tour"
        subtitle={`Complimentary 45-minute guided walkthrough of ${selectedBranch?.name}`}
      >
        <form onSubmit={handleTourSubmit}>
          <Input
            label="Full Name"
            name="name"
            required
            value={tourForm.name}
            onChange={(e) => setTourForm({ ...tourForm, name: e.target.value })}
            error={tourErrors.name}
            placeholder="e.g. Marcus Bradley"
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Email Address"
              name="email"
              type="email"
              required
              value={tourForm.email}
              onChange={(e) => setTourForm({ ...tourForm, email: e.target.value })}
              error={tourErrors.email}
              placeholder="marcus@example.com"
            />
            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              required
              value={tourForm.phone}
              onChange={(e) => setTourForm({ ...tourForm, phone: e.target.value })}
              error={tourErrors.phone}
              placeholder="+1 (555) 234-5678"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <Input
              label="Preferred Tour Date"
              name="preferredDate"
              type="date"
              required
              value={tourForm.preferredDate}
              onChange={(e) => setTourForm({ ...tourForm, preferredDate: e.target.value })}
              error={tourErrors.preferredDate}
            />
            <div className="input-group">
              <label className="input-label">Preferred Time Window</label>
              <select
                className="select-field"
                value={tourForm.preferredTime}
                onChange={(e) => setTourForm({ ...tourForm, preferredTime: e.target.value })}
              >
                <option value="09:00 AM">09:00 AM - Morning</option>
                <option value="12:00 PM">12:00 PM - Lunch Window</option>
                <option value="03:00 PM">03:00 PM - Afternoon</option>
                <option value="06:30 PM">06:30 PM - Evening</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <Button variant="outline" size="md" onClick={() => setIsTourModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md" loading={submittingTour}>
              Confirm My Free Tour
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Branches;

