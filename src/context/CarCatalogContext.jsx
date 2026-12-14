import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { cars as initialCars } from '../data/cars';
import { useAuth } from './AuthContext';

/*
  CarCatalogContext
  Combines the built-in cars list with admin-added cars stored in localStorage.
  Any car added or removed by an admin updates across the entire app.
*/

const CarCatalogContext = createContext(null);
const ADMIN_CARS_KEY = 'torque_admin_added_cars';

function loadAdminCars() {
  try {
    const raw = localStorage.getItem(ADMIN_CARS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function buildCarRecord(input) {
  const brand = input.brand.trim();
  const model = input.model.trim();
  const year = Number(input.year);
  const price = Number(input.price);
  const horsepower = Number(input.horsepower);
  const topSpeed = Number(input.topSpeed);
  const seating = Number(input.seating) || 4;
  const unit = input.fuelType === 'Electric' ? 'km/charge' : 'kmpl';
  const mileageText = `${input.mileage} ${unit}`;

  const features = Array.isArray(input.features)
    ? input.features
    : String(input.features || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);

  return {
    id: Date.now(),
    name: model,
    brand,
    year,
    price,
    fuel: input.fuelType,
    bodyType: input.bodyType,
    transmission: input.transmission,
    mileage: mileageText,
    seating,
    rating: 4.9,
    isUsed: false,
    image: input.imageUrl.trim(),
    horsepower,
    acceleration: input.acceleration.trim(),
    topSpeed,
    engineDetails: input.engineDetails.trim(),
    description: input.description.trim(),
    features,
    stockAvailability: input.stockAvailability,
    isAdminAdded: true,
    customSpecs: {
      engine: input.engineDetails.trim(),
      power: `${horsepower} bhp`,
      torque: 'N/A',
      acceleration: input.acceleration.trim(),
      topSpeed: `${topSpeed} km/h`,
      transmission: input.transmission,
      drivetrain: 'AWD',
      fuelType: input.fuelType,
      mileage: mileageText,
      seating,
      overview: input.description.trim(),
      highlights: features,
      stockAvailability: input.stockAvailability,
      year
    }
  };
}

export function CarCatalogProvider({ children }) {
  const { isAdmin } = useAuth();
  const [adminCars, setAdminCars] = useState(loadAdminCars);

  useEffect(() => {
    try {
      localStorage.setItem(ADMIN_CARS_KEY, JSON.stringify(adminCars));
    } catch (err) {
      console.error('Failed to save admin cars:', err);
    }
  }, [adminCars]);

  const cars = useMemo(() => [...adminCars, ...initialCars], [adminCars]);

  const addCar = useCallback(
    (carInput) => {
      if (!isAdmin) {
        return { ok: false, error: 'Unauthorized: Only administrators can add vehicles.' };
      }

      const brand = (carInput.brand || '').trim();
      const model = (carInput.model || '').trim();
      const year = Number(carInput.year);

      if (!brand || !model) {
        return { ok: false, error: 'Car Brand and Car Model are required.' };
      }

      const alreadyExists = cars.some(
        (car) =>
          car.brand.toLowerCase() === brand.toLowerCase() &&
          car.name.toLowerCase() === model.toLowerCase() &&
          Number(car.year || 0) === year
      );

      if (alreadyExists) {
        return {
          ok: false,
          error: `A ${year} ${brand} ${model} already exists in the catalog.`
        };
      }

      const newCar = buildCarRecord(carInput);
      setAdminCars((prev) => [newCar, ...prev]);
      return { ok: true, car: newCar };
    },
    [isAdmin, cars]
  );

  const removeCar = useCallback(
    (carId) => {
      if (!isAdmin) {
        return { ok: false, error: 'Unauthorized: Only administrators can remove vehicles.' };
      }

      const target = adminCars.find((car) => String(car.id) === String(carId));
      if (!target) {
        return { ok: false, error: 'Only admin-added vehicles can be removed.' };
      }

      setAdminCars((prev) => prev.filter((car) => String(car.id) !== String(carId)));
      return { ok: true, removed: target };
    },
    [isAdmin, adminCars]
  );

  const value = useMemo(
    () => ({ cars, adminCars, addCar, removeCar }),
    [cars, adminCars, addCar, removeCar]
  );

  return <CarCatalogContext.Provider value={value}>{children}</CarCatalogContext.Provider>;
}

export function useCarCatalog() {
  const context = useContext(CarCatalogContext);
  if (!context) {
    throw new Error('useCarCatalog must be used within a CarCatalogProvider');
  }
  return context;
}
