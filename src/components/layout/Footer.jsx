import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Dumbbell,
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  Shield,
  Award,
  Heart,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
} from 'lucide-react';
import { useToast } from '../../hooks/useToast';
import { isValidEmail } from '../../utils/validators';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const toast = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    setSubscribed(true);
    toast.success('Thank you for subscribing to FlexiFit Wellness tips!');
    setEmail('');
  };

  return (
    <footer className="footer-section">
      <div className="footer-top-strip">
        <div className="container footer-strip-grid">
          <div className="strip-item">
            <Shield className="strip-icon text-primary" size={24} />
            <div>
              <h5 className="strip-title">Certified Coaches</h5>
              <p className="strip-desc">NASM, CSCS & Olympic accredited</p>
            </div>
          </div>
          <div className="strip-item">
            <Award className="strip-icon text-secondary" size={24} />
            <div>
              <h5 className="strip-title">Smart Facilities</h5>
              <p className="strip-desc">Biostrength & wellness hydrotherapy</p>
            </div>
          </div>
          <div className="strip-item">
            <Clock className="strip-icon text-primary" size={24} />
            <div>
              <h5 className="strip-title">24/7 Access</h5>
              <p className="strip-desc">Flexible workout schedules nationwide</p>
            </div>
          </div>
          <div className="strip-item">
            <Heart className="strip-icon text-danger" size={24} />
            <div>
              <h5 className="strip-title">Holistic Wellness</h5>
              <p className="strip-desc">Nutrition, cold plunge & recovery</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container footer-main">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-brand">
              <div className="brand-logo-icon">
                <Dumbbell size={22} className="logo-svg" />
              </div>
              <span className="brand-title">
                Flexi<span className="brand-accent">Fit</span>
              </span>
            </Link>
            <p className="footer-bio">
              FlexiFit is the modern standard in premium gym, athletic conditioning, and holistic recovery. We empower your fitness journey with world-class equipment and expert guidance.
            </p>
            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-link" aria-label="YouTube">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Explore</h4>
            <ul className="footer-links-list">
              <li><Link to="/about">About FlexiFit</Link></li>
              <li><Link to="/memberships">Membership Plans</Link></li>
              <li><Link to="/branches">Club Locations</Link></li>
              <li><Link to="/trainers">Certified Trainers</Link></li>
              <li><Link to="/classes">Class Timetable</Link></li>
              <li><Link to="/blog">Fitness Articles</Link></li>
            </ul>
          </div>

          {/* Member Services */}
          <div className="footer-col">
            <h4 className="footer-heading">Member Portal</h4>
            <ul className="footer-links-list">
              <li><Link to="/login">Member Login</Link></li>
              <li><Link to="/register">Create Account</Link></li>
              <li><Link to="/forgot-password">Reset Password</Link></li>
              <li><Link to="/admin">Admin Dashboard</Link></li>
              <li><Link to="/contact">Support & FAQs</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-col newsletter-col">
            <h4 className="footer-heading">Fitness Insights</h4>
            <p className="newsletter-text">
              Subscribe to get science-backed training tips, nutritional roadmaps, and branch events directly in your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <div className="newsletter-input-group">
                <Mail className="newsletter-input-icon" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-submit-btn" aria-label="Subscribe">
                  <ArrowRight size={18} />
                </button>
              </div>
            </form>
            <div className="footer-contact-snippets">
              <p className="contact-snip"><Phone size={14} /> +1 (800) 555-FLEX</p>
              <p className="contact-snip"><Mail size={14} /> support@flexifit.com</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright-text">
            © {new Date().getFullYear()} FlexiFit Health & Performance Inc. All rights reserved.
          </p>
          <div className="footer-legal-links">
            <Link to="/contact">Privacy Policy</Link>
            <span className="dot-divider">•</span>
            <Link to="/contact">Terms of Service</Link>
            <span className="dot-divider">•</span>
            <Link to="/contact">Gym Safety Code</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

