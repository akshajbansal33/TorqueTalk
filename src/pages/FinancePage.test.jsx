import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import FinancePage from './FinancePage';
import { AuthProvider } from '../context/AuthContext';
import { CarCatalogProvider } from '../context/CarCatalogContext';
import { CompareProvider } from '../context/CompareContext';
import { GarageProvider } from '../context/GarageContext';
import { useUserPreferencesStore } from '../store/userPreferencesStore';

describe('FinancePage integration', () => {
  beforeEach(() => {
    localStorage.clear();
    useUserPreferencesStore.setState({
      savedCalculations: [],
      recentlyViewedCars: []
    });
  });

  const renderFinancePage = () => {
    return render(
      <MemoryRouter>
        <AuthProvider>
          <CarCatalogProvider>
            <CompareProvider>
              <GarageProvider>
                <FinancePage />
              </GarageProvider>
            </CompareProvider>
          </CarCatalogProvider>
        </AuthProvider>
      </MemoryRouter>
    );
  };

  it('displays calculated EMI and saves calculation to useUserPreferencesStore', async () => {
    const user = userEvent.setup();
    renderFinancePage();

    expect(screen.getByText(/Estimated Monthly Installment \(EMI\)/i)).toBeInTheDocument();

    const saveBtn = screen.getByRole('button', { name: /save to personal portfolio/i });
    await user.click(saveBtn);

    expect(screen.getByRole('status')).toHaveTextContent(
      'Calculation saved to your personal portfolio!'
    );

    const saved = useUserPreferencesStore.getState().savedCalculations;
    expect(saved).toHaveLength(1);
    expect(saved[0].carName).toBe('BMW BMW M4 Competition');
    expect(saved[0].monthlyEmi).toBeGreaterThan(0);
  });
});
