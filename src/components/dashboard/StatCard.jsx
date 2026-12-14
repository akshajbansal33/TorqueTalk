import React from 'react';
import './StatCard.css';

function StatCard({ label, value, subtitle, icon, accent = 'default' }) {
  return (
    <article className={`dashboard-stat-card accent-${accent}`}>
      <div className="stat-card-top">
        <span className="stat-card-label">{label}</span>
        {icon && (
          <span className="stat-card-icon" aria-hidden="true">
            {icon}
          </span>
        )}
      </div>
      <div className="stat-card-value">{value}</div>
      {subtitle && <div className="stat-card-subtitle">{subtitle}</div>}
    </article>
  );
}

export default React.memo(StatCard);
