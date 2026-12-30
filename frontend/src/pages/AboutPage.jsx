import React from 'react';
import { ShieldCheck, Recycle, Layers, Landmark, Award, Zap, FlaskConical } from 'lucide-react';
import SEO from '../components/SEO/SEO';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page-wrapper ani-fade-in">
      <SEO 
        title="About Us | MD TechKanpur"
        description="Learn about MD TechKanpur, Kanpur's trusted Plastic Color Masterbatch R&D, Engineering Compounds, Raw Material supplier, and Contract Color Mixing (Theka) partner."
      />
      {/* 1. Page Header Hero */}
      <section className="about-hero-section">
        <div className="container">
          <span className="section-subtitle">Corporate Profile</span>
          <h1 className="about-hero-title">MD TechKanpur</h1>
          <p className="about-hero-desc">
            For over 20 years of combined polymer expertise, we have been delivering colour masterbatch R&amp;D, engineering compounds, raw materials, and contract color mixing (theka) across Kanpur and Northern India.
          </p>
        </div>
      </section>

      {/* 2. Profile Summary & Executive Message */}
      <section className="section">
        <div className="container grid-2 profile-grid">
          <div className="profile-content">
            <h2 className="about-section-title">The Foundation of MD TechKanpur</h2>
            <p className="about-paragraph">
              MD TechKanpur was established with a singular mission: to elevate the colour consistency, finish quality, and cost efficiency of plastic and rubber manufacturers through dedicated Masterbatch R&amp;D, engineering colour compounds, and dependable raw material supply.
            </p>
            <p className="about-paragraph">
              Operating from Kanpur, Uttar Pradesh, we serve Household, Houseware, Thermoware, Tarpaulin, Raffia, Footwear, Toy, and Engineering plastic units. Alongside custom colour development, our skilled team executes on-site contract color mixing (theka) for consistent Ready Mix Colour output.
            </p>
            
            {/* Executive Quote */}
            <div className="quote-box glass-panel">
              <p className="quote-text">
                "Our B2B partners don't just order colour masterbatches; they trust us for shade accuracy, batch-to-batch consistency, and dependable production results. Every custom colour and filler formulation is verified for dispersion and thermal performance before delivery."
              </p>
              <span className="quote-author">- Technical Operations Directorate, MD TechKanpur</span>
            </div>
          </div>

          <div className="profile-visuals flex-center">
            <div className="profile-stats-card glass-panel shimmer-bg">
              <span className="stats-header-title">R&amp;D Competence &amp; Standards</span>
              
              <div className="compliance-row">
                <FlaskConical size={20} color="#c9a227" />
                <div>
                  <span className="compliance-name">Custom Shade Development</span>
                  <span className="compliance-desc">Accurate colour matching against physical samples, RAL codes, and market trends.</span>
                </div>
              </div>

              <div className="compliance-row">
                <Award size={20} color="#e6b933" />
                <div>
                  <span className="compliance-name">Batch Dispersion &amp; Heat QC</span>
                  <span className="compliance-desc">Checking pigment dispersion, opacity, thermal stability, and carrier compatibility.</span>
                </div>
              </div>

              <div className="compliance-row">
                <ShieldCheck size={20} color="#25d366" />
                <div>
                  <span className="compliance-name">Consistent Raw Material Supply</span>
                  <span className="compliance-desc">Clean PP, PE, LDPE, HDPE, ABS &amp; PET granules sourced from dependable channels.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Four Core Corporate Pillars */}
      <section className="section section-bg-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Operational Creed</span>
            <h2 className="section-title">Our Corporate Pillars</h2>
            <p className="section-desc">
              How we drive continuous value, colour research, and long-term customer partnerships.
            </p>
          </div>

          <div className="grid-4 pillars-grid">
            <div className="pillar-card glass-panel">
              <div className="pillar-icon"><Layers size={24} /></div>
              <h3 className="pillar-title">Formulation Integrity</h3>
              <p className="pillar-desc">Reliable pigment and filler loading standards configured for clean dispersion, vibrant finish, and consistent production output.</p>
            </div>

            <div className="pillar-card glass-panel">
              <div className="pillar-icon"><Zap size={24} /></div>
              <h3 className="pillar-title">Contract Mixing (Theka)</h3>
              <p className="pillar-desc">Skilled on-site Ready Mix Colour teams supporting factories with steady shift-wise quality and smooth shade transitions.</p>
            </div>

            <div className="pillar-card glass-panel">
              <div className="pillar-icon"><Recycle size={24} /></div>
              <h3 className="pillar-title">Eco-Efficient Blends</h3>
              <p className="pillar-desc">Developing masterbatches and additive blends compatible with recycled polymers and modern sustainable plastic requirements.</p>
            </div>

            <div className="pillar-card glass-panel">
              <div className="pillar-icon"><Landmark size={24} /></div>
              <h3 className="pillar-title">Transparent Partnership</h3>
              <p className="pillar-desc">Fair pricing, dependable raw material schedules, honest quality testing, and prompt customer communication.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Green Initiative (Bio & Circular Economy focus) */}
      <section className="section green-initiative-section">
        <div className="green-overlay"></div>
        <div className="container green-container">
          <div className="green-content glass-panel">
            <div className="green-badge">
              <Recycle size={14} />
              <span>Sustainable Polymer Formulations</span>
            </div>
            <h2 className="green-title">Developing for Circular Economics</h2>
            <p className="green-desc">
              MD TechKanpur actively develops colour masterbatches and additive formulations compatible with recycled polyolefins and bio-polymer compounds — helping converters meet evolving quality and sustainability standards.
            </p>
            <ul className="green-bullets">
              <li>Compatible carrier systems tailored for recycled PP, LDPE, and HDPE blends.</li>
              <li>Low-dosage, high-strength pigment formulations that reduce additive waste per batch.</li>
              <li>RoHS and REACH compliant colour options available for export-oriented applications.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
