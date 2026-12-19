import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

/* Shared Torque Talk garage emblem matching Header and Sign Up */
function FooterEmblem() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 38 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="footer-logo-svg"
      aria-hidden="true"
    >
      <path
        d="M4 16L19 6L34 16"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 14.5V30H10.5M31 14.5V30H27.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 25.5L13.5 20.5H24.5L27 25.5V28.5H11V25.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <circle cx="14.5" cy="29.5" r="2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="23.5" cy="29.5" r="2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

const STUDIO_CITIES = ['Mumbai', 'Delhi NCR', 'Bengaluru', 'Hyderabad'];

function Footer() {
  const copyTimerRef = useRef(null);

  const [contactModal, setContactModal] = useState({
    isOpen: false,
    phone: '',
    email: '',
    copiedItem: null
  });

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!contactModal.isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setContactModal((prev) => ({ ...prev, isOpen: false, copiedItem: null }));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [contactModal.isOpen]);

  const generateRandomContact = () => {
    const prefixes = ['9820', '9811', '9717', '9930', '9845', '9876', '9769', '9819'];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const part1 = Math.floor(100 + Math.random() * 900);
    const part2 = Math.floor(100 + Math.random() * 900);
    const phone = `+91 ${prefix} ${part1} ${part2}`;

    const desks = ['support', 'helpdesk', 'concierge', 'care', 'advisor', 'contact'];
    const desk = desks[Math.floor(Math.random() * desks.length)];
    const randomNum = Math.floor(100 + Math.random() * 900);
    const email = `torquetalk.${desk}${randomNum}@gmail.com`;

    return { phone, email };
  };

  const handleOpenContact = (e) => {
    e.preventDefault();
    const { phone, email } = generateRandomContact();
    setContactModal({
      isOpen: true,
      phone,
      email,
      copiedItem: null
    });
  };

  const handleCloseContact = () => {
    setContactModal((prev) => ({ ...prev, isOpen: false, copiedItem: null }));
  };

  const handleCopy = (text, type) => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(text);
    setContactModal((prev) => ({ ...prev, copiedItem: type }));
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setContactModal((prev) => ({ ...prev, copiedItem: null }));
    }, 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-wrapper">
      <div className="footer-glow" aria-hidden="true" />

      <div className="container footer-inner">
        {/* Main 4-Column Directory */}
        <div className="footer-grid">
          {/* Column 1: Brand & Studios */}
          <div className="footer-col footer-brand">
            <Link to="/" className="footer-logo-wrap" aria-label="Torque Talk Home">
              <FooterEmblem />
              <span className="footer-wordmark">
                TORQUE<span className="logo-text-talk">TALK</span>
              </span>
            </Link>
            <p className="footer-brand-desc">
              India&apos;s curated luxury automobile discovery platform. Compare verified telemetry,
              structure bespoke financing, and reserve flagship allocations with complete clarity.
            </p>
            <div className="footer-cities-row" aria-label="Studio locations">
              {STUDIO_CITIES.map((city) => (
                <span key={city} className="footer-city-chip">
                  {city}
                </span>
              ))}
            </div>
          </div>

          {/* Column 2: Showroom */}
          <div className="footer-col">
            <span className="footer-col-title">Showroom</span>
            <ul className="footer-links">
              <li>
                <Link to="/new-cars">New Car Listings</Link>
              </li>
              <li>
                <Link to="/brands">Marques &amp; Brands</Link>
              </li>
              <li>
                <Link to="/body-types">Body Types</Link>
              </li>
              <li>
                <Link to="/compare">Compare Matrix</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Client Services */}
          <div className="footer-col">
            <span className="footer-col-title">Client Services</span>
            <ul className="footer-links">
              <li>
                <Link to="/garage">Luxury Garage</Link>
              </li>
              <li>
                <Link to="/finance">Finance &amp; EMI</Link>
              </li>
              <li>
                <Link to="/book-test-drive">Book a Test Drive</Link>
              </li>
              <li>
                <button type="button" className="footer-contact-link" onClick={handleOpenContact}>
                  Direct Concierge
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Flagship Studio Contact */}
          <div className="footer-col">
            <span className="footer-col-title">Flagship Studio</span>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>123 Auto Hub, Bandra Kurla Complex, Mumbai</span>
              </div>

              <div className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span>+91 22 5555 0199</span>
              </div>

              <div className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <span>discover@torquetalk.com</span>
              </div>

              <div className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </span>
                <span>Mon – Sun · 10:00 AM – 8:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Utility Bar */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Torque Talk India Private Ltd. All Rights Reserved.</p>

          <div className="footer-bottom-links">
            <a href="#terms" onClick={(e) => e.preventDefault()}>
              Terms of Service
            </a>
            <a href="#privacy" onClick={(e) => e.preventDefault()}>
              Privacy Policy
            </a>
            <a href="#cookies" onClick={(e) => e.preventDefault()}>
              Cookie Settings
            </a>
          </div>

          <button type="button" className="footer-back-top" onClick={scrollToTop}>
            <span>Back to Top</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="19" x2="12" y2="5" />
              <polyline points="5 12 12 5 19 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Direct Contact Support Modal */}
      {contactModal.isOpen && (
        <div className="footer-contact-modal-backdrop" onClick={handleCloseContact}>
          <div
            className="footer-contact-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
          >
            <button
              type="button"
              className="btn-contact-modal-close"
              onClick={handleCloseContact}
              aria-label="Close"
            >
              ✕
            </button>

            <div className="contact-modal-badge">Direct Concierge Support</div>
            <h3 id="contact-modal-title" className="contact-modal-title">
              Contact Customer Care
            </h3>
            <p className="contact-modal-desc">
              Connect directly with an assigned Torque Talk luxury automotive specialist:
            </p>

            <div className="contact-modal-info-list">
              <div className="contact-info-block">
                <div className="contact-block-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className="contact-block-text">
                  <span className="contact-block-label">Direct Mobile Support</span>
                  <strong className="contact-block-value">{contactModal.phone}</strong>
                </div>
                <div className="contact-block-actions">
                  <button
                    type="button"
                    className="btn-contact-copy"
                    onClick={() => handleCopy(contactModal.phone, 'phone')}
                    title="Copy phone number"
                  >
                    {contactModal.copiedItem === 'phone' ? '✓ Copied' : 'Copy'}
                  </button>
                  <a
                    href={`tel:${contactModal.phone.replace(/\s+/g, '')}`}
                    className="btn-contact-action"
                  >
                    Call
                  </a>
                </div>
              </div>

              <div className="contact-info-block">
                <div className="contact-block-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className="contact-block-text">
                  <span className="contact-block-label">Dedicated Support Email</span>
                  <strong className="contact-block-value">{contactModal.email}</strong>
                </div>
                <div className="contact-block-actions">
                  <button
                    type="button"
                    className="btn-contact-copy"
                    onClick={() => handleCopy(contactModal.email, 'email')}
                    title="Copy email"
                  >
                    {contactModal.copiedItem === 'email' ? '✓ Copied' : 'Copy'}
                  </button>
                  <a href={`mailto:${contactModal.email}`} className="btn-contact-action">
                    Mail
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-modal-footer">
              <span className="concierge-hours">
                Operational 24/7 · Average response under 15 minutes
              </span>
              <button type="button" className="btn-contact-done" onClick={handleCloseContact}>
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}

export default Footer;
