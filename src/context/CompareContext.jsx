import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef
} from 'react';

/* 
  CompareContext (Syllabus Module 2: State Architecture & Context API)
  - Global state managing selected vehicles for comparison across all SPA pages
  - Synchronizes with localStorage to persist selections on page refreshes
  - Provides memoized helper methods: addToCompare, removeFromCompare, toggleCompare, clearCompare
*/

const CompareContext = createContext();

export function CompareProvider({ children }) {
  // Initialize state lazily from localStorage
  const [compareCars, setCompareCars] = useState(() => {
    try {
      const saved = localStorage.getItem('torque_compare_cars');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to parse compare cars from localStorage', e);
      return [];
    }
  });

  const [compareToast, setCompareToast] = useState(null);
  const toastTimerRef = useRef(null);

  const triggerToast = useCallback((message, type = 'info') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setCompareToast({ message, type, id: Date.now() });
    toastTimerRef.current = setTimeout(() => {
      setCompareToast(null);
      toastTimerRef.current = null;
    }, 3500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Persist compareCars whenever the list updates
  useEffect(() => {
    try {
      localStorage.setItem('torque_compare_cars', JSON.stringify(compareCars));
    } catch (e) {
      console.error('Failed to save compare cars to localStorage', e);
    }
  }, [compareCars]);

  const addToCompare = useCallback(
    (car) => {
      if (!car) return;
      setCompareCars((prev) => {
        if (prev.some((c) => c.id === car.id)) return prev;
        if (prev.length >= 4) {
          triggerToast('You can compare a maximum of 4 vehicles at a time.', 'info');
          return prev;
        }
        return [...prev, car];
      });
    },
    [triggerToast]
  );

  const removeFromCompare = useCallback((carId) => {
    setCompareCars((prev) => prev.filter((c) => c.id !== carId));
  }, []);

  const toggleCompare = useCallback(
    (car) => {
      if (!car) return;
      setCompareCars((prev) => {
        if (prev.some((c) => c.id === car.id)) {
          return prev.filter((c) => c.id !== car.id);
        }
        if (prev.length >= 4) {
          triggerToast('You can compare a maximum of 4 vehicles at a time.', 'info');
          return prev;
        }
        return [...prev, car];
      });
    },
    [triggerToast]
  );

  const clearCompare = useCallback(() => {
    setCompareCars([]);
  }, []);

  const isCarCompared = useCallback(
    (carId) => {
      return compareCars.some((c) => c.id === carId);
    },
    [compareCars]
  );

  const value = useMemo(
    () => ({
      compareCars,
      addToCompare,
      removeFromCompare,
      toggleCompare,
      clearCompare,
      isCarCompared,
      compareToast
    }),
    [
      compareCars,
      addToCompare,
      removeFromCompare,
      toggleCompare,
      clearCompare,
      isCarCompared,
      compareToast
    ]
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
}
