import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HomeShowcase from './HomeShowcase';
import Header from './Header';
import { AuthProvider } from '../context/AuthContext';
import { CompareProvider } from '../context/CompareContext';
import { GarageProvider } from '../context/GarageContext';

describe('Header & HomeShowcase Navigation', () => {
  it('removes New Cars, Brands, and Compare from Header navbar while keeping other links', () => {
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

    expect(screen.queryByRole('link', { name: 'New Cars' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Brands' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Compare' })).not.toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Body Types' }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: 'Budgets' }).length).toBeGreaterThan(0);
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
