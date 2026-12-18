import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, KeyRound, ArrowRight, ArrowLeft } from 'lucide-react';
import authService from '../services/authService';
import { useToast } from '../hooks/useToast';
import { isValidEmail } from '../utils/validators';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const toast = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please provide a valid registered email');
      return;
    }

    setLoading(true);
    try {
      const result = await authService.forgotPassword(email);
      if (result?.devOtpPreview) {
        toast.info(`Development OTP: ${result.devOtpPreview}`);
      } else {
        toast.success('If the email exists, a password reset code has been sent.');
      }
      navigate(`/verify-otp?email=${encodeURIComponent(email)}`);
    } catch {
      toast.error('Could not process request. Please check email address.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card-box">
        <div className="auth-header">
          <div className="auth-icon-circle">
            <KeyRound size={24} />
          </div>
          <h2 className="auth-title">Forgot Password?</h2>
          <p className="auth-subtitle">
            Enter your registered email address and we will dispatch a secure 6-digit verification code.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <Input
            label="Registered Account Email"
            name="email"
            type="email"
            required
            icon={Mail}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            error={error}
            placeholder="member@example.com"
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
            Send Verification Code
          </Button>
        </form>

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <Link to="/login" style={{ fontSize: '0.875rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)' }}>
            <ArrowLeft size={16} /> Return to Member Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;

