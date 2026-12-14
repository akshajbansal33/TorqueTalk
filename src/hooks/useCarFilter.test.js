import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCarFilter } from './useCarFilter';

const mockCars = [
  {
    id: 1,
    name: 'M4 Competition',
    brand: 'BMW',
    price: 14200000,
    fuel: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'Coupe',
    isUsed: false
  },
  {
    id: 2,
    name: 'i7 M70',
    brand: 'BMW',
    price: 21300000,
    fuel: 'Electric',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    isUsed: false
  },
  {
    id: 3,
    name: 'Used X7 xDrive40d',
    brand: 'BMW',
    price: 9500000,
    fuel: 'Diesel',
    transmission: 'Automatic',
    bodyType: 'SUV',
    isUsed: true
  },
  {
    id: 4,
    name: '911 GT3',
    brand: 'Porsche',
    price: 27500000,
    fuel: 'Petrol',
    transmission: 'Manual',
    bodyType: 'Coupe',
    isUsed: false
  }
];

describe('useCarFilter hook', () => {
  it('defaults to showing only new cars', () => {
    const { result } = renderHook(() => useCarFilter(mockCars));
    expect(result.current.activeTab).toBe('new');
    expect(result.current.filteredCars).toHaveLength(3);
    expect(result.current.filteredCars.every((c) => !c.isUsed)).toBe(true);
  });

  it('switches to used cars when activeTab is set to used', () => {
    const { result } = renderHook(() => useCarFilter(mockCars));
    act(() => {
      result.current.setActiveTab('used');
    });
    expect(result.current.filteredCars).toHaveLength(1);
    expect(result.current.filteredCars[0].id).toBe(3);
  });

  it('filters by searchQuery across brand and name', () => {
    const { result } = renderHook(() => useCarFilter(mockCars));
    act(() => {
      result.current.setSearchQuery('porsche');
    });
    expect(result.current.filteredCars).toHaveLength(1);
    expect(result.current.filteredCars[0].name).toBe('911 GT3');
  });

  it('filters by fuel, transmission, brand, bodyType, and budget', () => {
    const { result } = renderHook(() => useCarFilter(mockCars));
    act(() => {
      result.current.handleFilterChange('brand', 'BMW');
      result.current.handleFilterChange('fuel', 'Electric');
      result.current.handleFilterChange('bodyType', 'Limousine');
      result.current.handleFilterChange('budget', '25000000');
    });
    expect(result.current.filteredCars).toHaveLength(1);
    expect(result.current.filteredCars[0].name).toBe('i7 M70');
  });

  it('resets all filters and searchQuery with resetFilters', () => {
    const { result } = renderHook(() => useCarFilter(mockCars));
    act(() => {
      result.current.setSearchQuery('GT3');
      result.current.handleFilterChange('brand', 'Porsche');
    });
    expect(result.current.filteredCars).toHaveLength(1);

    act(() => {
      result.current.resetFilters();
    });

    expect(result.current.searchQuery).toBe('');
    expect(result.current.filters).toEqual({
      brand: '',
      budget: '',
      bodyType: '',
      fuel: '',
      transmission: ''
    });
    expect(result.current.filteredCars).toHaveLength(3);
  });
});
