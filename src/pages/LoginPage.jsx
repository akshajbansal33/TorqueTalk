import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LoginPage.css';

/* Shared Torque Talk garage emblem matching the site Header */
function BrandEmblem({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 38 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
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

function EyeIcon({ visible }) {
  if (visible) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function LoginPage() {
  const navigate = useNavigate();
  const { currentUser, isAdmin, signupCustomer, loginAdmin, logout } = useAuth();
  const redirectTimerRef = useRef(null);

  // Section 1: User Sign Up state
  const [signupData, setSignupData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [signupError, setSignupError] = useState('');
  const [signupSuccess, setSignupSuccess] = useState('');

  // Section 2: Admin Login state
  const [adminData, setAdminData] = useState({
    email: '',
    password: ''
  });
  const [adminError, setAdminError] = useState('');
  const [adminSuccess, setAdminSuccess] = useState('');

  // Password visibility toggles
  const [showPassword, setShowPassword] = useState({
    signup: false,
    confirm: false,
    admin: false
  });

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const scheduleRedirect = (path) => {
    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current);
    }
    redirectTimerRef.current = setTimeout(() => {
      navigate(path);
    }, 800);
  };

  const toggleVisibility = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdminChange = (e) => {
    const { name, value } = e.target;
    setAdminData((prev) => ({ ...prev, [name]: value }));
  };

  // Section 1 submit: Customer Sign Up
  const handleSignupSubmit = (e) => {
    e.preventDefault();
    setSignupError('');
    setSignupSuccess('');

    const result = signupCustomer(signupData);
    if (!result.ok) {
      setSignupError(result.error);
      return;
    }

    setSignupSuccess(`Welcome to Torque Talk, ${result.user.name}! Redirecting...`);
    setSignupData({ fullName: '', email: '', password: '', confirmPassword: '' });
    scheduleRedirect('/');
  };

  // Section 2 submit: Admin Login
  const handleAdminSubmit = (e) => {
    e.preventDefault();
    setAdminError('');
    setAdminSuccess('');

    const result = loginAdmin(adminData);
    if (!result.ok) {
      setAdminError(result.error);
      return;
    }

    setAdminSuccess('Admin authentication successful. Redirecting to Dashboard...');
    setAdminData({ email: '', password: '' });
    scheduleRedirect('/dashboard');
  };

  const handleLogout = () => {
    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current);
    }
    logout();
    setSignupError('');
    setSignupSuccess('');
    setAdminError('');
    setAdminSuccess('');
  };

  return (
    <div className="login-page-container">
      {/* Left cinematic video showcase featuring mc.webm */}
      <aside className="login-side-image" aria-label="Torque Talk Showroom Showcase">
        <video
          className="login-side-video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/video/mc.webm" type="video/webm" />
          Your browser does not support the video tag.
        </video>
        <div className="login-side-overlay" aria-hidden="true" />
        <div className="login-side-vignette" aria-hidden="true" />

        {/* Minimal floating brand bar over video */}
        <div className="login-hero-topbar">
          <button
            type="button"
            className="login-hero-brand"
            onClick={() => navigate('/')}
            aria-label="Torque Talk Home"
          >
            <span className="login-hero-emblem">
              <BrandEmblem size={32} />
            </span>
            <span className="login-hero-wordmark">
              TORQUE<span>TALK</span>
            </span>
          </button>

          <div className="login-hero-pill">
            <span className="login-hero-dot" aria-hidden="true" />
            <span>Private Showroom</span>
          </div>
        </div>
      </aside>

      {/* Right luxury obsidian authentication panel */}
      <main className="login-side-form">
        <div className="login-ambient-glow" aria-hidden="true" />

        <div className="login-form-card">
          {/* Top utility row */}
          <div className="login-top-row">
            <button
              type="button"
              className="login-back-btn"
              onClick={() => navigate('/')}
              title="Back to Home"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Back to Home</span>
            </button>
            <span className="login-portal-tag">Members Portal</span>
          </div>

          {/* Form Header */}
          <header className="login-header">
            <button
              type="button"
              className="login-logo-row"
              onClick={() => navigate('/')}
            >
              <span className="login-logo-icon">
                <BrandEmblem size={26} />
              </span>
              <span className="login-brand-wordmark">
                Torque<span className="logo-accent">Talk</span>
              </span>
            </button>
            <h1 className="login-page-heading">Sign Up</h1>
            <p className="login-subtitle">
              Create your customer profile or sign in as an authorized administrator.
            </p>
          </header>

          {/* Active Session Banner if already signed in */}
          {currentUser && (
            <div className="active-session-card" role="region" aria-label="Active Session">
              <div className="active-session-info">
                <span className={`session-role-pill ${isAdmin ? 'role-admin' : 'role-customer'}`}>
                  <span className="session-dot" aria-hidden="true" />
                  {isAdmin ? 'Admin Session' : 'Customer Session'}
                </span>
                <strong>{currentUser.name}</strong>
                <span className="session-email">{currentUser.email}</span>
              </div>
              <div className="active-session-actions">
                {isAdmin && (
                  <button
                    type="button"
                    className="btn-session-dashboard"
                    onClick={() => navigate('/dashboard')}
                  >
                    Open Dashboard
                  </button>
                )}
                <button type="button" className="btn-session-logout" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </div>
          )}

          {/* Section 1: User Sign Up */}
          <section className="auth-section" aria-labelledby="user-signup-heading">
            <div className="auth-section-header">
              <div className="auth-section-title-group">
                <span className="auth-section-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="8.5" cy="7" r="4" />
                    <line x1="20" y1="8" x2="20" y2="14" />
                    <line x1="23" y1="11" x2="17" y2="11" />
                  </svg>
                </span>
                <h2 id="user-signup-heading" className="auth-section-title">
                  User Sign Up
                </h2>
              </div>
              <span className="auth-section-badge">Customer Access</span>
            </div>

            {signupError && (
              <div className="login-error-msg" role="alert">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{signupError}</span>
              </div>
            )}
            {signupSuccess && (
              <div className="login-success-msg" role="status">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <span>{signupSuccess}</span>
              </div>
            )}

            <form onSubmit={handleSignupSubmit} noValidate>
              <div className="login-form-group">
                <label className="login-label" htmlFor="signup-fullName">
                  Full Name
                </label>
                <div className="login-input-wrapper">
                  <span className="input-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <input
                    id="signup-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    className="login-input"
                    placeholder="Aarav Sharma"
                    value={signupData.fullName}
                    onChange={handleSignupChange}
                  />
                </div>
              </div>

              <div className="login-form-group">
                <label className="login-label" htmlFor="signup-email">
                  Email
                </label>
                <div className="login-input-wrapper">
                  <span className="input-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </span>
                  <input
                    id="signup-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="login-input"
                    placeholder="aarav@example.com"
                    value={signupData.email}
                    onChange={handleSignupChange}
                  />
                </div>
              </div>

              <div className="auth-two-col">
                <div className="login-form-group">
                  <label className="login-label" htmlFor="signup-password">
                    Password
                  </label>
                  <div className="login-input-wrapper">
                    <span className="input-icon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    </span>
                    <input
                      id="signup-password"
                      name="password"
                      type={showPassword.signup ? 'text' : 'password'}
                      autoComplete="new-password"
                      className="login-input login-input-has-toggle"
                      placeholder="Min. 6 chars"
                      value={signupData.password}
                      onChange={handleSignupChange}
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => toggleVisibility('signup')}
                      aria-label={showPassword.signup ? 'Hide signup password' : 'Show signup password'}
                    >
                      <EyeIcon visible={showPassword.signup} />
                    </button>
                  </div>
                </div>

                <div className="login-form-group">
                  <label className="login-label" htmlFor="signup-confirmPassword">
                    Confirm Password
                  </label>
                  <div className="login-input-wrapper">
                    <span className="input-icon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                    </span>
                    <input
                      id="signup-confirmPassword"
                      name="confirmPassword"
                      type={showPassword.confirm ? 'text' : 'password'}
                      autoComplete="new-password"
                      className="login-input login-input-has-toggle"
                      placeholder="Re-enter"
                      value={signupData.confirmPassword}
                      onChange={handleSignupChange}
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => toggleVisibility('confirm')}
                      aria-label={showPassword.confirm ? 'Hide confirm password' : 'Show confirm password'}
                    >
                      <EyeIcon visible={showPassword.confirm} />
                    </button>
                  </div>
                </div>
              </div>

              <button type="submit" className="login-btn-submit">
                <span>Create Customer Account</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </form>
          </section>

          <div className="auth-divider">
            <span>Authorized Personnel</span>
          </div>

          {/* Section 2: Admin Login */}
          <section className="auth-section auth-section-admin" aria-labelledby="admin-login-heading">
            <div className="auth-section-header">
              <div className="auth-section-title-group">
                <span className="auth-section-icon auth-section-icon-admin" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
                <h2 id="admin-login-heading" className="auth-section-title">
                  Admin Login
                </h2>
              </div>
              <span className="auth-section-badge auth-section-badge-admin">Restricted</span>
            </div>

            {adminError && (
              <div className="login-error-msg" role="alert">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{adminError}</span>
              </div>
            )}
            {adminSuccess && (
              <div className="login-success-msg" role="status">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <span>{adminSuccess}</span>
              </div>
            )}

            <form onSubmit={handleAdminSubmit} noValidate>
              <div className="login-form-group">
                <label className="login-label" htmlFor="admin-email">
                  Admin Email
                </label>
                <div className="login-input-wrapper">
                  <span className="input-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </span>
                  <input
                    id="admin-email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    className="login-input login-input-admin"
                    placeholder="Enter administrator email"
                    value={adminData.email}
                    onChange={handleAdminChange}
                  />
                </div>
              </div>

              <div className="login-form-group">
                <label className="login-label" htmlFor="admin-password">
                  Admin Password
                </label>
                <div className="login-input-wrapper">
                  <span className="input-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>
                  <input
                    id="admin-password"
                    name="password"
                    type={showPassword.admin ? 'text' : 'password'}
                    autoComplete="current-password"
                    className="login-input login-input-admin login-input-has-toggle"
                    placeholder="Enter administrator password"
                    value={adminData.password}
                    onChange={handleAdminChange}
                  />
                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => toggleVisibility('admin')}
                    aria-label={showPassword.admin ? 'Hide admin password' : 'Show admin password'}
                  >
                    <EyeIcon visible={showPassword.admin} />
                  </button>
                </div>
              </div>

              <button type="submit" className="login-btn-submit login-btn-admin">
                <span>Sign In as Admin</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>

              {/* Local Demo Admin Credentials */}
              <div className="demo-credentials-box">
                <div className="demo-header">
                  <span className="demo-title">Local Demo Admin</span>
                  <span className="demo-badge">Example</span>
                </div>
                <button
                  type="button"
                  className="demo-chip"
                  onClick={() => {
                    setAdminData({
                      email: 'admin@torquetalk.com',
                      password: 'TorqueAdmin@2026'
                    });
                    setAdminError('');
                  }}
                >
                  <div className="demo-chip-lines">
                    <span>
                      <span className="demo-role">Email:</span> admin@torquetalk.com
                    </span>
                    <span>
                      <span className="demo-role">Pass:</span> TorqueAdmin@2026
                    </span>
                  </div>
                  <span className="demo-fill-cue">Click to fill</span>
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}

export default LoginPage;
