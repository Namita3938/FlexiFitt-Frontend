import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Dumbbell,
  ArrowRight,
  ShieldCheck,
  Flame,
  Clock,
  Sparkles,
  CheckCircle,
  Star,
  Activity,
  Calculator,
} from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import {
  membershipPlansData,
  trainersData,
  classesData,
  testimonialsData,
  branchesData,
} from '../utils/dummyData';

export const Home = () => {
  // Interactive BMI Calculator widget on homepage
  const [weight, setWeight] = useState('75');
  const [height, setHeight] = useState('178');
  const [bmiResult, setBmiResult] = useState(null);

  const calculateBMI = (e) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    if (w > 0 && h > 0) {
      const val = (w / (h * h)).toFixed(1);
      let cat = 'Normal Weight';
      if (val < 18.5) cat = 'Underweight';
      else if (val >= 25 && val < 29.9) cat = 'Overweight';
      else if (val >= 30) cat = 'Athletic / Obese range';
      setBmiResult({ val, cat });
    }
  };

  return (
    <div className="home-page-container">
      {/* 1. Hero Section */}
      <section className="home-hero-section">
        <div className="container home-hero-grid">
          <div className="home-hero-content">
            <div className="hero-pill-badge">
              <Sparkles size={14} />
              <span>Redefining Premium Gym & Athletic Fitness</span>
            </div>
            <h1 className="home-hero-title">
              Elevate Your Physique with <span className="text-gradient">Precision Coaching</span>
            </h1>
            <p className="home-hero-subtitle">
              FlexiFit combines Olympic-grade training facilities, personalized metabolic coaching, and luxury contrast recovery suites to unlock your peak potential.
            </p>
            <div className="hero-cta-group">
              <Link to="/memberships">
                <Button variant="primary" size="lg" icon={ArrowRight} iconPosition="right">
                  View Memberships
                </Button>
              </Link>
              <Link to="/classes">
                <Button variant="outline" size="lg">
                  Explore Class Schedule
                </Button>
              </Link>
            </div>

            <div className="hero-trust-metrics">
              <div className="trust-item">
                <h4>4.9 ★</h4>
                <p>Member Rating</p>
              </div>
              <div className="trust-item">
                <h4>4 Clubs</h4>
                <p>Metropolitan Centers</p>
              </div>
              <div className="trust-item">
                <h4>50+</h4>
                <p>Weekly Classes</p>
              </div>
            </div>
          </div>

          <div className="home-hero-visual">
            <div className="hero-main-img-card">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80"
                alt="FlexiFit State of the art gym"
                className="hero-main-img"
              />
              <div className="hero-floating-badge badge-top">
                <div className="badge-icon-box green">
                  <Activity size={20} />
                </div>
                <div>
                  <p className="badge-text-val">850 kcal</p>
                  <p className="badge-text-label">Avg HIIT Burn</p>
                </div>
              </div>
              <div className="hero-floating-badge badge-bottom">
                <div className="badge-icon-box blue">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="badge-text-val">100% Certified</p>
                  <p className="badge-text-label">Elite Master Coaches</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Highlights / Why Choose FlexiFit */}
      <section className="section-wrapper surface-soft">
        <div className="container">
          <div className="section-header">
            <span className="section-header-tag">The FlexiFit Advantage</span>
            <h2 className="section-header-title">Built for Performance. Designed for Longevity.</h2>
            <p className="section-header-desc">
              We eliminated the guesswork from fitness by integrating biomechanically tuned equipment with data-driven progress tracking.
            </p>
          </div>

          <div className="features-highlight-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            <div className="card card-p-md card-bordered card-hover">
              <div className="badge-icon-box blue" style={{ marginBottom: '1.25rem' }}>
                <Dumbbell size={22} />
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Biostrength & Olympic Iron</h3>
              <p style={{ fontSize: '0.875rem' }}>
                State-of-the-art Eleiko Olympic platforms and AI-assisted Technogym resistance machines calibrated for optimal motor recruitment.
              </p>
            </div>

            <div className="card card-p-md card-bordered card-hover">
              <div className="badge-icon-box green" style={{ marginBottom: '1.25rem' }}>
                <Flame size={22} />
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Thermal Contrast Recovery</h3>
              <p style={{ fontSize: '0.875rem' }}>
                Finnish cedar saunas, cryotherapy chambers, and filtered cold plunges designed to mitigate inflammation and accelerate DOMS recovery.
              </p>
            </div>

            <div className="card card-p-md card-bordered card-hover">
              <div className="badge-icon-box blue" style={{ marginBottom: '1.25rem' }}>
                <Clock size={22} />
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>24/7 Seamless Access</h3>
              <p style={{ fontSize: '0.875rem' }}>
                Train on your schedule. Digital mobile keycard authorization unlocks doors and executive lockers at any FlexiFit club nationwide.
              </p>
            </div>

            <div className="card card-p-md card-bordered card-hover">
              <div className="badge-icon-box green" style={{ marginBottom: '1.25rem' }}>
                <ShieldCheck size={22} />
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Evidence-Based Coaching</h3>
              <p style={{ fontSize: '0.875rem' }}>
                Our accredited strength and nutrition specialists provide periodized training routines tailored to your metabolic blueprint.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Membership Plans */}
      <section className="section-wrapper">
        <div className="container">
          <div className="section-header">
            <span className="section-header-tag">Membership Tiers</span>
            <h2 className="section-header-title">Transparent Memberships. No Hidden Fees.</h2>
            <p className="section-header-desc">
              Choose the tier that fits your goals. Upgrade, freeze, or cancel at any time with total peace of mind.
            </p>
          </div>

          <div className="pricing-grid">
            {membershipPlansData.slice(0, 4).map((plan) => (
              <div
                key={plan.id}
                className={`pricing-card ${plan.featured ? 'featured' : ''}`}
              >
                {plan.featured && (
                  <span className="pricing-featured-tag">Most Popular</span>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 className="pricing-plan-name">{plan.name}</h3>
                </div>
                <div className="pricing-price-wrap">
                  <span className="pricing-currency">₹</span>
                  <span className="pricing-amount">{plan.price}</span>
                  <span className="pricing-period">/ month</span>
                </div>
                <p className="pricing-desc">{plan.description}</p>
                <ul className="pricing-features-list">
                  {plan.features.slice(0, 5).map((f, i) => (
                    <li key={i} className="pricing-feature-item">
                      <CheckCircle size={16} className="pricing-feature-icon" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/register" state={{ selectedPlan: plan.name }}>
                  <Button
                    variant={plan.featured ? 'primary' : 'outline'}
                    size="md"
                    className="w-full"
                  >
                    Select {plan.name}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Fitness Calculator Widget */}
      <section className="section-wrapper surface-soft">
        <div className="container">
          <div className="card card-bordered card-p-lg" style={{ maxWidth: '850px', margin: '0 auto', backgroundColor: '#FFFFFF' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem', alignItems: 'center' }}>
              <div>
                <span className="badge badge-primary badge-sm" style={{ marginBottom: '0.75rem' }}>
                  <Calculator size={14} /> Body Mass Health Indicator
                </span>
                <h3 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>Calculate Your BMI & Fitness Baseline</h3>
                <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  Understand your baseline body composition to align with our personalized strength and nutrition blueprints.
                </p>
                <form onSubmit={calculateBMI}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <label style={{ fontSize: '0.8125rem', fontWeight: 600, display: 'block', marginBottom: '0.35rem' }}>
                        Weight (kg)
                      </label>
                      <input
                        type="number"
                        className="input-field"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.8125rem', fontWeight: 600, display: 'block', marginBottom: '0.35rem' }}>
                        Height (cm)
                      </label>
                      <input
                        type="number"
                        className="input-field"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <Button type="submit" variant="primary" size="md" className="w-full">
                    Compute Assessment
                  </Button>
                </form>
              </div>

              <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
                <p style={{ fontSize: '0.8125rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  Your Assessment Result
                </p>
                <div style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--color-primary)', margin: '0.5rem 0' }}>
                  {bmiResult ? bmiResult.val : '23.7'}
                </div>
                <p style={{ fontWeight: 700, color: 'var(--color-secondary)', fontSize: '1.1rem', margin: '0 0 0.5rem 0' }}>
                  {bmiResult ? bmiResult.cat : 'Healthy Weight Range'}
                </p>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  Our certified coaches can create a custom nutrition and progressive overload routine matched to this baseline.
                </p>
                <Link to="/contact">
                  <Button variant="outline" size="sm" style={{ marginTop: '1rem' }}>
                    Schedule InBody 3D Scan
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Classes Teaser */}
      <section className="section-wrapper">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-header-tag">Group Energy</span>
              <h2 className="section-header-title" style={{ margin: 0 }}>High-Octane Boutique Studio Classes</h2>
            </div>
            <Link to="/classes">
              <Button variant="outline" size="md" icon={ArrowRight} iconPosition="right">
                View Full Weekly Timetable
              </Button>
            </Link>
          </div>

          <div className="timetable-grid">
            {classesData.slice(0, 4).map((cls) => (
              <div key={cls.id} className="class-card">
                <div className="class-media">
                  <img src={cls.image} alt={cls.title} />
                </div>
                <div className="class-info-col">
                  <div className="class-meta-row">
                    <Badge variant="primary" size="sm">{cls.category}</Badge>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{cls.day} • {cls.time.split('-')[0]}</span>
                  </div>
                  <h3 className="class-title">{cls.title}</h3>
                  <div className="class-details-list">
                    <span className="class-details-item"><Clock size={13} /> {cls.duration}</span>
                    <span className="class-details-item"><Flame size={13} /> {cls.calories}</span>
                    <span className="class-details-item">Coach: {cls.trainer}</span>
                  </div>
                  <div className="class-card-footer">
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-secondary)' }}>
                      {cls.capacity - cls.booked} spots open
                    </span>
                    <Link to="/classes">
                      <Button variant="outline" size="sm">
                        Book Class
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Member Testimonials */}
      <section className="section-wrapper surface-soft">
        <div className="container">
          <div className="section-header">
            <span className="section-header-tag">Verified Results</span>
            <h2 className="section-header-title">Stories From Athletes & Members</h2>
            <p className="section-header-desc">
              See how our inclusive culture, smart training programs, and recovery protocols have transformed everyday lives.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {testimonialsData.map((t) => (
              <div key={t.id} className="card card-bordered card-p-md" style={{ backgroundColor: '#FFFFFF' }}>
                <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.75rem' }}>
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={15} fill="#EAB308" color="#EAB308" />
                  ))}
                </div>
                <p style={{ fontSize: '0.875rem', fontStyle: 'italic', marginBottom: '1.25rem', minHeight: '75px' }}>
                  "{t.text}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.85rem' }}>
                  <img src={t.avatar} alt={t.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <h5 style={{ fontSize: '0.875rem', margin: 0 }}>{t.name}</h5>
                    <p style={{ fontSize: '0.75rem', margin: 0, color: 'var(--color-secondary)', fontWeight: 600 }}>{t.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Call To Action Banner */}
      <section className="section-wrapper" style={{ paddingBottom: '2rem' }}>
        <div className="container">
          <div className="card card-p-lg" style={{ backgroundColor: 'var(--bg-accent-soft)', border: '1px solid var(--color-primary-pale)', textAlign: 'center', borderRadius: 'var(--radius-xl)' }}>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.75rem' }}>
              Ready to Experience the FlexiFit Difference?
            </h2>
            <p style={{ fontSize: '1.05rem', maxWidth: '560px', margin: '0 auto 2rem auto', color: 'var(--text-secondary)' }}>
              Join thousands of members crushing their personal bests. Sign up today and get your first consultation on us.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/register">
                <Button variant="primary" size="lg">
                  Join FlexiFit Today
                </Button>
              </Link>
              <Link to="/branches">
                <Button variant="outline" size="lg">
                  Visit a Club Near You
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

