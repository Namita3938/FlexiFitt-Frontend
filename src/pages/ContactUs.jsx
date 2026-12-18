import React, { useEffect, useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
} from 'lucide-react';

import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { useToast } from '../hooks/useToast';
import { isValidEmail, isValidPhone } from '../utils/validators';
import apiClient from '../services/api';

export const ContactUs = () => {
  const [branches, setBranches] = useState([]);
  const [branchesLoading, setBranchesLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    branchId: '',
    subject: 'Membership Inquiry',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const toast = useToast();

  // Fetch real branches from Backend
  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const response = await apiClient.get('/branches', {
          params: { limit: 100 },
        });

        const branchList = Array.isArray(response)
          ? response
          : response?.branches || response?.data?.branches || [];

        setBranches(branchList);

        if (branchList.length > 0) {
          setFormData((prev) => ({
            ...prev,
            branchId: branchList[0]._id,
          }));
        }
      } catch (error) {
        console.error('Failed to fetch branches:', error);
        toast.error('Unable to load branch information.');
      } finally {
        setBranchesLoading(false);
      }
    };

    fetchBranches();
  }, []);

  // Selected branch details
  const selectedBranch = branches.find(
    (branch) => branch._id === formData.branchId
  );

  const branchAddress = selectedBranch?.address
    ? [
        selectedBranch.address.street,
        selectedBranch.address.city,
        selectedBranch.address.state,
        selectedBranch.address.zipCode,
        selectedBranch.address.country,
      ].filter(Boolean).join(', ')
    : '';

  const handleSubmit = async (e) => {
  e.preventDefault();

  const errs = {};

  if (!formData.name.trim()) {
    errs.name = 'Full name is required';
  }

  if (!isValidEmail(formData.email)) {
    errs.email = 'Valid email is required';
  }

  if (!isValidPhone(formData.phone)) {
    errs.phone = 'Valid phone is required';
  }

  if (!formData.message.trim() || formData.message.trim().length < 10) {
    errs.message = 'Please provide at least 10 characters for your message';
  }

  if (!formData.branchId) {
    errs.branchId = 'Please select a branch';
  }

  if (Object.keys(errs).length > 0) {
    setErrors(errs);
    return;
  }

  try {
    setSubmitting(true);
    setErrors({});

    const response = await apiClient.post('/contact', formData);

    toast.success('Your message has been sent successfully!');

    setFormData({
      name: '',
      email: '',
      phone: '',
      branchId: branches[0]?._id || '',
      subject: 'Membership Inquiry',
      message: '',
    });

  } catch (error) {
    console.error('Contact form submission failed:', error);

    toast.error(
      error.response?.data?.message || 'Failed to send message. Please try again.'
    );
  } finally {
    setSubmitting(false);
  }
};

  return (
    <div className="contact-page">

      <section className="page-hero">
        <div className="container">
          <span className="badge badge-primary badge-md page-hero-badge">
            <MessageSquare size={14} /> Concierge & Member Support
          </span>

          <h1 className="page-hero-title">
            Connect with FlexiFit
          </h1>

          <p className="page-hero-desc">
            Have questions about memberships, personal training,
            or our gym facilities? Contact our team.
          </p>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: '5rem' }}>
        <div className="contact-grid">

          {/* Branch Contact Details */}
          <div className="contact-info-card">

            <h3 style={{ fontSize: '1.45rem', marginBottom: '0.5rem' }}>
              Branch Contact Details
            </h3>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Contact your preferred FlexiFit branch.
            </p>

            {branchesLoading ? (
              <p>Loading branch information...</p>
            ) : selectedBranch ? (

              <div className="contact-channels-list">

                <div className="contact-channel-item">
                  <div className="channel-icon-box">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="channel-title">Phone Number</h4>
                    <p className="channel-desc">
                      {selectedBranch.phone || 'Phone number not available'}
                    </p>
                  </div>
                </div>

                <div className="contact-channel-item">
                  <div className="channel-icon-box">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="channel-title">Email Address</h4>
                    <p className="channel-desc">
                      {selectedBranch.email || 'Email not available'}
                    </p>
                  </div>
                </div>

                <div className="contact-channel-item">
                  <div className="channel-icon-box">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="channel-title">
                      {selectedBranch.name}
                    </h4>
                    <p className="channel-desc">
                      {branchAddress || 'Address not available'}
                    </p>
                  </div>
                </div>

                <div className="contact-channel-item">
                  <div className="channel-icon-box">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="channel-title">Operating Hours</h4>
                    <p className="channel-desc">
                      Mon - Fri:{' '}
                      {selectedBranch.operatingHours?.mondayToFriday || 'Not available'}
                    </p>
                    <p className="channel-desc">
                      Saturday:{' '}
                      {selectedBranch.operatingHours?.saturday || 'Not available'}
                    </p>
                    <p className="channel-desc">
                      Sunday:{' '}
                      {selectedBranch.operatingHours?.sunday || 'Not available'}
                    </p>
                  </div>
                </div>

              </div>

            ) : (
              <p>No branch information available.</p>
            )}

          </div>

          {/* Contact Form */}
          <div className="contact-form-card">

            <h3 style={{ fontSize: '1.45rem', marginBottom: '0.5rem' }}>
              Send Us a Message
            </h3>

            <p style={{
              fontSize: '0.9rem',
              color: 'var(--text-secondary)',
              marginBottom: '1.75rem'
            }}>
              Fill out the details below.
            </p>

            <form onSubmit={handleSubmit}>

              <Input
                label="Full Name"
                name="name"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                error={errors.name}
                placeholder="Enter your full name"
              />

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem'
              }}>

                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  error={errors.email}
                  placeholder="Enter your email"
                />

                <Input
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  error={errors.phone}
                  placeholder="Enter your phone number"
                />

              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem'
              }}>

                <div className="input-group">
                  <label className="input-label">
                    Preferred Branch
                  </label>

                  <select
                    className="select-field"
                    value={formData.branchId}
                    disabled={branchesLoading || branches.length === 0}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        branchId: e.target.value
                      })
                    }
                  >
                    {branches.length === 0 && (
                      <option value="">No branches available</option>
                    )}

                    {branches.map((branch) => (
                      <option key={branch._id} value={branch._id}>
                        {branch.name}
                        {branch.address?.city
                          ? ` (${branch.address.city})`
                          : ''}
                      </option>
                    ))}
                  </select>

                  {errors.branchId && (
                    <p className="input-error-msg">{errors.branchId}</p>
                  )}
                </div>

                <div className="input-group">
                  <label className="input-label">Subject</label>

                  <select
                    className="select-field"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        subject: e.target.value
                      })
                    }
                  >
                    <option value="Membership Inquiry">
                      Membership Inquiry
                    </option>
                    <option value="Personal Training Consultation">
                      Personal Training Consultation
                    </option>
                    <option value="Corporate Wellness Partnership">
                      Corporate Wellness Partnership
                    </option>
                    <option value="Feedback & Facility Support">
                      Feedback & Facility Support
                    </option>
                  </select>
                </div>

              </div>

              <div className="input-group">
                <label className="input-label">
                  Your Message <span className="text-danger ml-1">*</span>
                </label>

                <textarea
                  className="textarea-field"
                  rows={4}
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value
                    })
                  }
                />

                {errors.message && (
                  <p className="input-error-msg">{errors.message}</p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                loading={submitting}
                icon={Send}
              >
                Send Message
              </Button>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactUs;