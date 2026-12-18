import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ShieldCheck, ArrowRight, RotateCcw, ArrowLeft } from 'lucide-react';
import authService from '../services/authService';
import { useToast } from '../hooks/useToast';
import { isValidOTP } from '../utils/validators';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

export const VerifyOTP = () => {
  const [searchParams] = useSearchParams();
  const initialEmail = searchParams.get('email') || '';

  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(45);

  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!isValidOTP(otp)) {
      setError('Please enter a valid 6-digit numeric OTP code');
      return;
    }

    setLoading(true);
    try {
      await authService.verifyOTP(email, otp);
      toast.success('Code verified successfully!');
      navigate(`/reset-password?email=${encodeURIComponent(email)}&otp=${encodeURIComponent(otp)}`);
    } catch (err) {
      setError(err.message || 'The code could not be verified. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) {
      toast.error('Please specify an email address');
      return;
    }
    setCountdown(45);
    await authService.forgotPassword(email);
    toast.info(`New 6-digit code dispatched to ${email}`);
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card-box">
        <div className="auth-header">
          <div className="auth-icon-circle">
            <ShieldCheck size={24} />
          </div>
          <h2 className="auth-title">Verify Your Identity</h2>
          <p className="auth-subtitle">
            We sent a 6-digit verification code to <strong>{email || 'your email'}</strong>.
          </p>
        </div>

        <form onSubmit={handleVerify} className="auth-form">
          {!initialEmail && (
            <Input
              label="Email Address"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          )}

          <div className="input-group">
            <label className="input-label">6-Digit Verification Code</label>
            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/[^0-9]/g, ''));
                setError('');
              }}
              placeholder="123456"
              className="input-field"
              style={{ textAlign: 'center', fontSize: '1.5rem', letterSpacing: '0.35em', fontWeight: 700 }}
              required
            />
            {error && <p className="input-error-msg" style={{ textAlign: 'center' }}>{error}</p>}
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
            Verify Code
          </Button>
        </form>

        <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8125rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>
            {countdown > 0 ? `Resend available in ${countdown}s` : "Didn't receive code?"}
          </span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            disabled={countdown > 0}
            onClick={handleResend}
          >
            <RotateCcw size={14} /> Resend OTP
          </button>
        </div>

        <div style={{ marginTop: '1.75rem', textAlign: 'center' }}>
          <Link to="/login" style={{ fontSize: '0.875rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)' }}>
            <ArrowLeft size={16} /> Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;

