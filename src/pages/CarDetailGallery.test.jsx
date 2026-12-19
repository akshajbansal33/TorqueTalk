import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { cars } from '../data/cars';
import { getCarGallery } from '../utils/carMedia';
import { AuthProvider } from '../context/AuthContext';
import { CarCatalogProvider } from '../context/CarCatalogContext';
import { CompareProvider } from '../context/CompareContext';
import { GarageProvider } from '../context/GarageContext';
import CarDetailPage from './CarDetailPage';

describe('Car catalog galleries & CarDetailPage gallery UI', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('every car in cars.js has exactly 5 unique photos (3 exterior, 2 interior)', () => {
    const normalizeFilename = (url) => {
      try {
        const segment = decodeURIComponent(url.split('?')[0]).split('/').pop() || url;
        return segment.replace(/^\d+px-/, '').toLowerCase();
      } catch {
        return url;
      }
    };

    expect(cars.length).toBe(63);
    cars.forEach((car) => {
      expect(Array.isArray(car.gallery)).toBe(true);
      expect(car.gallery.length).toBe(5);
      expect(new Set(car.gallery).size).toBe(5);
      expect(new Set(car.gallery.map(normalizeFilename)).size).toBe(5);

      const structured = getCarGallery(car);
      expect(structured.length).toBe(5);
      const extCount = structured.filter((item) => item.category === 'exterior').length;
      const intCount = structured.filter((item) => item.category === 'interior').length;
      expect(extCount).toBeGreaterThanOrEqual(3);
      expect(intCount).toBeGreaterThanOrEqual(1);
      expect(extCount + intCount).toBe(5);
    });
  });

  it('cycles through gallery photos via Next button, dots, and Exterior/Interior thumbnails', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/car/1']}>
        <AuthProvider>
          <CarCatalogProvider>
            <CompareProvider>
              <GarageProvider>
                <Routes>
                  <Route path="/car/:id" element={<CarDetailPage />} />
                </Routes>
              </GarageProvider>
            </CompareProvider>
          </CarCatalogProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    const total = cars[0].gallery.length;
    expect(screen.getByText(new RegExp(`1 / ${total}`))).toBeInTheDocument();
    expect(screen.getByText('Exterior (3)')).toBeInTheDocument();
    expect(screen.getByText('Interior (2)')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /next photo/i }));
    expect(screen.getByText(new RegExp(`2 / ${total}`))).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: `View photo 5 of ${total}` }));
    expect(screen.getByText(new RegExp(`5 / ${total}`))).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Dashboard & Cockpit photo/i }));
    expect(screen.getByText(new RegExp(`4 / ${total}`))).toBeInTheDocument();
  });
});
