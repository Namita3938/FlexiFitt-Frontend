import React, { useState, useEffect } from 'react';
import {
  Star,
  Award,
  Users,
  Calendar,
  Sparkles,
  CheckCircle2,
  Filter,
} from 'lucide-react';
import trainerService from '../services/trainerService';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import { useToast } from '../hooks/useToast';
import { isValidEmail, isValidPhone } from '../utils/validators';

export const Trainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [consultForm, setConsultForm] = useState({
    name: '',
    email: '',
    phone: '',
    goal: 'Muscle Hypertrophy & Strength',
    date: '',
    time: '09:00 AM',
  });
  const [consultErrors, setConsultErrors] = useState({});
  const [booking, setBooking] = useState(false);
  const toast = useToast();

  const categories = ['All', 'Powerlifting', 'Yoga', 'HIIT', 'Pilates', 'Boxing', 'Nutrition'];

  useEffect(() => {
    loadTrainers();
  }, [activeCategory]);

  const loadTrainers = async () => {
    const data = await trainerService.getAllTrainers({
      search: activeCategory === 'All' ? '' : activeCategory,
    });
    setTrainers(data);
  };

  const handleOpenConsult = (trainer) => {
    setSelectedTrainer(trainer);
    setConsultModalOpen(true);
    setConsultErrors({});
  };

  const handleConsultSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!consultForm.name.trim()) errs.name = 'Name is required';
    if (!isValidEmail(consultForm.email)) errs.email = 'Valid email is required';
    if (!isValidPhone(consultForm.phone)) errs.phone = 'Valid phone is required';
    if (!consultForm.date) errs.date = 'Date is required';

    if (Object.keys(errs).length > 0) {
      setConsultErrors(errs);
      return;
    }

    setBooking(true);
    setTimeout(() => {
      setBooking(false);
      setConsultModalOpen(false);
      toast.success(
        `Consultation with ${selectedTrainer?.name} booked for ${consultForm.date} at ${consultForm.time}! We emailed your preparation guide to ${consultForm.email}.`
      );
      setConsultForm({ name: '', email: '', phone: '', goal: 'Muscle Hypertrophy & Strength', date: '', time: '09:00 AM' });
    }, 600);
  };

  return (
    <div className="trainers-page">
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-primary badge-md page-hero-badge">
            <Sparkles size={14} /> Certified Master Coaches
          </span>
          <h1 className="page-hero-title">World-Class Athletic Trainers</h1>
          <p className="page-hero-desc">
            Our coaches hold top CSCS, Olympic, and clinical nutrition credentials. Meet the mentors dedicated to accelerating your physical peak.
          </p>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: '5rem' }}>
        {/* Category Filter Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`btn btn-sm ${activeCategory === cat ? 'btn-primary' : 'btn-outline'}`}
              style={{ borderRadius: 'var(--radius-full)' }}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Trainers Grid */}
        <div className="trainers-grid">
          {trainers.map((tr) => (
            <div key={tr.id} className="trainer-card">
              <div className="trainer-card-media">
                <img src={tr.avatar} alt={tr.name} className="trainer-card-img" />
                <span className="trainer-branch-pill">{tr.branch}</span>
              </div>
              <div className="trainer-card-body">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <h3 className="trainer-name">{tr.name}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', fontWeight: 700 }}>
                    <Star size={14} fill="#EAB308" color="#EAB308" />
                    <span>{tr.rating}</span>
                  </div>
                </div>
                <span className="trainer-role">{tr.role}</span>
                <p className="trainer-bio">{tr.bio}</p>

                <div className="trainer-specialties-wrap">
                  {tr.specialties.map((spec, i) => (
                    <span key={i} className="badge badge-neutral badge-sm">
                      {spec}
                    </span>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.85rem', marginTop: 'auto' }}>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                    <strong>Credentials:</strong> {tr.certifications.join(' • ')}
                  </p>
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={() => handleOpenConsult(tr)}
                  >
                    Book 1-on-1 Consultation
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trainer Consultation Modal */}
      <Modal
        isOpen={consultModalOpen}
        onClose={() => setConsultModalOpen(false)}
        title={`Book PT Assessment with ${selectedTrainer?.name}`}
        subtitle={`Branch: ${selectedTrainer?.branch} • 60-Minute 1-on-1 Roadmap`}
      >
        <form onSubmit={handleConsultSubmit}>
          <Input
            label="Your Full Name"
            name="name"
            required
            value={consultForm.name}
            onChange={(e) => setConsultForm({ ...consultForm, name: e.target.value })}
            error={consultErrors.name}
            placeholder="e.g. Jason Thorne"
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Email Address"
              name="email"
              type="email"
              required
              value={consultForm.email}
              onChange={(e) => setConsultForm({ ...consultForm, email: e.target.value })}
              error={consultErrors.email}
              placeholder="jason@example.com"
            />
            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              required
              value={consultForm.phone}
              onChange={(e) => setConsultForm({ ...consultForm, phone: e.target.value })}
              error={consultErrors.phone}
              placeholder="+1 (555) 789-0123"
            />
          </div>

          <div className="input-group">
            <label className="input-label">Primary Fitness Goal</label>
            <select
              className="select-field"
              value={consultForm.goal}
              onChange={(e) => setConsultForm({ ...consultForm, goal: e.target.value })}
            >
              <option value="Muscle Hypertrophy & Strength">Muscle Hypertrophy & Heavy Barbell Strength</option>
              <option value="Fat Loss & Metabolic Conditioning">Fat Loss & High-Efficiency Conditioning</option>
              <option value="Mobility, Core & Posture Rehab">Mobility, Core Stability & Postural Rehab</option>
              <option value="Endurance & Athletic Competition">Endurance & Athletic Competition Prep</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <Input
              label="Preferred Date"
              name="date"
              type="date"
              required
              value={consultForm.date}
              onChange={(e) => setConsultForm({ ...consultForm, date: e.target.value })}
              error={consultErrors.date}
            />
            <div className="input-group">
              <label className="input-label">Preferred Time Slot</label>
              <select
                className="select-field"
                value={consultForm.time}
                onChange={(e) => setConsultForm({ ...consultForm, time: e.target.value })}
              >
                <option value="07:00 AM">07:00 AM</option>
                <option value="09:00 AM">09:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="04:30 PM">04:30 PM</option>
                <option value="06:30 PM">06:30 PM</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <Button variant="outline" size="md" onClick={() => setConsultModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md" loading={booking}>
              Confirm Appointment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Trainers;

