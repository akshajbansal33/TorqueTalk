import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import { useGarage } from '../context/GarageContext';
import { useAuth } from '../context/AuthContext';
import GarageDrawer from './GarageDrawer';
import './Header.css';

/*
  Header Component
  - Multi-page SPA navigation layout (Syllabus Module 1)
  - Clean, adaptive transparent glassmorphism with scroll detection
  - Bespoke automotive brand identity & vector emblem
  - Theme switching & user session management
*/
function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const { compareToast } = useCompare();
  const { garageItems, openDrawer, toastNotification } = useGarage();
  const { currentUser, isAdmin, logout } = useAuth();
  const activeToast = toastNotification || compareToast;

  // Toggle mobile navigation drawer
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Scroll detection for transparent -> frosted header transition
  const [isScrolled, setIsScrolled] = useState(false);

  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate('/');
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleLogoClick = (e) => {
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className={`header-wrapper ${isHome ? 'is-home' : 'is-subpage'} ${isScrolled ? 'is-scrolled' : 'is-top'}`}>
      <div className="header-container container">
        {/* Brand Logo - Garage-Inspired Automotive Emblem */}
        <Link to="/" className="logo-link" onClick={handleLogoClick} aria-label="Torque Talk Home">
          <div className="logo-emblem">
            <svg
              width="38"
              height="38"
              viewBox="0 0 38 38"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="logo-emblem-svg"
            >
              {/* Clean garage roofline arch */}
              <path
                d="M4 16L19 6L34 16"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Garage pillars */}
              <path
                d="M7 14.5V30H10.5M31 14.5V30H27.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Minimalist performance car silhouette inside garage */}
              <path
                d="M11 25.5L13.5 20.5H24.5L27 25.5V28.5H11V25.5Z"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <circle cx="14.5" cy="29.5" r="2" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="23.5" cy="29.5" r="2" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-title">TORQUE</span>
            <span className="brand-tag">TALK</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <ul className="nav-links">
            <li>
              <NavLink
                to="/body-types"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Body Types
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/budgets"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Budgets
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about-us"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/finance"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Finance
              </NavLink>
            </li>
            {isAdmin && (
              <li>
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  Dashboard
                </NavLink>
              </li>
            )}
          </ul>
        </nav>

        {/* Global Action items */}
        <div className="header-actions desktop-nav">
          {/* Luxury Garage Cart Trigger Button */}
          <button
            type="button"
            className="garage-trigger-btn"
            onClick={openDrawer}
            aria-label="Open Luxury Garage"
            title="View Luxury Garage & Saved Allocations"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M2 3h3l2.2 11.2a1.5 1.5 0 0 0 1.5 1.3h9.6a1.5 1.5 0 0 0 1.4-1.1L21 7H6" />
            </svg>
            {garageItems.length > 0 && (
              <span className="garage-badge-count">{garageItems.length}</span>
            )}
          </button>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>

          {currentUser ? (
            <div className="user-profile-header">
              <span className="user-avatar-badge">
                {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
              </span>
              <span className="user-name">Hi, {currentUser.name.split(' ')[0]}</span>
              <button type="button" className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <button type="button" className="login-btn" onClick={() => navigate('/signup')}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>Sign Up</span>
            </button>
          )}
        </div>

        {/* Hamburger menu button for smaller screens */}
        <button
          type="button"
          className={`menu-toggle ${isMenuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Close Menu' : 'Open Menu'}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Drawer (Clean frosted glass backdrop) */}
      <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          <li>
            <NavLink
              to="/body-types"
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Body Types
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/budgets"
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Budgets
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about-us"
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/garage"
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Luxury Garage {garageItems.length > 0 && `(${garageItems.length})`}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/finance"
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Finance & EMI
            </NavLink>
          </li>
          {isAdmin && (
            <li>
              <NavLink
                to="/dashboard"
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </NavLink>
            </li>
          )}
        </ul>

        <div className="mobile-actions">
          <button
            type="button"
            className="theme-toggle-btn-mobile"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
                <span>Dark Mode</span>
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
                <span>Light Mode</span>
              </>
            )}
          </button>

          {currentUser ? (
            <div className="mobile-user-profile">
              <span className="user-name-mobile">Signed in as {currentUser.name}</span>
              <button type="button" className="logout-btn-mobile" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="login-btn"
              onClick={() => { setIsMenuOpen(false); navigate('/signup'); }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>Sign Up</span>
            </button>
          )}
        </div>
      </div>

      {/* Global Slide-Over Luxury Garage Cart Drawer */}
      <GarageDrawer />

      {/* Global Toast Notification Banner */}
      {activeToast && (
        <div className={`global-toast-banner toast-${activeToast.type}`} role="status">
          <div className="toast-dot"></div>
          <span className="toast-msg">{activeToast.message}</span>
        </div>
      )}
    </header>
  );
}

export default Header;
