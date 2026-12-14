import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import CarCard, { formatIndianPrice } from './CarCard';
import { CompareProvider } from '../context/CompareContext';
import { GarageProvider } from '../context/GarageContext';

const sampleCar = {
  id: 101,
  name: '911 Carrera S',
  brand: 'Porsche',
  price: 19900000,
  fuel: 'Petrol',
  mileage: '9.8 kmpl',
  transmission: 'Automatic',
  bodyType: 'Coupe',
  seating: 4,
  rating: 4.9,
  isUsed: false,
  image: 'https://example.com/porsche-911.jpg'
};

describe('formatIndianPrice', () => {
  it('formats prices >= 1 Crore in Crores', () => {
    expect(formatIndianPrice(14200000)).toBe('₹ 1.42 Crore');
    expect(formatIndianPrice(10000000)).toBe('₹ 1.00 Crore');
  });

  it('formats prices < 1 Crore in Lakhs', () => {
    expect(formatIndianPrice(9500000)).toBe('₹ 95.00 Lakh');
    expect(formatIndianPrice(4550000)).toBe('₹ 45.50 Lakh');
  });
});

describe('CarCard integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  const renderCarCard = (props = {}) => {
    return render(
      <MemoryRouter>
        <CompareProvider>
          <GarageProvider>
            <CarCard car={sampleCar} {...props} />
          </GarageProvider>
        </CompareProvider>
      </MemoryRouter>
    );
  };

  it('renders car details and formatted price', () => {
    renderCarCard();
    expect(screen.getByText('Porsche')).toBeInTheDocument();
    expect(screen.getByText('911 Carrera S')).toBeInTheDocument();
    expect(screen.getByText('₹ 1.99 Crore')).toBeInTheDocument();
    expect(screen.getByText('Petrol')).toBeInTheDocument();
    expect(screen.getByText('Automatic')).toBeInTheDocument();
    expect(screen.getByText('4 Seater')).toBeInTheDocument();
  });

  it('toggles Compare state when clicking the compare button', async () => {
    const user = userEvent.setup();
    renderCarCard();

    const compareBtn = screen.getByRole('button', { name: /\+ compare/i });
    expect(compareBtn).toHaveTextContent('+ Compare');

    await user.click(compareBtn);
    expect(compareBtn).toHaveTextContent('Added ✓');

    await user.click(compareBtn);
    expect(compareBtn).toHaveTextContent('+ Compare');
  });

  it('toggles Luxury Garage bookmark state when clicking bookmark button', async () => {
    const user = userEvent.setup();
    renderCarCard();

    const addBtn = screen.getByRole('button', { name: /add to luxury garage/i });
    await user.click(addBtn);

    const removeBtn = screen.getByRole('button', { name: /remove from luxury garage/i });
    expect(removeBtn).toBeInTheDocument();

    await user.click(removeBtn);
    expect(screen.getByRole('button', { name: /add to luxury garage/i })).toBeInTheDocument();
  });
});
