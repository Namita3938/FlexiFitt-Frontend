import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Award,
  Users,
  Target,
  Sparkles,
  HeartHandshake,
  CheckCircle,
} from 'lucide-react';
import Button from '../components/common/Button';

export const AboutUs = () => {
  const values = [
    {
      title: 'Biomechanic Excellence',
      desc: 'Every piece of resistance and cardio machinery in our clubs is hand-selected to optimize joints, minimize shearing forces, and isolate intended muscle groups.',
      icon: Target,
    },
    {
      title: 'Science Over Fads',
      desc: 'We discard fleeting fitness myths. Our coaches employ structured progressive overload, documented nutrient timing, and validated recovery protocols.',
      icon: ShieldCheck,
    },
    {
      title: 'Radical Inclusivity',
      desc: 'Whether you are learning to squat your bodyweight for the first time or training for a national powerlifting meet, FlexiFit is a supportive, zero-intimidation sanctuary.',
      icon: Users,
    },
    {
      title: 'Holistic Regeneration',
      desc: 'Muscle does not grow on the gym floor; it grows during restful recovery. Our infrared saunas, cryotherapy, and mobility clinics ensure long-term vitality.',
      icon: HeartHandshake,
    },
  ];

  return (
    <div className="about-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-primary badge-md page-hero-badge">
            <Sparkles size={14} /> Our Mission & Heritage
          </span>
          <h1 className="page-hero-title">
            Empowering Modern Humans to Move, Lift, and Live Without Limits
          </h1>
          <p className="page-hero-desc">
            Founded with the conviction that gym environments should inspire strength rather than intimidation, FlexiFit marries cutting-edge sports science with hospitality-grade luxury.
          </p>
        </div>
      </section>

      {/* Story & Vision */}
      <section className="section-wrapper" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem', alignItems: 'center' }}>
            <div>
              <span className="section-header-tag">Our Story</span>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1.25rem' }}>
                From a Single Strength Warehouse to Nationwide Centers of Excellence
              </h2>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '1rem' }}>
                FlexiFit began in 2018 with a focused question: Why do gyms feel dark, crowded, and neglected? We envisioned a space flooded with natural daylight, spotless hygiene, and intelligent coaches who treat personal wellness as an exact science.
              </p>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                Today across 4 metropolitan locations, over 4,000 active members experience the highest standard in athletic training. Every member receives custom biometric onboarding, ongoing mobility support, and unlimited access to restorative recovery suites.
              </p>
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary)', margin: 0 }}>
                    98.4%
                  </h3>
                  <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', margin: 0 }}>
                    Member Goal Success Rate
                  </p>
                </div>
                <div style={{ width: '1px', backgroundColor: 'var(--border-color)' }} />
                <div>
                  <h3 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-secondary)', margin: 0 }}>
                    100%
                  </h3>
                  <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', margin: 0 }}>
                    Certified CSCS & NASM Trainers
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="card card-bordered" style={{ overflow: 'hidden', borderRadius: 'var(--radius-xl)' }}>
                <img
                  src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80"
                  alt="FlexiFit facilities"
                  style={{ width: '100%', height: '420px', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-wrapper surface-soft">
        <div className="container">
          <div className="section-header">
            <span className="section-header-tag">What Drives Us</span>
            <h2 className="section-header-title">The Four Pillars of FlexiFit</h2>
            <p className="section-header-desc">
              Every class, machine, and facility policy is guided by our relentless commitment to these founding principles.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="card card-bordered card-p-md" style={{ backgroundColor: '#FFFFFF' }}>
                  <div className="badge-icon-box blue" style={{ marginBottom: '1rem' }}>
                    <Icon size={22} />
                  </div>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.5rem' }}>{v.title}</h4>
                  <p style={{ fontSize: '0.875rem', lineHeight: '1.6', margin: 0 }}>{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sanitation & Amenities Guarantee */}
      <section className="section-wrapper">
        <div className="container">
          <div className="card card-bordered card-p-lg" style={{ backgroundColor: '#FFFFFF', borderRadius: 'var(--radius-xl)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2.5rem', alignItems: 'center' }}>
              <div>
                <span className="badge badge-success badge-sm" style={{ marginBottom: '0.75rem' }}>
                  <Award size={14} /> Gold Standard Sanitation
                </span>
                <h3 style={{ fontSize: '1.85rem', marginBottom: '0.75rem' }}>
                  Hospitality-Grade Hygiene in Every Corner
                </h3>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.25rem' }}>
                  We believe mental clarity requires spotless physical spaces. Our dedicated facilities teams conduct continuous sanitization cycles with hospital-grade, eco-friendly antimicrobials.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                    <CheckCircle size={16} color="var(--color-secondary)" /> HEPA Air Scrubbing Filtration
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                    <CheckCircle size={16} color="var(--color-secondary)" /> Chilled Dyson Shower Suites
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                    <CheckCircle size={16} color="var(--color-secondary)" /> UV-Sterilized Towel Linens
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                    <CheckCircle size={16} color="var(--color-secondary)" /> Keyless RFID Lockers
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Link to="/branches">
                  <Button variant="primary" size="lg">
                    Tour Our Facilities
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;

