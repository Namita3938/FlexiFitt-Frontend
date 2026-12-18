import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Lock,
  Mail,
  Dumbbell,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { isValidEmail, isValidPassword } from '../utils/validators';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleLogin = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!isValidEmail(email)) errs.email = 'Please enter a valid email address';
    if (!isValidPassword(password)) errs.password = 'Password must be at least 6 characters';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      toast.success('Welcome back to FlexiFit!');
      navigate(from, { replace: true });
    } catch {
      toast.error('Unable to sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setErrors({});
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card-box">
        <div className="auth-header">
          <div className="auth-icon-circle">
            <Dumbbell size={24} />
          </div>
          <h2 className="auth-title">Welcome Back</h2>
          <p className="auth-subtitle">
            Sign in to access your digital member barcode, bookings, and training metrics.
          </p>
        </div>

        {/* Demo Quick Fill helper */}
        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', textAlign: 'center' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
            TEST DEMO CREDENTIALS
          </span>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
            <button
              type="button"
              className="badge badge-primary badge-sm"
              style={{ cursor: 'pointer' }}
              onClick={() => handleFillDemo('emily.watson@gmail.com', 'password123')}
            >
              Fill Member Demo
            </button>
            <button
              type="button"
              className="badge badge-success badge-sm"
              style={{ cursor: 'pointer' }}
              onClick={() => handleFillDemo('admin@flexifit.com', 'adminpass123')}
            >
              Fill Admin Demo
            </button>
          </div>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
          <Input
            label="Email Address"
            name="email"
            type="email"
            required
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            placeholder="member@example.com"
          />

          <Input
            label="Password"
            name="password"
            type="password"
            required
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            placeholder="••••••••"
          />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '0.8125rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer', color: 'var(--text-secondary)' }}>
              <input type="checkbox" defaultChecked /> Remember me
            </label>
            <Link to="/forgot-password" style={{ fontWeight: 600 }}>
              Forgot password?
            </Link>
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
            Sign In to FlexiFit
          </Button>
        </form>

        <div className="auth-footer-prompt">
          Don't have an active membership?
          <Link to="/register">Create an account</Link>
        </div>

        <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
          <Link to="/admin/login" style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <ShieldCheck size={14} /> Are you a gym manager? Switch to Admin Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;

