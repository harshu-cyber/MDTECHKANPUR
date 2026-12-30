import React from 'react';
import { Palette, ShieldCheck, FlaskConical, Package, Zap } from 'lucide-react';
import SEO from '../components/SEO/SEO';
import './InfrastructurePage.css';

const facilities = [
  {
    id: 'color-matching-lab',
    name: 'Colour Matching & Shade R&D Lab',
    specs: [
      'Matching Capability: Custom shade development from physical samples & RAL codes',
      'Sectors Served: Household, Houseware, Thermoware, Tarpaulin, Raffia & Toys',
      'Special Effects: Pearl, fluorescent, marble, metallic & solid masterbatch shades',
      'Light Booth Review: Visual verification under daylight & indoor light conditions',
      'Turnaround: Rapid sample batch trials tailored to live market demand'
    ],
    desc: 'The heart of our R&D capabilities — focused on developing vibrant, accurate, and repeatable custom shades matching your exact polymer base and end-product finish.',
    icon: Palette
  },
  {
    id: 'raw-material-warehouse',
    name: 'Masterbatch & Raw Material Warehouse',
    specs: [
      'Inventory Range: Color MB, Filler MB, Engineering Compounds & Virgin/Recycled Granules',
      'Polymer Grades: PP (Homo & Co), LDPE, LLDPE, HDPE, ABS, PET & EVA',
      'Packaging: Moisture-proof 25 kg laminated sacks & bulk lot storage',
      'Storage Standards: Clean, dry, segregated racking to avoid contamination',
      'Dispatch: Reliable turnaround across Kanpur and Northern India'
    ],
    desc: 'We maintain organized, moisture-protected stock of standard carrier resins, filler masterbatches, and repeat customer shades to ensure steady supply without production delays.',
    icon: Package
  },
  {
    id: 'formulation-testing',
    name: 'Dispersion & Formulation Testing Unit',
    specs: [
      'Focus Area: Uniform pigment dispersion and filter-test consistency',
      'Carrier Compatibility: Matched melt behaviour for clean film & moulding output',
      'Filler Validation: Calcium carbonate loading balance for strength & opacity',
      'Dosage Optimization: Calibrating 1% – 4% let-down ratios for cost efficiency',
      'Batch Logging: Formula records archived for exact repeat orders'
    ],
    desc: 'Proper dispersion eliminates streaks, specking, and colour drift. Every formulation is checked for smooth melt distribution and consistent performance across applications.',
    icon: FlaskConical
  },
  {
    id: 'thermal-uv-qc',
    name: 'Thermal Stability & Light-Fastness Checks',
    specs: [
      'Heat Resistance: Verifying colour integrity across 180°C to 320°C ranges',
      'Outdoor Grades: UV-stabilized formulations for tarpaulin, raffia & piping',
      'Migration Check: Non-bleeding pigment verification for rubber & footwear soles',
      'Shade Tolerance: Strict comparison against master sample standards',
      'Compliance Options: RoHS & REACH aligned colour systems on request'
    ],
    desc: 'High-heat moulding and outdoor applications demand pigments that retain brilliance without fading or migrating. We validate thermal and weather stability before bulk approval.',
    icon: Zap
  },
  {
    id: 'contract-operations-desk',
    name: 'Contract Colour Mixing (Theka) Coordination',
    specs: [
      'Operating Model: On-site Ready Mix Colour work at customer factories',
      'Skilled Team: Trained colour specialists supervising shift-wise mixing',
      'Consistency Focus: Shade tracking across bulk runs and repeat batches',
      'Applications: Household, Houseware, Thermoware, Rubber & Packaging units',
      'Support: Direct coordination with MD TechKanpur leadership'
    ],
    desc: 'Our contract operations desk manages on-site Ready Mix Colour teams deployed across client factories — ensuring steady output, accurate shade matching, and disciplined handling.',
    icon: ShieldCheck
  }
];

const InfrastructurePage = () => {
  return (
    <div className="infrastructure-page-wrapper ani-fade-in">
      <SEO 
        title="R&D & Quality Infrastructure | MD TechKanpur"
        description="Explore MD TechKanpur's colour matching lab, dispersion testing, thermal QC, and raw material warehousing supporting masterbatches and contract color mixing (theka) in Kanpur."
      />

      {/* Hero */}
      <section className="infra-hero">
        <div className="container">
          <span className="section-subtitle">R&amp;D &amp; Quality Capabilities</span>
          <h1 className="infra-hero-title">Colour Lab &amp; Quality Infrastructure</h1>
          <p className="infra-hero-desc">
            From custom shade development and dispersion validation to moisture-controlled raw material storage and contract mixing coordination — built for consistent polymer colour performance.
          </p>
        </div>
      </section>

      {/* Facility Overview Strip */}
      <section className="infra-overview-section">
        <div className="container overview-grid glass-panel">
          <div className="overview-stat">
            <span className="ov-number">20+</span>
            <span className="ov-label">Years Industry Experience</span>
          </div>
          <div className="overview-stat">
            <span className="ov-number">1,200+</span>
            <span className="ov-label">Custom Shades Developed</span>
          </div>
          <div className="overview-stat">
            <span className="ov-number">500+</span>
            <span className="ov-label">Satisfied B2B Clients</span>
          </div>
          <div className="overview-stat">
            <span className="ov-number">100%</span>
            <span className="ov-label">Batch Shade Verification</span>
          </div>
        </div>
      </section>

      {/* Facilities Showcase */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Capabilities &amp; Facilities</span>
            <h2 className="section-title">R&amp;D &amp; Quality Control Setup</h2>
            <p className="section-desc">
              Dedicated colour matching, formulation testing, storage discipline, and on-site contract mixing coordination to support plastic and rubber manufacturers across Northern India.
            </p>
          </div>

          <div className="machines-grid">
            {facilities.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className={`machine-card glass-panel ${idx % 2 === 0 ? '' : 'card-reversed'}`}>
                  <div className="machine-meta">
                    <div className="machine-icon-wrapper">
                      <Icon size={26} />
                    </div>
                    <div className="machine-header">
                      <h3 className="machine-name">{item.name}</h3>
                      <p className="machine-desc">{item.desc}</p>
                    </div>
                  </div>
                  <div className="machine-specs-list">
                    {item.specs.map((spec, i) => (
                      <div key={i} className="machine-spec-row">
                        <span className="spec-dot"></span>
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality Control Lab Strip */}
      <section className="section section-bg-alt qc-strip">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Quality Assurance</span>
            <h2 className="section-title">5-Stage Colour &amp; Batch Validation</h2>
            <p className="section-desc">
              Every custom masterbatch shade and production lot follows a disciplined 5-stage check before approval and dispatch — ensuring reliable consistency in your products.
            </p>
          </div>
          <div className="qc-stages-timeline">
            {[
              { step: '01', title: 'Sample & Polymer Analysis', desc: 'Review the target physical shade or RAL code alongside the customer’s carrier resin and end-use requirement.' },
              { step: '02', title: 'Pigment & Additive Formulation', desc: 'Select suitable high-strength pigments, fillers, and stabilizers matched to processing temperature and opacity targets.' },
              { step: '03', title: 'Trial Blending & Dispersion Check', desc: 'Run sample batch checks to verify uniform colour distribution with zero specking, streaks, or pinholes.' },
              { step: '04', title: 'Shade & Thermal Verification', desc: 'Compare sample output against master standard under lighting review and verify thermal/light-fastness performance.' },
              { step: '05', title: 'Batch Record & Dispatch', desc: 'Archive exact formulation specs for future repeat orders and pack moisture-protected 25 kg bags for timely dispatch.' },
            ].map((stage) => (
              <div key={stage.step} className="qc-stage-item glass-panel">
                <span className="qc-step-badge">{stage.step}</span>
                <h3 className="qc-stage-title">{stage.title}</h3>
                <p className="qc-stage-desc">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default InfrastructurePage;
