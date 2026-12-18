import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Mail,
  Lock,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { isValidEmail, isValidPassword } from '../utils/validators';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

export const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { adminLogin } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!isValidEmail(email)) errs.email = 'Valid staff email required';
    if (!isValidPassword(password)) errs.password = 'Password must be at least 6 characters';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      await adminLogin(email, password);
      toast.success('Admin authorization granted. Welcome back, Operations Lead.');
      navigate('/admin/dashboard');
    } catch {
      toast.error('Invalid administrative credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-wrapper" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="auth-card-box" style={{ borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-xl)' }}>
        <div className="auth-header">
          <div className="auth-icon-circle" style={{ backgroundColor: 'var(--bg-accent-soft)', color: 'var(--color-primary)' }}>
            <ShieldCheck size={28} />
          </div>
          <h2 className="auth-title">FlexiFit Admin Portal</h2>
          <p className="auth-subtitle">
            Restricted access for gym managers, operations directors, and club supervisors.
          </p>
        </div>

        <form onSubmit={handleAdminLogin} className="auth-form">
          <Input
            label="Staff Email"
            name="email"
            type="email"
            required
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />

          <Input
            label="Security Password"
            name="password"
            type="password"
            required
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            loading={loading}
            icon={ArrowRight}
            iconPosition="right"
          >
            Access Management Console
          </Button>
        </form>

        <div style={{ marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
          <Link to="/" style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <ExternalLink size={14} /> Back to Public Member Website
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

