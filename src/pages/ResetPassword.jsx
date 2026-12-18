import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import authService from '../services/authService';
import { useToast } from '../hooks/useToast';
import { isValidPassword } from '../utils/validators';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

export const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || '';
  const otp = searchParams.get('otp') || '';

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const toast = useToast();
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!isValidPassword(password)) errs.password = 'Password must be at least 6 characters';
    if (password !== confirmPassword) errs.confirmPassword = 'Passwords do not match';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      await authService.resetPassword(email, otp, password);
      toast.success('Your password has been successfully reset! Please log in with your new password.');
      navigate('/login');
    } catch {
      toast.error('Password reset could not be completed. Please request a new code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card-box">
        <div className="auth-header">
          <div className="auth-icon-circle">
            <Lock size={24} />
          </div>
          <h2 className="auth-title">Create New Password</h2>
          <p className="auth-subtitle">
            Your identity has been verified. Choose a strong, memorable new password for your FlexiFit account.
          </p>
        </div>

        <form onSubmit={handleReset} className="auth-form">
          <Input
            label="New Password"
            name="password"
            type="password"
            required
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            placeholder="At least 6 characters"
          />

          <Input
            label="Confirm New Password"
            name="confirmPassword"
            type="password"
            required
            icon={Lock}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={errors.confirmPassword}
            placeholder="Re-enter new password"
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
            Update Password & Sign In
          </Button>
        </form>

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <Link to="/login" style={{ fontSize: '0.875rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)' }}>
            <ArrowLeft size={16} /> Return to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;

