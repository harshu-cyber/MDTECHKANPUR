import React, { useEffect, useState, useCallback } from 'react';
import { X, Phone, MessageSquare, Sparkles, Package, CheckCircle2, Maximize2 } from 'lucide-react';
import './PromoPopup.css';

const SHADES = [
  { name: 'Green', color: '#16a34a' },
  { name: 'Blue', color: '#1d4ed8' },
  { name: 'Yellow', color: '#eab308' },
  { name: 'Red', color: '#dc2626' },
  { name: 'Parrot Green', color: '#65a30d' },
  { name: 'Pink', color: '#ec4899' },
  { name: 'Brown', color: '#92400e' },
];

const PromoPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    try {
      sessionStorage.setItem('mdtech_promo_seen', '1');
    } catch {
      // ignore storage errors
    }
  }, []);

  // Auto-open once per browser session
  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem('mdtech_promo_seen') === '1';
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // Listen for manual open trigger from Home ad banner
  useEffect(() => {
    const handler = () => openModal();
    window.addEventListener('mdtech:open-promo', handler);
    return () => window.removeEventListener('mdtech:open-promo', handler);
  }, [openModal]);

  // Close on Escape key & lock background scroll when open
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  const waMessage = encodeURIComponent(
    'Hello MD TechKanpur, I want to inquire about your Ready Mix Colour Packets (1 kg & For 25 kg Polymer). Please share available shades and pricing.'
  );

  return (
    <div
      className="promo-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-popup-title"
      onClick={closeModal}
    >
      <div className="promo-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="promo-close-btn"
          onClick={closeModal}
          aria-label="Close advertisement popup"
        >
          <X size={20} />
        </button>

        <div className="promo-poster-col">
          <a
            href="/ready-mix-colour-poster.jpg"
            target="_blank"
            rel="noopener noreferrer"
            className="promo-poster-link"
            title="Open full poster image"
          >
            <img
              src="/ready-mix-colour-poster.jpg"
              alt="MD TechKanpur Ready Mix Colour Packets — 1 kg and For 25 kg Polymer"
              className="promo-poster-img"
            />
            <span className="promo-zoom-pill">
              <Maximize2 size={13} /> Full Poster
            </span>
          </a>
        </div>

        <div className="promo-info-col">
          <span className="promo-badge">
            <Sparkles size={13} /> New Launch · Ready Mix Colour
          </span>

          <h2 id="promo-popup-title" className="promo-title">
            Ready Mix Colour Packets
          </h2>

          <p className="promo-subtitle">
            A premium quality, better colouring solution — pre-measured packets for uniform,
            hassle-free colour mixing across plastic &amp; rubber applications.
          </p>

          <div className="promo-packs-row">
            <div className="promo-pack-chip">
              <Package size={16} />
              <div>
                <strong>1 kg.</strong>
                <span>Standard Packet</span>
              </div>
            </div>
            <div className="promo-pack-chip">
              <Package size={16} />
              <div>
                <strong>For 25 kg Polymer</strong>
                <span>Pre-Measured Dose</span>
              </div>
            </div>
          </div>

          <div className="promo-section-block">
            <span className="promo-label">Available Shades</span>
            <div className="promo-shades-grid">
              {SHADES.map((shade) => (
                <span key={shade.name} className="promo-shade-pill">
                  <span className="promo-shade-dot" style={{ backgroundColor: shade.color }} />
                  {shade.name}
                </span>
              ))}
            </div>
          </div>

          <div className="promo-section-block">
            <span className="promo-label">Applications</span>
            <p className="promo-apps-text">
              <CheckCircle2 size={14} className="promo-check" />
              Recycling granules, household, houseware, thermoware, PP, HD, LD, HIPS, ABS, rubber sheets, sole, toys &amp; more.
            </p>
          </div>

          <div className="promo-actions">
            <a
              href={`https://wa.me/917499645819?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn promo-btn-wa"
            >
              <MessageSquare size={16} />
              Order on WhatsApp
            </a>
            <a href="tel:9278334399" className="btn btn-primary promo-btn-call">
              <Phone size={16} />
              9278334399
            </a>
          </div>

          <div className="promo-footer-contacts">
            <a href="tel:9278334399">+91 9278334399</a>
            <span>·</span>
            <a href="tel:7499645819">+91 7499645819</a>
            <span>·</span>
            <a href="mailto:m.d.techkanpur@gmail.com">m.d.techkanpur@gmail.com</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromoPopup;
