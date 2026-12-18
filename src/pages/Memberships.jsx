import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Check,
  X,
  Sparkles,
  Shield,
  HelpCircle,
  CreditCard,
  ChevronDown,
} from 'lucide-react';
import { membershipPlansData, faqData } from '../utils/dummyData';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import { useToast } from '../hooks/useToast';
import { isValidEmail, isValidPhone } from '../utils/validators';

export const Memberships = () => {
  const [billingCycle, setBillingCycle] = useState('monthly'); // monthly | annual
  const [activeFaq, setActiveFaq] = useState(null);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [enrollForm, setEnrollForm] = useState({
    name: '',
    email: '',
    phone: '',
    branch: 'Downtown Flagship',
    cardNumber: '•••• •••• •••• 4242',
  });
  const [enrollErrors, setEnrollErrors] = useState({});
  const [enrolling, setEnrolling] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  const handleEnrollClick = (plan) => {
    setSelectedPlan(plan);
    setEnrollModalOpen(true);
    setEnrollErrors({});
  };

  const handleEnrollSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!enrollForm.name.trim()) errs.name = 'Full name is required';
    if (!isValidEmail(enrollForm.email)) errs.email = 'Valid email is required';
    if (!isValidPhone(enrollForm.phone)) errs.phone = 'Valid phone is required';

    if (Object.keys(errs).length > 0) {
      setEnrollErrors(errs);
      return;
    }

    setEnrolling(true);
    setTimeout(() => {
      setEnrolling(false);
      setEnrollModalOpen(false);
      toast.success(
        `Welcome to FlexiFit! Enrolled in ${selectedPlan?.name}. A digital keycard barcode has been issued to ${enrollForm.email}.`
      );
      navigate('/login');
    }, 700);
  };

  const toggleFaq = (idx) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <div className="memberships-page">
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-primary badge-md page-hero-badge">
            <Sparkles size={14} /> Investment in You
          </span>
          <h1 className="page-hero-title">Simple, Transparent Membership Plans</h1>
          <p className="page-hero-desc">
            No long lock-in contracts, no surprise maintenance assessments. Switch tiers or pause your account anytime with a single click.
          </p>

          {/* Billing Toggle */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', marginTop: '2rem', padding: '0.35rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}>
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`btn btn-sm ${billingCycle === 'monthly' ? 'btn-primary' : 'btn-ghost'}`}
              style={{ borderRadius: 'var(--radius-full)' }}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`btn btn-sm ${billingCycle === 'annual' ? 'btn-primary' : 'btn-ghost'}`}
              style={{ borderRadius: 'var(--radius-full)' }}
            >
              Annual Billing <span className="badge badge-success badge-sm" style={{ marginLeft: '4px' }}>Save 20%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <div className="container" style={{ marginBottom: '5rem' }}>
        <div className="pricing-grid">
          {membershipPlansData.map((plan) => {
            const rawPrice = billingCycle === 'annual' ? Math.round(plan.price * 0.8) : plan.price;
            return (
              <div
                key={plan.id}
                className={`pricing-card ${plan.featured ? 'featured' : ''}`}
              >
                {plan.featured && (
                  <span className="pricing-featured-tag">Best Value</span>
                )}
                <h3 className="pricing-plan-name">{plan.name}</h3>
                <div className="pricing-price-wrap">
                  <span className="pricing-currency">₹</span>
                  <span className="pricing-amount">{rawPrice}</span>
                  <span className="pricing-period">/ mo</span>
                </div>
                <p className="pricing-desc">{plan.description}</p>
                <ul className="pricing-features-list">
                  {plan.features.map((f, i) => (
                    <li key={i} className="pricing-feature-item">
                      <Check size={16} className="pricing-feature-icon" />
                      <span>{f}</span>
                    </li>
                  ))}
                  {plan.limitations?.map((l, i) => (
                    <li key={`lim-${i}`} className="pricing-feature-item" style={{ color: 'var(--text-muted)' }}>
                      <X size={15} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.featured ? 'primary' : 'outline'}
                  size="md"
                  className="w-full"
                  onClick={() => handleEnrollClick(plan)}
                >
                  Join with {plan.name}
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Feature Comparison Matrix */}
      <section className="section-wrapper surface-soft">
        <div className="container">
          <div className="section-header">
            <span className="section-header-tag">Tier Breakdown</span>
            <h2 className="section-header-title">Compare What Is Included</h2>
            <p className="section-header-desc">
              Every tier delivers full gym floor access, locker rooms, and the FlexiFit mobile app.
            </p>
          </div>

          <div className="table-container" style={{ maxWidth: '960px', margin: '0 auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Facility Feature</th>
                  <th>Starter</th>
                  <th>Core Athlete</th>
                  <th>Elite</th>
                  <th>VIP Black</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Home Branch Access</strong></td>
                  <td>1 Club</td>
                  <td>All Clubs</td>
                  <td>All Clubs</td>
                  <td>Global Access</td>
                </tr>
                <tr>
                  <td><strong>Boutique Studio Classes</strong></td>
                  <td>—</td>
                  <td><Check size={16} color="var(--color-secondary)" /></td>
                  <td><Check size={16} color="var(--color-secondary)" /> Priority</td>
                  <td><Check size={16} color="var(--color-secondary)" /> Reserved VIP</td>
                </tr>
                <tr>
                  <td><strong>Sauna, Steam & Plunge</strong></td>
                  <td>—</td>
                  <td><Check size={16} color="var(--color-secondary)" /></td>
                  <td><Check size={16} color="var(--color-secondary)" /></td>
                  <td><Check size={16} color="var(--color-secondary)" /></td>
                </tr>
                <tr>
                  <td><strong>1-on-1 PT Sessions</strong></td>
                  <td>1 Onboarding</td>
                  <td>2 / Month</td>
                  <td>4 / Month</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td><strong>Guest Passes</strong></td>
                  <td>—</td>
                  <td>2 / Month</td>
                  <td>Unlimited</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td><strong>Private Executive Locker</strong></td>
                  <td>—</td>
                  <td>—</td>
                  <td><Check size={16} color="var(--color-secondary)" /></td>
                  <td><Check size={16} color="var(--color-secondary)" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-wrapper">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="section-header">
            <span className="section-header-tag">Clear Answers</span>
            <h2 className="section-header-title">Frequently Asked Questions</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {faqData.map((item, idx) => (
              <div
                key={idx}
                className="card card-bordered card-p-sm"
                style={{ cursor: 'pointer', backgroundColor: '#FFFFFF' }}
                onClick={() => toggleFaq(idx)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: 0, color: 'var(--text-main)' }}>
                    {item.question}
                  </h4>
                  <ChevronDown
                    size={18}
                    style={{
                      transform: activeFaq === idx ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.2s',
                      color: 'var(--text-muted)',
                    }}
                  />
                </div>
                {activeFaq === idx && (
                  <p style={{ marginTop: '0.75rem', marginBottom: 0, fontSize: '0.875rem', lineHeight: '1.6' }}>
                    {item.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enrollment Checkout Modal */}
      <Modal
        isOpen={enrollModalOpen}
        onClose={() => setEnrollModalOpen(false)}
        title={`Enroll in ${selectedPlan?.name}`}
       subtitle={`₹${billingCycle === 'annual' ? Math.round((selectedPlan?.price || 0) * 0.8) : selectedPlan?.price}/month • Billed ${billingCycle}`}
      >
        <form onSubmit={handleEnrollSubmit}>
          <Input
            label="Full Name"
            name="name"
            required
            value={enrollForm.name}
            onChange={(e) => setEnrollForm({ ...enrollForm, name: e.target.value })}
            error={enrollErrors.name}
            placeholder="e.g. Rachel Adams"
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Email Address"
              name="email"
              type="email"
              required
              value={enrollForm.email}
              onChange={(e) => setEnrollForm({ ...enrollForm, email: e.target.value })}
              error={enrollErrors.email}
              placeholder="rachel@example.com"
            />
            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              required
              value={enrollForm.phone}
              onChange={(e) => setEnrollForm({ ...enrollForm, phone: e.target.value })}
              error={enrollErrors.phone}
              placeholder="+1 (555) 019-2831"
            />
          </div>

          <div className="input-group">
            <label className="input-label">Select Primary Home Branch</label>
            <select
              className="select-field"
              value={enrollForm.branch}
              onChange={(e) => setEnrollForm({ ...enrollForm, branch: e.target.value })}
            >
              <option value="Downtown Flagship">FlexiFit Downtown Flagship (New York, NY)</option>
              <option value="Westside Athletic Hub">FlexiFit Westside Athletic Hub (Los Angeles, CA)</option>
              <option value="Uptown Wellness & Spa">FlexiFit Uptown Wellness & Spa (Chicago, IL)</option>
              <option value="Bayfront High-Performance">FlexiFit Bayfront High-Performance (San Francisco, CA)</option>
            </select>
          </div>

          <div className="card card-bordered card-p-sm" style={{ backgroundColor: 'var(--bg-secondary)', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <CreditCard size={16} className="text-primary" />
              <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>Simulated Secure Checkout</span>
            </div>
            <p style={{ fontSize: '0.75rem', margin: 0 }}>
              Payment is processed securely. You will not be billed during this frontend preview.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <Button variant="outline" size="md" onClick={() => setEnrollModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md" loading={enrolling}>
              Confirm Enrollment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Memberships;

