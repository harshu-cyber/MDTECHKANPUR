import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MapPin, FlaskConical, Shield, Zap, Star, ChevronRight, Layers, Factory, Package, Palette, CheckCircle2, X, Sparkles, Maximize2 } from 'lucide-react';
import { getReviews, submitReview } from '../services/api';
import SEO from '../components/SEO/SEO';
import './Home.css';

/* ─── Animated Counter Hook ─── */
function useCounter(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

/* ─── Intersection Observer Hook ─── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ─── Core Offerings ─── */
const services = [
  {
    id: 1,
    icon: <Palette size={32} />,
    title: 'Color Masterbatch R&D',
    desc: 'Custom shade development for Household, Houseware, Thermoware, Pearl, Fluorescent & Marble colour masterbatches.',
    tag: 'R&D',
    color: '#c9a227',
  },
  {
    id: 2,
    icon: <Layers size={32} />,
    title: 'Filler & Engineering Compounds',
    desc: 'High-purity CaCO₃ filler masterbatches, high-heat engineering colour compounds, and rubber/shoe-sole colours.',
    tag: 'FORMULATION',
    color: '#e6b933',
  },
  {
    id: 3,
    icon: <Factory size={32} />,
    title: 'Contract Color Mixing (Theka)',
    desc: 'Skilled on-site team delivering Ready Mix Colour and contract colour blending directly at customer factories.',
    tag: 'CONTRACT',
    color: '#a07c10',
  },
  {
    id: 4,
    icon: <Package size={32} />,
    title: 'Raw Material Supply',
    desc: 'Premium PP, PE, LDPE, HDPE, PET & ABS polymer granules for smooth, consistent plastic production.',
    tag: 'SUPPLY',
    color: '#c9a227',
  },
];

const products = [
  {
    id: 1,
    img: '/img-pellets.jpg',
    title: 'Plastic Granules & Masterbatches',
    desc: 'High-quality PP, PE, PET, ABS granules, color masterbatches, filler MB, and custom engineering compounds.',
  },
  {
    id: 2,
    img: '/img-bags.jpg',
    title: 'Plastic Film & Bags Applications',
    desc: 'Colour and filler masterbatches tailored for HD/LD carry bags, courier bags, garbage bags, and tarpaulin films.',
  },
  {
    id: 3,
    img: '/img-gears.jpg',
    title: 'Engineering & Moulded Applications',
    desc: 'High-heat, UV-stable colour compounds for technical plastic parts, houseware, thermoware, rubber, and toys.',
  },
];

const testimonials = [
  {
    id: 1,
    name: 'Ramesh Agarwal',
    company: 'Agarwal Plastics, Kanpur',
    rating: 5,
    quote: 'MD TechKanpur delivered exact shade matching for our household bucket range. Great dispersion, consistent colour batch after batch, and reliable timelines!',
  },
  {
    id: 2,
    name: 'Sunil Verma',
    company: 'Verma Poly Industries',
    rating: 5,
    quote: 'Their filler masterbatch and raw material supply reduced our cost without hurting film clarity or finish. Very honest and cooperative team.',
  },
  {
    id: 3,
    name: 'Priya Textiles',
    company: 'Priya Poly Films, UP',
    rating: 5,
    quote: 'We rely on MD TechKanpur for Ready Mix Colour contract work (theka) at our factory. Consistent quality and smooth coordination across every shift.',
  },
];

/* ─── MAIN COMPONENT ─── */
const Home = () => {
  const [statsRef, statsInView] = useInView(0.3);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [allReviews, setAllReviews] = useState(testimonials);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewForm, setReviewForm] = useState({ name: '', company: '', rating: 5, quote: '' });
  const [reviewStatus, setReviewStatus] = useState('idle'); // idle | loading | success | error
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Fetch reviews on mount
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const dbReviews = await getReviews();
        // Merge fetched reviews first, then default static testimonials
        setAllReviews([...dbReviews, ...testimonials]);
      } catch (err) {
        console.error("Failed to load reviews:", err);
      }
    };
    fetchReviews();
  }, []);

  const handleReviewChange = (e) => {
    const { name, value } = e.target;
    setReviewForm(prev => ({ ...prev, [name]: name === 'rating' ? parseInt(value, 10) : value }));
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewForm.name.trim() || !reviewForm.company.trim() || !reviewForm.quote.trim()) {
      setReviewError('Please fill in all fields.');
      return;
    }
    setReviewStatus('loading');
    setReviewError('');
    try {
      const savedReview = await submitReview(reviewForm);
      setAllReviews(prev => [savedReview, ...prev]);
      setReviewStatus('success');
      setReviewForm({ name: '', company: '', rating: 5, quote: '' });
      setTimeout(() => {
        setShowReviewModal(false);
        setReviewStatus('idle');
      }, 2000);
    } catch (err) {
      setReviewStatus('error');
      setReviewError(err.message || 'Failed to submit review. Please try again.');
    }
  };

  const yearsCount   = useCounter(20, 1500, statsInView);
  const clientsCount = useCounter(500, 1800, statsInView);
  const shadesCount = useCounter(1200, 2000, statsInView);
  const citiesCount  = useCounter(30, 1400, statsInView);

  return (
    <div className="home-page-wrapper">
      <SEO 
        title="MD TechKanpur | Premium Polymer Masterbatch R&D"
        description="Your trusted partner for Plastic Color Masterbatch, Filler Masterbatch, Engineering Compounds, Rubber Colours, Raw Materials, and Contract Color Mixing (Theka) in Kanpur."
      />

      {/* ═══════════════════════════════════════
          HERO SECTION — Full banner image
          ═══════════════════════════════════════ */}
      <section className="hero-section">
        {/* Background */}
        <div className="hero-bg-image" />
        <div className="hero-overlay" />

        <div className={`container hero-container ${heroLoaded ? 'hero-loaded' : ''}`}>
          <div className="hero-content">
            {/* Badge */}
            <div className="hero-badge">
              <span className="badge-dot-pulse" />
              <span>Kanpur's Trusted Masterbatch &amp; Colour Specialist</span>
            </div>

            <h1 className="hero-main-title">
              <span className="hero-title-line1">M.D. TECHKANPUR</span>
              <span className="hero-title-accent">Innovate · Produce · Empower</span>
            </h1>

            <p className="hero-description">
              Your trusted partner for <strong>Plastic Color Masterbatch, Filler Masterbatch, Engineering Compounds, Rubber Colours, Multilayer, and Plastic Additives</strong> in Kanpur.
              Custom Shade R&amp;D · Raw Materials · Contract Color Mixing (Theka).
            </p>

            <div className="hero-actions">
              <a href="tel:7499645819" className="btn btn-primary btn-large hero-cta-primary">
                <Phone size={18} />
                Call: 7499645819
              </a>
              <Link to="/products" className="btn btn-accent btn-large hero-cta-secondary">
                View Products
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Quick trust pills */}
            <div className="hero-trust-pills">
              <span className="trust-pill"><Zap size={13} /> Fast Delivery</span>
              <span className="trust-pill"><Shield size={13} /> Quality Assured</span>
              <span className="trust-pill"><Star size={13} /> 500+ Happy Clients</span>
            </div>
          </div>

          {/* Right info card */}
          <div className="hero-info-card glass-panel-dark">
            <div className="info-card-header">
              <img src="/logo-new.png" alt="MD TechKanpur" className="info-card-logo" />
            </div>
            <div className="info-card-body">
              <h3 className="info-card-title">Masterbatch R&amp;D &amp; Colour Solutions</h3>
              <p className="info-card-sub">for Plastic &amp; Rubber Industries</p>
              <div className="info-services-list">
                {['Color & Filler Masterbatch', 'Engineering Compounds', 'Contract Mixing (Theka)', 'Raw Material Supply'].map((s, i) => (
                  <div key={i} className="info-service-row">
                    <ChevronRight size={14} className="info-chevron" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
              <div className="info-card-footer">
                <div className="info-contact-row">
                  <Phone size={14} />
                  <span>7499645819</span>
                </div>
                <div className="info-contact-row">
                  <MapPin size={14} />
                  <span>526 K, Barra Vishwa Bank, Kanpur</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="hero-scroll-cue">
          <div className="scroll-dot-bar" />
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          ANIMATED STATS BANNER
          ═══════════════════════════════════════ */}
      <section className="stats-section" ref={statsRef}>
        <div className="container stats-grid">
          <div className="stat-item">
            <span className="stat-num">{yearsCount}+</span>
            <span className="stat-lbl">Years of Experience</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">{clientsCount}+</span>
            <span className="stat-lbl">Happy Clients</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">{shadesCount}+</span>
            <span className="stat-lbl">Custom Shades Developed</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">{citiesCount}+</span>
            <span className="stat-lbl">Cities Covered</span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SERVICES SECTION
          ═══════════════════════════════════════ */}
      <section className="section services-section">
        <div className="container">
          <div className="section-header">
            <div className="gold-divider" />
            <span className="section-subtitle">What We Do</span>
            <h2 className="section-title">Our Core Offerings</h2>
            <p className="section-desc">
              From custom masterbatch R&amp;D and raw material supply to contract color mixing (theka) — MD TechKanpur
              is your trusted polymer colour partner in Kanpur &amp; beyond.
            </p>
          </div>

          <div className="services-grid">
            {services.map((svc, i) => (
              <div
                key={svc.id}
                className="service-card"
                style={{ '--card-accent': svc.color, animationDelay: `${i * 0.1}s` }}
              >
                <div className="svc-icon-wrap">{svc.icon}</div>
                <div className="svc-tag">{svc.tag}</div>
                <h3 className="svc-title">{svc.title}</h3>
                <p className="svc-desc">{svc.desc}</p>
                <div className="svc-learn-more">
                  <span>Learn More</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          BANNER STRIP (using img-banner)
          ═══════════════════════════════════════ */}
      <section className="banner-strip-section">
        <div className="banner-strip-img" />
        <div className="banner-strip-overlay">
          <div className="container banner-strip-content">
            <div className="bstrip-text">
              <h2 className="bstrip-title">Quality Colours · Better Performance</h2>
              <p className="bstrip-sub">R&amp;D &nbsp;|&nbsp; Supply &nbsp;|&nbsp; Contract Mixing (Theka)</p>
            </div>
            <div className="bstrip-actions">
              <a href="tel:7499645819" className="btn btn-primary btn-large">
                <Phone size={18} />
                7499645819
              </a>
              <Link to="/contact" className="btn btn-outline-gold btn-large">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FEATURED AD: READY MIX COLOUR PACKETS
          ═══════════════════════════════════════ */}
      <section className="promo-spotlight-section">
        <div className="container">
          <div className="promo-spotlight-card">
            <button
              type="button"
              className="promo-spotlight-poster"
              onClick={() => window.dispatchEvent(new CustomEvent('mdtech:open-promo'))}
              aria-label="Open full Ready Mix Colour Packets poster"
            >
              <img
                src="/ready-mix-colour-poster.jpg"
                alt="MD TechKanpur Ready Mix Colour Packets — 1 kg and For 25 kg Polymer"
                loading="lazy"
              />
            </button>

            <div className="promo-spotlight-body">
              <span className="promo-badge">
                <Sparkles size={13} /> Featured Product · Ready Mix Colour
              </span>
              <h2 className="promo-spotlight-title">
                Ready Mix Colour Packets — 1 kg &amp; For 25 kg Polymer
              </h2>
              <p className="promo-spotlight-desc">
                A premium quality, better colouring solution for recycling granules, household, houseware,
                thermoware, PP, HD, LD, HIPS, ABS, rubber sheets, sole, toys &amp; more. Pre-measured pouches
                for quick, uniform colour mixing with zero hassle.
              </p>

              <div className="promo-shades-grid">
                {[
                  { name: 'Green', color: '#16a34a' },
                  { name: 'Blue', color: '#1d4ed8' },
                  { name: 'Yellow', color: '#eab308' },
                  { name: 'Red', color: '#dc2626' },
                  { name: 'Parrot Green', color: '#65a30d' },
                  { name: 'Pink', color: '#ec4899' },
                  { name: 'Brown', color: '#92400e' },
                ].map((shade) => (
                  <span key={shade.name} className="promo-shade-pill">
                    <span className="promo-shade-dot" style={{ backgroundColor: shade.color }} />
                    {shade.name}
                  </span>
                ))}
              </div>

              <div className="promo-spotlight-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => window.dispatchEvent(new CustomEvent('mdtech:open-promo'))}
                >
                  <Maximize2 size={16} /> View Full Poster
                </button>
                <a href="tel:9278334399" className="btn btn-outline-gold">
                  <Phone size={16} /> Call: 9278334399
                </a>
                <Link to="/products?selected=ready-mix-colour-packet" className="btn btn-secondary">
                  Product Details <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          PRODUCTS SHOWCASE
          ═══════════════════════════════════════ */}
      <section className="section products-showcase-section">
        <div className="container">
          <div className="section-header">
            <div className="gold-divider" />
            <span className="section-subtitle">Product Range</span>
            <h2 className="section-title">What We Supply</h2>
            <p className="section-desc">
              We develop and supply plastic color masterbatches, filler masterbatches, engineering compounds,
              and raw materials — ensuring consistent quality at every step.
            </p>
          </div>

          <div className="products-showcase-grid">
            {products.map((prod, i) => (
              <div key={prod.id} className="product-showcase-card">
                <div className="psc-image-wrap">
                  <img src={prod.img} alt={prod.title} className="psc-image" loading="lazy" />
                  <div className="psc-image-overlay" />
                </div>
                <div className="psc-body">
                  <h3 className="psc-title">{prod.title}</h3>
                  <p className="psc-desc">{prod.desc}</p>
                  <Link to="/products" className="psc-link">
                    Explore <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          WHY CHOOSE US
          ═══════════════════════════════════════ */}
      <section className="section why-section section-bg-alt">
        <div className="container why-grid">
          <div className="why-left">
            <div className="gold-divider" style={{ margin: '0 0 1rem 0' }} />
            <span className="section-subtitle" style={{ textAlign: 'left', display: 'block', marginBottom: '0.75rem' }}>Why MD TechKanpur</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              Kanpur's Most Trusted<br />Colour &amp; Compound Experts
            </h2>
            <p className="section-desc" style={{ textAlign: 'left', marginBottom: '2.5rem' }}>
              With over 20 years of experience in the polymer and masterbatch industry, we bring deep colour-matching
              expertise, reliable raw material supply, and trusted B2B partnerships across Northern India.
            </p>
            <div className="why-features">
              {[
                { icon: <Palette size={20} />, title: 'Custom Shade R&D', desc: 'Exact colour development tailored to your physical samples, RAL codes, and live market demand.' },
                { icon: <Zap size={20} />, title: 'Fast Turnaround', desc: 'Quick sample matching, dependable dispatch timelines, and responsive B2B coordination.' },
                { icon: <FlaskConical size={20} />, title: 'Consistent Dispersion', desc: 'Reliable pigment dispersion and heat stability across household, film, raffia, and engineering grades.' },
                { icon: <Shield size={20} />, title: 'Trusted Contract Work', desc: 'Experienced team executing Ready Mix Colour contract mixing (theka) directly at customer factories.' },
              ].map((feat, i) => (
                <div key={i} className="why-feat-row">
                  <div className="why-feat-icon">{feat.icon}</div>
                  <div>
                    <span className="why-feat-title">{feat.title}</span>
                    <span className="why-feat-desc">{feat.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="why-right">
            <div className="why-image-stack">
              <div className="why-img-main">
                <img src="/img-banner.jpg" alt="MD TechKanpur masterbatch and polymer solutions" />
              </div>
              <div className="why-floating-badge">
                <span className="wfb-num">20+</span>
                <span className="wfb-lbl">Years of<br />Excellence</span>
              </div>
              <div className="why-floating-cert glass-panel-dark">
                <Star size={16} fill="#c9a227" color="#c9a227" />
                <span>500+ Satisfied Clients</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          TESTIMONIALS
          ═══════════════════════════════════════ */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header testimonials-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="gold-divider" />
            <span className="section-subtitle">Client Stories</span>
            <h2 className="section-title">What Our Clients Say</h2>
            <button 
              className="btn btn-outline-gold write-review-btn" 
              style={{ marginTop: '1rem', padding: '0.6rem 1.5rem', fontSize: '0.85rem' }}
              onClick={() => setShowReviewModal(true)}
            >
              Write a Review
            </button>
          </div>

          <div className="testimonials-grid">
            {allReviews.map((t, index) => (
              <div key={t._id || t.id || index} className="testimonial-card glass-panel">
                <div className="tcard-stars">
                  {'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}
                </div>
                <p className="tcard-quote">"{t.quote}"</p>
                <div className="tcard-profile">
                  <div className="tcard-avatar">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <span className="tcard-name">{t.name}</span>
                    <span className="tcard-company">{t.company}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CONTACT CTA STRIP
          ═══════════════════════════════════════ */}
      <section className="cta-strip-section">
        <div className="container cta-strip-inner">
          <div className="cta-strip-text">
            <h2 className="cta-strip-title">Need custom colours for your production line?</h2>
            <p className="cta-strip-sub">Call us today or visit our office at 526 K, Barra Vishwa Bank, Kanpur.</p>
          </div>
          <div className="cta-strip-actions">
            <a href="tel:7499645819" className="btn btn-primary btn-large">
              <Phone size={18} />
              Call: 7499645819
            </a>
            <Link to="/contact" className="btn btn-outline-gold btn-large">
              <MapPin size={18} />
              Get Directions
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          WRITE A REVIEW MODAL
          ═══════════════════════════════════════ */}
      {showReviewModal && (
        <div className="review-modal-backdrop" onClick={() => setShowReviewModal(false)}>
          <div className="review-modal-content glass-panel" onClick={(e) => e.stopPropagation()} style={{ animation: 'ani-scale-in 0.3s ease' }}>
            <div className="review-modal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-primary)', paddingBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>Share Your Experience</h3>
              <button onClick={() => setShowReviewModal(false)} style={{ color: 'var(--text-primary)', background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={24} />
              </button>
            </div>

            {reviewStatus === 'success' ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <CheckCircle2 size={48} color="var(--accent-primary)" style={{ margin: '0 auto 1rem' }} />
                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Thank You!</h4>
                <p style={{ color: 'var(--text-secondary)' }}>Your review has been published in real-time.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                {reviewError && (
                  <div style={{ color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', fontSize: '0.9rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                    {reviewError}
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label htmlFor="rev-name" style={{ fontWeight: '600', fontSize: '0.9rem' }}>Your Name *</label>
                  <input 
                    id="rev-name" 
                    name="name" 
                    type="text" 
                    required 
                    placeholder="e.g. Rajesh Kumar" 
                    value={reviewForm.name} 
                    onChange={handleReviewChange} 
                    style={{ padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-primary)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label htmlFor="rev-company" style={{ fontWeight: '600', fontSize: '0.9rem' }}>Company / Location *</label>
                  <input 
                    id="rev-company" 
                    name="company" 
                    type="text" 
                    required 
                    placeholder="e.g. Agarwal Plastics, Kanpur" 
                    value={reviewForm.company} 
                    onChange={handleReviewChange} 
                    style={{ padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-primary)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label htmlFor="rev-rating" style={{ fontWeight: '600', fontSize: '0.9rem' }}>Rating *</label>
                  <select 
                    id="rev-rating" 
                    name="rating" 
                    value={reviewForm.rating} 
                    onChange={handleReviewChange}
                    style={{ padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-primary)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                  >
                    <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
                    <option value="4">⭐⭐⭐⭐ (4/5)</option>
                    <option value="3">⭐⭐⭐ (3/5)</option>
                    <option value="2">⭐⭐ (2/5)</option>
                    <option value="1">⭐ (1/5)</option>
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label htmlFor="rev-quote" style={{ fontWeight: '600', fontSize: '0.9rem' }}>Your Review *</label>
                  <textarea 
                    id="rev-quote" 
                    name="quote" 
                    rows="4" 
                    required 
                    placeholder="Describe your experience with our masterbatches, raw materials, or contract colour mixing..." 
                    value={reviewForm.quote} 
                    onChange={handleReviewChange}
                    style={{ padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-primary)', background: 'var(--bg-primary)', color: 'var(--text-primary)', resize: 'vertical' }}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  disabled={reviewStatus === 'loading'} 
                  style={{ width: '100%', marginTop: '0.5rem', justifyContent: 'center' }}
                >
                  {reviewStatus === 'loading' ? 'Submitting...' : 'Publish Review'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default Home;
