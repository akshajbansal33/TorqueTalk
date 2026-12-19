import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import { useGarage } from '../context/GarageContext';
import { useAuth } from '../context/AuthContext';
import GarageDrawer from './GarageDrawer';
import './Header.css';

/*
  Header Component
  - Left: Slide-out Menu drawer (Body Types, Garage, Finance, New Cars, About Us, Admin Dashboard)
  - Center: Garage-inspired Torque Talk logo & wordmark
  - Right: Garage icon, Theme toggle, and Sign Up / User profile
  - Floats transparently over the Home hero video section
*/
function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const { compareToast } = useCompare();
  const { garageItems, toastNotification } = useGarage();
  const { currentUser, isAdmin, logout } = useAuth();
  const activeToast = toastNotification || compareToast;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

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

  const menuLinks = [
    { to: '/body-types', label: 'Body Types' },
    { to: '/garage', label: garageItems.length > 0 ? `Garage (${garageItems.length})` : 'Garage' },
    { to: '/finance', label: 'Finance' },
    { to: '/new-cars', label: 'New Cars' },
    { to: '/book-test-drive', label: 'Book a Test Drive' }
  ];

  if (isAdmin) {
    menuLinks.push({ to: '/dashboard', label: 'Dashboard' });
  }

  return (
    <header
      className={`header-wrapper ${isHome ? 'is-home' : 'is-subpage'} ${
        isScrolled ? 'is-scrolled' : 'is-top'
      } ${isMenuOpen ? 'menu-open' : ''}`}
    >
      <div className="header-container container">
        {/* LEFT: Menu Trigger Button */}
        <div className="header-left">
          <button
            type="button"
            className={`left-menu-btn ${isMenuOpen ? 'open' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMenuOpen}
          >
            <span className="menu-bars" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
            <span className="left-menu-label">Menu</span>
          </button>
        </div>

        {/* CENTER: Garage-Inspired Torque Talk Logo */}
        <div className="header-center">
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
            </div>
            <div className="brand-text">
              <span className="brand-title">TORQUE</span>
              <span className="brand-tag">TALK</span>
            </div>
          </Link>
        </div>

        {/* RIGHT: Sign Up Icon / User Profile */}
        <div className="header-right">
          {currentUser ? (
            <div className="user-profile-header">
              <span className="user-avatar-badge">
                {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
              </span>
              <span className="user-name desktop-only-action">
                Hi, {currentUser.name.split(' ')[0]}
              </span>
              <button type="button" className="logout-btn desktop-only-action" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="login-btn login-icon-only"
              onClick={() => navigate('/signup')}
              aria-label="Sign Up"
              title="Sign Up"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Left Slide-Down / Drawer Navigation Menu */}
      {isMenuOpen && (
        <div
          className="left-menu-backdrop"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}
      <nav
        className={`left-menu-drawer ${isMenuOpen ? 'open' : ''}`}
        aria-label="Main Navigation"
      >
        <div className="left-menu-drawer-header">
          <span className="left-menu-drawer-title">Navigation</span>
          <button
            type="button"
            className="left-menu-close"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close Menu"
          >
            ✕
          </button>
        </div>

        <ul className="mobile-nav-links">
          {menuLinks.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `mobile-nav-link ${item.to === '/dashboard' ? 'menu-admin-link' : ''} ${
                    isActive ? 'active' : ''
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                <span>{item.label}</span>
                {item.to === '/dashboard' && (
                  <span className="menu-admin-badge" aria-hidden="true">
                    Admin
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="mobile-actions">
          <button
            type="button"
            className="theme-toggle-btn-mobile"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
          >
            <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
          </button>

          {currentUser && (
            <div className="mobile-user-profile">
              <span className="user-name-mobile">Signed in as {currentUser.name}</span>
              <button type="button" className="logout-btn-mobile" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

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
