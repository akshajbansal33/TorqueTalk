import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { CarCatalogProvider } from '../context/CarCatalogContext';
import { CompareProvider } from '../context/CompareContext';
import { GarageProvider } from '../context/GarageContext';
import Header from '../components/Header';
import ProtectedRoute from '../components/ProtectedRoute';
import LoginPage from './LoginPage';
import DashboardPage from './DashboardPage';

function renderWithRouter(initialRoute = '/signup') {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <AuthProvider>
        <CarCatalogProvider>
          <CompareProvider>
            <GarageProvider>
              <Routes>
                <Route
                  path="/"
                  element={
                    <>
                      <Header />
                      <div>Home Showroom</div>
                    </>
                  }
                />
                <Route path="/signup" element={<LoginPage />} />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute requireAdmin>
                      <DashboardPage />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </GarageProvider>
          </CompareProvider>
        </CarCatalogProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('Authentication, RBAC, and Dashboard Access', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('redirects unauthenticated users accessing /dashboard to /signup', () => {
    renderWithRouter('/dashboard');
    expect(screen.getByRole('heading', { name: 'Sign Up' })).toBeInTheDocument();
  });

  it('allows customer signup, hides Dashboard link, and blocks /dashboard access', async () => {
    const user = userEvent.setup();
    renderWithRouter('/signup');

    await user.type(screen.getByLabelText('Full Name'), 'Rohan Mehta');
    await user.type(screen.getByLabelText('Email'), 'rohan@example.com');
    await user.type(screen.getByLabelText('Password'), 'secret123');
    await user.type(screen.getByLabelText('Confirm Password'), 'secret123');

    await user.click(screen.getByRole('button', { name: /create customer account/i }));

    expect(screen.getByText(/Welcome to Torque Talk, Rohan Mehta!/i)).toBeInTheDocument();

    // Verify customer session stored in localStorage
    const session = JSON.parse(localStorage.getItem('torque_auth_session') || '{}');
    expect(session.role).toBe('customer');

    // Navigating to /dashboard as a customer should redirect to Home and hide Dashboard link
    renderWithRouter('/dashboard');
    expect(screen.getByText('Home Showroom')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Dashboard' })).not.toBeInTheDocument();
  });

  it('allows admin login, persists session, shows Dashboard link, and supports logout', async () => {
    const user = userEvent.setup();
    const firstRender = renderWithRouter('/signup');

    await user.type(screen.getByLabelText('Admin Email'), 'admin@torquetalk.com');
    await user.type(screen.getByLabelText('Admin Password'), 'TorqueAdmin@2026');
    await user.click(screen.getByRole('button', { name: /sign in as admin/i }));

    expect(screen.getByText(/Admin authentication successful/i)).toBeInTheDocument();

    const session = JSON.parse(localStorage.getItem('torque_auth_session') || '{}');
    expect(session.role).toBe('admin');

    // Unmount first render to simulate fresh page load / refresh on /dashboard
    firstRender.unmount();

    // Re-render on /dashboard to verify session persistence & Dashboard nav visibility
    renderWithRouter('/dashboard');
    expect(screen.getByRole('heading', { name: 'Admin Dashboard' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Dashboard' }).length).toBeGreaterThan(0);

    // Logout from Dashboard
    const logoutButtons = screen.getAllByRole('button', { name: 'Logout' });
    await user.click(logoutButtons[logoutButtons.length - 1]);
    expect(localStorage.getItem('torque_auth_session')).toBeNull();
    expect(screen.getByRole('heading', { name: 'Sign Up' })).toBeInTheDocument();
  });
});
