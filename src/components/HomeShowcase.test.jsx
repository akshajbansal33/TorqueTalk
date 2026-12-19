import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import HomeShowcase from './HomeShowcase';
import Header from './Header';
import { AuthProvider } from '../context/AuthContext';
import { CompareProvider } from '../context/CompareContext';
import { GarageProvider } from '../context/GarageContext';

describe('Header & HomeShowcase Navigation', () => {
  it('renders centered Torque Talk logo, Sign Up button, and left Menu with Body Types, Garage, Finance, and New Cars', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AuthProvider>
          <CompareProvider>
            <GarageProvider>
              <Header />
            </GarageProvider>
          </CompareProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: 'Torque Talk Home' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign up/i })).toBeInTheDocument();

    const menuBtn = screen.getByRole('button', { name: /toggle navigation menu/i });
    await user.click(menuBtn);

    expect(screen.getByRole('link', { name: 'Body Types' })).toHaveAttribute('href', '/body-types');
    expect(screen.getByRole('link', { name: 'Garage' })).toHaveAttribute('href', '/garage');
    expect(screen.getByRole('link', { name: 'Finance' })).toHaveAttribute('href', '/finance');
    expect(screen.getByRole('link', { name: 'New Cars' })).toHaveAttribute('href', '/new-cars');
    expect(screen.getByRole('link', { name: 'Book a Test Drive' })).toHaveAttribute(
      'href',
      '/book-test-drive'
    );
    expect(screen.queryByRole('link', { name: /dashboard/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Budgets' })).not.toBeInTheDocument();
  });

  it('shows Dashboard inside the left Menu when an admin is logged in', async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      'torque_auth_session',
      JSON.stringify({
        id: 'admin-torque-talk',
        name: 'Torque Talk Admin',
        email: 'admin@torquetalk.com',
        role: 'admin'
      })
    );

    render(
      <MemoryRouter>
        <AuthProvider>
          <CompareProvider>
            <GarageProvider>
              <Header />
            </GarageProvider>
          </CompareProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /toggle navigation menu/i }));
    expect(screen.getByRole('link', { name: /dashboard/i })).toHaveAttribute('href', '/dashboard');
    localStorage.clear();
  });

  it('renders New Cars, Brands, and Compare cards in HomeShowcase pointing to existing routes', () => {
    render(
      <MemoryRouter>
        <CompareProvider>
          <HomeShowcase />
        </CompareProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Find your Torque Talk.' })).toBeInTheDocument();

    const newCarsLink = screen.getByRole('link', { name: /new cars/i });
    const brandsLink = screen.getByRole('link', { name: /brands/i });
    const compareLink = screen.getByRole('link', { name: /compare/i });

    expect(newCarsLink).toHaveAttribute('href', '/new-cars');
    expect(brandsLink).toHaveAttribute('href', '/brands');
    expect(compareLink).toHaveAttribute('href', '/compare');
  });
});
