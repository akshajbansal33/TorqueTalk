import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { CarCatalogProvider } from '../context/CarCatalogContext';
import { CompareProvider } from '../context/CompareContext';
import { GarageProvider } from '../context/GarageContext';
import BrandsPage from './BrandsPage';
import BodyTypesPage from './BodyTypesPage';
import BudgetsPage from './BudgetsPage';
import NewCarsPage from './NewCarsPage';

function renderPages(initialEntry) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AuthProvider>
        <CarCatalogProvider>
          <CompareProvider>
            <GarageProvider>
              <Routes>
                <Route path="/brands" element={<BrandsPage />} />
                <Route path="/body-types" element={<BodyTypesPage />} />
                <Route path="/budgets" element={<BudgetsPage />} />
                <Route path="/new-cars" element={<NewCarsPage />} />
              </Routes>
            </GarageProvider>
          </CompareProvider>
        </CarCatalogProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('Brands, BodyTypes, and Budgets filter navigation', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('navigates from BudgetsPage to NewCarsPage filtered by selected budget', async () => {
    const user = userEvent.setup();
    renderPages('/budgets');

    await user.click(screen.getByText('₹70–90 Lakh'));
    expect(screen.getByText('Trending Discovery Cars')).toBeInTheDocument();
    expect(screen.queryByText('Aston Martin Valhalla')).not.toBeInTheDocument();
  });

  it('navigates from BrandsPage to NewCarsPage filtered by selected brand', async () => {
    const user = userEvent.setup();
    renderPages('/brands');

    await user.click(screen.getByText('Porsche'));
    expect(screen.getByText('Trending Discovery Cars')).toBeInTheDocument();
    expect(screen.getByText('Porsche 911 Carrera S')).toBeInTheDocument();
    expect(screen.queryByText('BMW M4 Competition')).not.toBeInTheDocument();
  });

  it('navigates from BodyTypesPage to NewCarsPage filtered by selected body type', async () => {
    const user = userEvent.setup();
    renderPages('/body-types');

    await user.click(screen.getByText('SUV Range'));
    expect(screen.getByText('Trending Discovery Cars')).toBeInTheDocument();
    expect(screen.queryByText('Porsche 911 Carrera S')).not.toBeInTheDocument();
  });
});
