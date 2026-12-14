import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddCarForm from './AddCarForm';
import { AuthProvider } from '../../context/AuthContext';
import { CarCatalogProvider, useCarCatalog } from '../../context/CarCatalogContext';
import { GarageProvider } from '../../context/GarageContext';

function CatalogCounter() {
  const { cars, adminCars } = useCarCatalog();
  return (
    <div>
      <span data-testid="total-cars">{cars.length}</span>
      <span data-testid="admin-cars">{adminCars.length}</span>
    </div>
  );
}

describe('AddCarForm', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  const seedAdminSession = () => {
    localStorage.setItem(
      'torque_auth_session',
      JSON.stringify({
        id: 'admin-torque-talk',
        name: 'Torque Talk Admin',
        email: 'admin@torquetalk.com',
        role: 'admin'
      })
    );
  };

  const renderAddCarForm = () => {
    return render(
      <AuthProvider>
        <CarCatalogProvider>
          <GarageProvider>
            <AddCarForm />
            <CatalogCounter />
          </GarageProvider>
        </CarCatalogProvider>
      </AuthProvider>
    );
  };

  it('blocks non-admin users from rendering the form', () => {
    renderAddCarForm();
    expect(
      screen.getByText(/administrator privileges are required to add or remove vehicles/i)
    ).toBeInTheDocument();
  });

  it('shows validation errors on invalid submission', async () => {
    const user = userEvent.setup();
    seedAdminSession();
    renderAddCarForm();

    await user.click(screen.getByRole('button', { name: /add car to catalog/i }));

    expect(screen.getByText('Car Brand is required.')).toBeInTheDocument();
    expect(screen.getByText('Car Model is required.')).toBeInTheDocument();
    expect(
      screen.getByText(/please fix the highlighted validation errors/i)
    ).toBeInTheDocument();
  });

  it('adds a valid car to catalog, persists in localStorage, and allows removal', async () => {
    const user = userEvent.setup();
    seedAdminSession();
    renderAddCarForm();

    const initialCount = Number(screen.getByTestId('total-cars').textContent);

    await user.type(screen.getByLabelText(/car brand/i), 'Ferrari');
    await user.type(screen.getByLabelText(/car model/i), '296 GTB');
    await user.type(screen.getByLabelText(/manufacturing year/i), '2026');
    await user.type(screen.getByLabelText(/price \(inr\)/i), '54000000');
    await user.type(screen.getByLabelText(/mileage/i), '8.5');
    await user.type(screen.getByLabelText(/horsepower/i), '819');
    await user.type(screen.getByLabelText(/0–100 km\/h acceleration/i), '2.9 sec');
    await user.type(screen.getByLabelText(/top speed/i), '330');
    await user.type(screen.getByLabelText(/engine details/i), '3.0L Twin-Turbo V6 Hybrid');
    await user.type(screen.getByLabelText(/car image url/i), 'https://example.com/296gtb.jpg');
    await user.type(screen.getByLabelText(/available features/i), 'Carbon Brakes, eManettino');
    await user.type(
      screen.getByLabelText(/car description/i),
      'Mid-rear-engined Berlinetta with plug-in hybrid V6 powertrain.'
    );

    await user.click(screen.getByRole('button', { name: /add car to catalog/i }));

    expect(
      screen.getByText(/Ferrari 296 GTB added to the Torque Talk catalog!/i)
    ).toBeInTheDocument();
    expect(Number(screen.getByTestId('total-cars').textContent)).toBe(initialCount + 1);
    expect(Number(screen.getByTestId('admin-cars').textContent)).toBe(1);

    const persisted = JSON.parse(localStorage.getItem('torque_admin_added_cars') || '[]');
    expect(persisted).toHaveLength(1);
    expect(persisted[0].name).toBe('296 GTB');

    // Remove the newly added car
    await user.click(screen.getByRole('button', { name: /remove ferrari 296 gtb/i }));
    expect(Number(screen.getByTestId('admin-cars').textContent)).toBe(0);
  }, 15000);
});
