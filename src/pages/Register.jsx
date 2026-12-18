import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  User,
  Mail,
  Lock,
  Phone,
  Dumbbell,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { isValidEmail, isValidPhone, isValidPassword } from '../utils/validators';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

export const Register = () => {
  const location = useLocation();
  const preselectedPlan = location.state?.selectedPlan || 'Core Athlete';

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    plan: preselectedPlan,
    branch: '',
    agreeTerms: true,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [branches, setBranches] = useState([]);
const [branchesLoading, setBranchesLoading] = useState(true);

useEffect(() => {
  const fetchBranches = async () => {
    try {
      const response = await apiClient.get('/branches');
      setBranches(response?.branches || []);
    } catch (error) {
      console.error('Failed to load branches:', error);
    } finally {
      setBranchesLoading(false);
    }
  };

  fetchBranches();
}, []);

  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = 'First name is required';
    if (!form.lastName.trim()) errs.lastName = 'Last name is required';
    if (!isValidEmail(form.email)) errs.email = 'Please provide a valid email';
    if (!isValidPhone(form.phone)) errs.phone = 'Please provide a valid phone number';
    if (!isValidPassword(form.password)) errs.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (!form.agreeTerms) errs.agreeTerms = 'You must accept the terms of service';
    if (!form.branchId) errs.branchId = 'Please select a  branch';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      await register(form);
      toast.success(`Account created! Welcome to FlexiFit, ${form.firstName}.`);
      navigate('/');
    } catch {
      toast.error('Registration could not be completed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card-box" style={{ maxWidth: '520px' }}>
        <div className="auth-header">
          <div className="auth-icon-circle">
            <Dumbbell size={24} />
          </div>
          <h2 className="auth-title">Create Your Account</h2>
          <p className="auth-subtitle">
            Join the premier fitness community. Immediate club access upon registration.
          </p>
        </div>

        <form onSubmit={handleRegister} className="auth-form">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="First Name"
              name="firstName"
              required
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              error={errors.firstName}
              placeholder="Alex"
            />
            <Input
              label="Last Name"
              name="lastName"
              required
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              error={errors.lastName}
              placeholder="Rivers"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Email Address"
              name="email"
              type="email"
              required
              icon={Mail}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
              placeholder="alex@example.com"
            />
            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              required
              icon={Phone}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              error={errors.phone}
              placeholder="+1 (555) 234-5678"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Membership Tier</label>
              <select
                className="select-field"
                value={form.plan}
                onChange={(e) => setForm({ ...form, plan: e.target.value })}
              >
                <option value="Starter Fitness">Starter Fitness (₹499/mo)</option>
<option value="Core Athlete">Core Athlete (₹999/mo)</option>
<option value="Elite Performance">Elite Performance (₹1,499/mo)</option>
<option value="VIP Black Card">VIP Black Card (₹2,499/mo)</option>
              </select>
            </div>

            <div className="input-group">
              <label className="input-label">Home Branch</label>
              <select
                className="select-field"
                value={form.branchId}
                onChange={(e) => setForm({ ...form, branchId: e.target.value })}
              >
                <option value="">{branchesLoading ? 'Loading branches...' : 'Select Branch'}</option>
                {branches.map((branch) => (
                  <option key={branch._id} value={branch._id}>
                    {branch.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Password"
              name="password"
              type="password"
              required
              icon={Lock}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              error={errors.password}
              placeholder="Min 6 characters"
            />
            <Input
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              required
              icon={Lock}
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              error={errors.confirmPassword}
              placeholder="Repeat password"
            />
          </div>

          <div className="input-group" style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', cursor: 'pointer', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
              <input
                type="checkbox"
                checked={form.agreeTerms}
                onChange={(e) => setForm({ ...form, agreeTerms: e.target.checked })}
                style={{ marginTop: '2px' }}
              />
              <span>
                I agree to the FlexiFit <Link to="/contact">Member Terms of Service</Link> and Gym Health Safety Standards.
              </span>
            </label>
            {errors.agreeTerms && <p className="input-error-msg">{errors.agreeTerms}</p>}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            loading={loading}
            icon={ArrowRight}
            iconPosition="right"
          >
            Create FlexiFit Account
          </Button>
        </form>

        <div className="auth-footer-prompt">
          Already have an account?
          <Link to="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;

