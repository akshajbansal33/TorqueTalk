import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { CarCatalogProvider } from '../context/CarCatalogContext';
import { CompareProvider } from '../context/CompareContext';
import { GarageProvider } from '../context/GarageContext';
import BookTestDrivePage from './BookTestDrivePage';

describe('BookTestDrivePage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  const renderPage = () => {
    return render(
      <MemoryRouter initialEntries={['/book-test-drive']}>
        <AuthProvider>
          <CarCatalogProvider>
            <CompareProvider>
              <GarageProvider>
                <Routes>
                  <Route path="/book-test-drive" element={<BookTestDrivePage />} />
                </Routes>
              </GarageProvider>
            </CompareProvider>
          </CarCatalogProvider>
        </AuthProvider>
      </MemoryRouter>
    );
  };

  it('shows validation errors on empty submit and confirms valid test drive booking', async () => {
    const user = userEvent.setup();
    renderPage();

    expect(screen.getByRole('heading', { name: 'BOOK A TEST DRIVE' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /submit test drive request/i }));
    expect(screen.getByText('First name is required.')).toBeInTheDocument();
    expect(screen.getByText('Last name is required.')).toBeInTheDocument();

    await user.type(screen.getByLabelText(/first name/i), 'Aarav');
    await user.type(screen.getByLabelText(/last name/i), 'Sharma');
    await user.type(screen.getByLabelText(/phone number/i), '9876543210');
    await user.type(screen.getByLabelText(/email address/i), 'aarav@example.com');

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 2);
    const dateStr = tomorrow.toISOString().split('T')[0];
    await user.type(screen.getByLabelText(/preferred date/i), dateStr);

    await user.click(
      screen.getByLabelText(/i confirm i hold a valid driving license/i)
    );
    await user.click(screen.getByRole('button', { name: /submit test drive request/i }));

    expect(
      screen.getByRole('heading', { name: /your private test drive is scheduled/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Mr\. Aarav Sharma/i)).toBeInTheDocument();
  }, 15000);
});
