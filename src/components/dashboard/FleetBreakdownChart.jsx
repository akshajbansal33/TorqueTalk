import React, { useMemo } from 'react';
import './FleetBreakdownChart.css';

const FUEL_COLORS = {
  Petrol: '#e50914',
  Electric: '#38bdf8',
  Hybrid: '#10b981',
  Diesel: '#f59e0b'
};

function countByField(cars, field) {
  const counts = {};
  cars.forEach((car) => {
    const key = car[field] || 'Other';
    counts[key] = (counts[key] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

function FleetBreakdownChart({ cars = [] }) {
  const total = cars.length;

  const fuelBreakdown = useMemo(() => countByField(cars, 'fuel'), [cars]);
  const bodyBreakdown = useMemo(() => countByField(cars, 'bodyType'), [cars]);

  if (total === 0) {
    return (
      <section className="dashboard-panel" aria-label="Fleet Breakdown">
        <h2 className="dashboard-panel-title">Fleet Breakdown</h2>
        <p className="dashboard-empty-text">No vehicles in the catalog to analyze.</p>
      </section>
    );
  }

  return (
    <section className="dashboard-panel" aria-label="Fleet Breakdown">
      <div className="dashboard-panel-header">
        <div>
          <h2 className="dashboard-panel-title">Fleet Breakdown</h2>
          <p className="dashboard-panel-subtitle">
            Distribution across {total} catalog {total === 1 ? 'vehicle' : 'vehicles'}
          </p>
        </div>
      </div>

      <div className="fleet-charts-grid">
        {/* Fuel Type Breakdown */}
        <div className="fleet-chart-card">
          <h3 className="fleet-chart-heading">By Fuel Type</h3>
          <div className="fleet-bars-list">
            {fuelBreakdown.map((item) => {
              const pct = Math.round((item.count / total) * 100);
              const color = FUEL_COLORS[item.label] || '#d6c3b2';
              return (
                <div key={item.label} className="fleet-bar-row">
                  <div className="fleet-bar-meta">
                    <span className="fleet-bar-label">
                      <span
                        className="fleet-color-dot"
                        style={{ backgroundColor: color }}
                        aria-hidden="true"
                      />
                      {item.label}
                    </span>
                    <span className="fleet-bar-count">
                      {item.count} ({pct}%)
                    </span>
                  </div>
                  <div className="fleet-bar-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                    <div
                      className="fleet-bar-fill"
                      style={{ width: `${pct}%`, backgroundColor: color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Body Type Breakdown */}
        <div className="fleet-chart-card">
          <h3 className="fleet-chart-heading">By Body Type</h3>
          <svg
            className="fleet-svg-chart"
            viewBox={`0 0 320 ${Math.max(bodyBreakdown.length * 36, 40)}`}
            role="img"
            aria-label="Car catalog breakdown by body type"
          >
            {bodyBreakdown.map((item, idx) => {
              const pct = Math.round((item.count / total) * 100);
              const y = idx * 36 + 8;
              const barWidth = Math.max(8, Math.round((pct / 100) * 170));
              return (
                <g key={item.label} transform={`translate(0, ${y})`}>
                  <text x="0" y="15" className="svg-bar-label">
                    {item.label}
                  </text>
                  <rect
                    x="92"
                    y="4"
                    width="170"
                    height="14"
                    rx="7"
                    className="svg-bar-track"
                  />
                  <rect
                    x="92"
                    y="4"
                    width={barWidth}
                    height="14"
                    rx="7"
                    className="svg-bar-fill"
                  />
                  <text x="272" y="15" className="svg-bar-value">
                    {item.count} ({pct}%)
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}

export default FleetBreakdownChart;
