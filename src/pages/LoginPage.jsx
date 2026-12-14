import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LoginPage.css';

function LoginPage() {
  const navigate = useNavigate();
  const { currentUser, isAdmin, signupCustomer, loginAdmin, logout } = useAuth();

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
    setTimeout(() => {
      navigate('/');
    }, 800);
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
    setTimeout(() => {
      navigate('/dashboard');
    }, 800);
  };

  const handleLogout = () => {
    logout();
    setSignupError('');
    setSignupSuccess('');
    setAdminError('');
    setAdminSuccess('');
  };

  return (
    <div className="login-page-container">
      {/* Left side cinematic video hero banner */}
      <div className="login-side-image">
        <video
          className="login-side-video"
          autoPlay
          loop
          muted
          playsInline
          src="/video/login page.mp4"
        >
          Your browser does not support the video tag.
        </video>
        <div className="login-side-overlay"></div>
        <div className="login-image-content">
          <h2>Your Journey to Premium Motoring Starts Here</h2>
        </div>
      </div>

      {/* Right side professional card form */}
      <div className="login-side-form">
        <div className="login-form-card login-form-card-wide">
          {/* Top Home Back Link */}
          <button
            type="button"
            className="login-back-btn"
            onClick={() => navigate('/')}
            title="Back to Home"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            <span>Back to Home</span>
          </button>

          {/* Form Header */}
          <div className="login-header">
            <div className="login-logo-row" onClick={() => navigate('/')}>
              <span className="login-logo-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
                </svg>
              </span>
              <span className="login-brand-wordmark">
                Torque<span className="logo-accent">Talk</span>
              </span>
            </div>
            <h1 className="login-page-heading">Sign Up</h1>
            <p className="login-subtitle">
              Create your customer profile or sign in as an authorized administrator
            </p>
          </div>

          {/* Active Session Banner if already signed in */}
          {currentUser && (
            <div className="active-session-card" role="region" aria-label="Active Session">
              <div className="active-session-info">
                <span className={`session-role-pill ${isAdmin ? 'role-admin' : 'role-customer'}`}>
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
              <h2 id="user-signup-heading" className="auth-section-title">
                User Sign Up
              </h2>
              <span className="auth-section-badge">Customer Access</span>
            </div>

            {signupError && (
              <div className="login-error-msg" role="alert">
                <span>{signupError}</span>
              </div>
            )}
            {signupSuccess && (
              <div className="login-success-msg" role="status">
                <span>{signupSuccess}</span>
              </div>
            )}

            <form onSubmit={handleSignupSubmit} noValidate>
              <div className="login-form-group">
                <label className="login-label" htmlFor="signup-fullName">
                  Full Name
                </label>
                <div className="login-input-wrapper">
                  <input
                    id="signup-fullName"
                    name="fullName"
                    type="text"
                    className="login-input login-input-plain"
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
                  <input
                    id="signup-email"
                    name="email"
                    type="email"
                    className="login-input login-input-plain"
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
                    <input
                      id="signup-password"
                      name="password"
                      type="password"
                      className="login-input login-input-plain"
                      placeholder="Min. 6 characters"
                      value={signupData.password}
                      onChange={handleSignupChange}
                    />
                  </div>
                </div>

                <div className="login-form-group">
                  <label className="login-label" htmlFor="signup-confirmPassword">
                    Confirm Password
                  </label>
                  <div className="login-input-wrapper">
                    <input
                      id="signup-confirmPassword"
                      name="confirmPassword"
                      type="password"
                      className="login-input login-input-plain"
                      placeholder="Re-enter password"
                      value={signupData.confirmPassword}
                      onChange={handleSignupChange}
                    />
                  </div>
                </div>
              </div>

              <button type="submit" className="login-btn-submit">
                <span>Create Customer Account</span>
              </button>
            </form>
          </section>

          <div className="auth-divider">
            <span>Authorized Personnel</span>
          </div>

          {/* Section 2: Admin Login */}
          <section className="auth-section auth-section-admin" aria-labelledby="admin-login-heading">
            <div className="auth-section-header">
              <h2 id="admin-login-heading" className="auth-section-title">
                Admin Login
              </h2>
              <span className="auth-section-badge auth-section-badge-admin">Restricted</span>
            </div>

            {adminError && (
              <div className="login-error-msg" role="alert">
                <span>{adminError}</span>
              </div>
            )}
            {adminSuccess && (
              <div className="login-success-msg" role="status">
                <span>{adminSuccess}</span>
              </div>
            )}

            <form onSubmit={handleAdminSubmit} noValidate>
              <div className="login-form-group">
                <label className="login-label" htmlFor="admin-email">
                  Admin Email
                </label>
                <div className="login-input-wrapper">
                  <input
                    id="admin-email"
                    name="email"
                    type="email"
                    className="login-input login-input-plain"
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
                  <input
                    id="admin-password"
                    name="password"
                    type="password"
                    className="login-input login-input-plain"
                    placeholder="Enter administrator password"
                    value={adminData.password}
                    onChange={handleAdminChange}
                  />
                </div>
              </div>

              <button type="submit" className="login-btn-submit login-btn-admin">
                <span>Sign In as Admin</span>
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
