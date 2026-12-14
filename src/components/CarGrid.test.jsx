import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import CarGrid from './CarGrid';
import { CompareProvider } from '../context/CompareContext';
import { GarageProvider } from '../context/GarageContext';

describe('CarGrid component', () => {
  it('renders empty state and calls onResetFilters when Reset All Filters is clicked', async () => {
    const user = userEvent.setup();
    const handleReset = vi.fn();

    render(
      <MemoryRouter>
        <CompareProvider>
          <GarageProvider>
            <CarGrid
              cars={[]}
              compareCars={[]}
              onCompareToggle={vi.fn()}
              onViewDetails={vi.fn()}
              onResetFilters={handleReset}
            />
          </GarageProvider>
        </CompareProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('No Cars Found')).toBeInTheDocument();
    expect(screen.getByText('Showing 0 cars')).toBeInTheDocument();

    const resetBtn = screen.getByRole('button', { name: /reset all filters/i });
    await user.click(resetBtn);
    expect(handleReset).toHaveBeenCalledTimes(1);
  });
});
