import React from 'react';
import { Link } from 'react-router-dom';
import { useUserPreferencesStore } from '../../store/userPreferencesStore';
import { formatIndianPrice } from '../CarCard';
import { handleCarImageError } from '../../utils/carMedia';
import './RecentlyViewedStrip.css';

function RecentlyViewedStrip() {
  const recentlyViewedCars = useUserPreferencesStore((s) => s.recentlyViewedCars);
  const clearRecentlyViewed = useUserPreferencesStore((s) => s.clearRecentlyViewed);

  return (
    <section className="dashboard-panel" aria-label="Recently Viewed Vehicles">
      <div className="dashboard-panel-header">
        <div>
          <h2 className="dashboard-panel-title">Recently Viewed Vehicles</h2>
          <p className="dashboard-panel-subtitle">
            Latest showroom vehicles inspected across sessions
          </p>
        </div>
        {recentlyViewedCars.length > 0 && (
          <button
            type="button"
            className="btn-clear-history"
            onClick={clearRecentlyViewed}
          >
            Clear History
          </button>
        )}
      </div>

      {recentlyViewedCars.length === 0 ? (
        <div className="dashboard-empty-box">
          <p>No recently viewed vehicles recorded yet.</p>
        </div>
      ) : (
        <div className="recently-viewed-grid">
          {recentlyViewedCars.map((car) => (
            <Link key={car.id} to={`/car/${car.id}`} className="recently-viewed-card">
              <img
                src={car.image}
                alt={`${car.brand} ${car.name}`}
                className="recently-viewed-img"
                loading="lazy"
                onError={handleCarImageError}
              />
              <div className="recently-viewed-meta">
                <span className="recently-viewed-brand">{car.brand}</span>
                <strong className="recently-viewed-name">{car.name}</strong>
                <span className="recently-viewed-price">{formatIndianPrice(car.price)}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export default RecentlyViewedStrip;
