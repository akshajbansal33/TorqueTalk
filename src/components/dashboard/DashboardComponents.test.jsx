import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import {
  StatCard,
  FleetBreakdownChart,
  SavedCalculationsTable,
  RecentlyViewedStrip
} from './index';
import { useUserPreferencesStore } from '../../store/userPreferencesStore';

describe('Dashboard UI Components', () => {
  beforeEach(() => {
    localStorage.clear();
    useUserPreferencesStore.setState({
      savedCalculations: [],
      recentlyViewedCars: []
    });
  });

  it('StatCard renders label, value, and subtitle', () => {
    render(
      <StatCard
        label="Garage Total On-Road Value"
        value="₹ 2.50 Crore"
        subtitle="Incl. RTO, Insurance & TCS"
      />
    );
    expect(screen.getByText('Garage Total On-Road Value')).toBeInTheDocument();
    expect(screen.getByText('₹ 2.50 Crore')).toBeInTheDocument();
    expect(screen.getByText('Incl. RTO, Insurance & TCS')).toBeInTheDocument();
  });

  it('FleetBreakdownChart displays fuel and body type breakdowns', () => {
    const sampleCars = [
      { id: 1, fuel: 'Petrol', bodyType: 'Coupe' },
      { id: 2, fuel: 'Electric', bodyType: 'Sedan' },
      { id: 3, fuel: 'Petrol', bodyType: 'SUV' }
    ];

    render(<FleetBreakdownChart cars={sampleCars} />);
    expect(screen.getByText('Fleet Breakdown')).toBeInTheDocument();
    expect(screen.getByText('By Fuel Type')).toBeInTheDocument();
    expect(screen.getByText('By Body Type')).toBeInTheDocument();
    expect(screen.getByText('Petrol')).toBeInTheDocument();
    expect(screen.getByText('Electric')).toBeInTheDocument();
    expect(screen.getByText('Coupe')).toBeInTheDocument();
  });

  it('SavedCalculationsTable displays saved plans and allows deletion', async () => {
    const user = userEvent.setup();
    useUserPreferencesStore.setState({
      savedCalculations: [
        {
          id: 'calc-1',
          carName: 'Porsche 911 Carrera',
          loanAmount: 15000000,
          tenureYears: 5,
          interestRate: 8.5,
          monthlyEmi: 307748,
          savedAt: '08/12/2026'
        }
      ]
    });

    render(<SavedCalculationsTable />);
    expect(screen.getByText('Porsche 911 Carrera')).toBeInTheDocument();
    expect(screen.getByText('1 Plans')).toBeInTheDocument();

    const deleteBtn = screen.getByRole('button', {
      name: /delete calculation for porsche 911 carrera/i
    });
    await user.click(deleteBtn);

    expect(screen.getByText('No EMI calculations have been saved yet.')).toBeInTheDocument();
    expect(useUserPreferencesStore.getState().savedCalculations).toHaveLength(0);
  });

  it('RecentlyViewedStrip displays recently viewed cars and clears history', async () => {
    const user = userEvent.setup();
    useUserPreferencesStore.setState({
      recentlyViewedCars: [
        {
          id: 1,
          brand: 'BMW',
          name: 'M4 Competition',
          price: 14200000,
          image: 'https://example.com/m4.jpg'
        }
      ]
    });

    render(
      <MemoryRouter>
        <RecentlyViewedStrip />
      </MemoryRouter>
    );

    expect(screen.getByText('M4 Competition')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /clear history/i }));

    expect(screen.getByText('No recently viewed vehicles recorded yet.')).toBeInTheDocument();
    expect(useUserPreferencesStore.getState().recentlyViewedCars).toHaveLength(0);
  });
});
