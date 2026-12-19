import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { formatIndianPrice } from '../components/CarCard';
import { handleCarImageError } from '../utils/carMedia';
import { useCarCatalog } from '../context/CarCatalogContext';
import { getCarSpecifications } from '../data/carSpecifications';
import { useCompare } from '../context/CompareContext';
import './ComparePage.css';

/* Curated flagship head-to-head pairings (resolved dynamically against catalog) */
const CURATED_MATCHUPS = [
  { id: 'track-icons', label: 'Track Icons', carIds: [15, 26] },
  { id: 'british-flagships', label: 'British Flagships', carIds: [29, 34] },
  { id: 'german-precision', label: 'German Precision', carIds: [1, 15] }
];

function parseMetricNumber(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (!value || typeof value !== 'string') return null;
  const match = value.replace(/,/g, '').match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : null;
}

function findWinnerId(compareCars, getRawValue, direction = 'max') {
  const entries = compareCars
    .map((car) => ({ id: car.id, num: parseMetricNumber(getRawValue(car)) }))
    .filter((item) => item.num !== null);

  if (entries.length < 2) return null;

  const target =
    direction === 'min'
      ? Math.min(...entries.map((e) => e.num))
      : Math.max(...entries.map((e) => e.num));

  const leaders = entries.filter((e) => e.num === target);
  /* Do not highlight a tie when all cars share the exact same value */
  return leaders.length === 1 ? leaders[0].id : null;
}

function SectionIcon({ name }) {
  if (name === 'performance') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    );
  }
  if (name === 'dimensions') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function ComparePage() {
  const navigate = useNavigate();
  const { cars } = useCarCatalog();
  const { compareCars, removeFromCompare, clearCompare, addToCompare } = useCompare();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [modalSearchQuery, setModalSearchQuery] = useState('');
  const [selectedBrandFilter, setSelectedBrandFilter] = useState('All');
  const [showDifferencesOnly, setShowDifferencesOnly] = useState(false);

  /* Close modal on Escape key */
  useEffect(() => {
    if (!isAddModalOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsAddModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAddModalOpen]);

  /* Unique brands (reactive to catalog updates including admin-added vehicles) */
  const allBrands = useMemo(() => {
    return ['All', ...new Set(cars.map((c) => c.brand))];
  }, [cars]);

  /* Cars available to add into comparison */
  const availableCars = useMemo(() => {
    const comparedIds = new Set(compareCars.map((c) => c.id));
    const query = modalSearchQuery.trim().toLowerCase();
    return cars.filter((car) => {
      if (comparedIds.has(car.id)) return false;
      const matchesBrand = selectedBrandFilter === 'All' || car.brand === selectedBrandFilter;
      const matchesSearch =
        !query ||
        car.name.toLowerCase().includes(query) ||
        car.brand.toLowerCase().includes(query);
      return matchesBrand && matchesSearch;
    });
  }, [cars, compareCars, selectedBrandFilter, modalSearchQuery]);

  /* Resolved preset matchups that exist in the active catalog */
  const curatedPresets = useMemo(() => {
    return CURATED_MATCHUPS.map((matchup) => {
      const pair = matchup.carIds.map((id) => cars.find((c) => c.id === id)).filter(Boolean);
      return pair.length === 2 ? { ...matchup, pair } : null;
    }).filter(Boolean);
  }, [cars]);

  /* Technical specifications map for selected vehicles */
  const carSpecsMap = useMemo(() => {
    const map = {};
    compareCars.forEach((car) => {
      map[car.id] = getCarSpecifications(car);
    });
    return map;
  }, [compareCars]);

  /* Structured comparison sections driving the table, winners, and diff filter */
  const specSections = useMemo(() => {
    const rawSections = [
      {
        id: 'sec-performance',
        icon: 'performance',
        title: 'Performance & Drivetrain Telemetry',
        shortTitle: 'Performance',
        rows: [
          {
            key: 'acceleration',
            label: '0–100 km/h Sprint',
            sub: 'Factory Acceleration',
            emphasis: 'prominent',
            direction: 'min',
            badge: 'Quickest',
            getValue: (car) => carSpecsMap[car.id]?.acceleration || '—'
          },
          {
            key: 'topSpeed',
            label: 'Top Speed',
            sub: 'Maximum Velocity',
            emphasis: 'prominent',
            direction: 'max',
            badge: 'Fastest',
            getValue: (car) => carSpecsMap[car.id]?.topSpeed || '—'
          },
          {
            key: 'power',
            label: 'Maximum Power Output',
            sub: 'Brake Horsepower',
            emphasis: 'highlight',
            direction: 'max',
            badge: 'Most Powerful',
            getValue: (car) => carSpecsMap[car.id]?.power || '—'
          },
          {
            key: 'torque',
            label: 'Peak Torque',
            sub: 'Newton-Meters',
            direction: 'max',
            badge: 'Most Torque',
            getValue: (car) => carSpecsMap[car.id]?.torque || '—'
          },
          {
            key: 'engine',
            label: 'Engine & Displacement',
            sub: 'Powerplant Architecture',
            getValue: (car) => carSpecsMap[car.id]?.engine || car.fuel
          },
          {
            key: 'drivetrain',
            label: 'Drivetrain & Traction',
            sub: 'Drive Layout',
            getValue: (car) => carSpecsMap[car.id]?.drivetrain || 'All-Wheel Drive'
          },
          {
            key: 'transmission',
            label: 'Transmission',
            sub: 'Gearbox Type',
            getValue: (car) => car.transmission
          },
          {
            key: 'mileage',
            label: 'Fuel / Electric Range',
            sub: 'Efficiency Metric',
            getValue: (car) => car.mileage
          }
        ]
      },
      {
        id: 'sec-dimensions',
        icon: 'dimensions',
        title: 'Dimensions & Utility Capacities',
        shortTitle: 'Dimensions',
        rows: [
          {
            key: 'fuelCapacity',
            label: 'Fuel Tank / Battery',
            sub: 'Energy Capacity',
            getValue: (car) => carSpecsMap[car.id]?.fuelCapacity || 'Standard'
          },
          {
            key: 'bootSpace',
            label: 'Boot Space',
            sub: 'Cargo Volume',
            getValue: (car) => carSpecsMap[car.id]?.bootSpace || '—'
          },
          {
            key: 'groundClearance',
            label: 'Ground Clearance',
            sub: 'Ride Height',
            getValue: (car) => carSpecsMap[car.id]?.groundClearance || '—'
          },
          {
            key: 'kerbWeight',
            label: 'Kerb Weight',
            sub: 'Unladen Mass',
            getValue: (car) => carSpecsMap[car.id]?.kerbWeight || '—'
          },
          {
            key: 'seating',
            label: 'Seating Capacity',
            sub: 'Passenger Occupancy',
            getValue: (car) => `${car.seating} Occupants`
          },
          {
            key: 'bodyType',
            label: 'Body Style',
            sub: 'Chassis Class',
            getValue: (car) => car.bodyType
          }
        ]
      },
      {
        id: 'sec-ownership',
        icon: 'ownership',
        title: 'Ownership & Pricing Metrics',
        shortTitle: 'Ownership',
        rows: [
          {
            key: 'price',
            label: 'Ex-Showroom Price',
            sub: 'Base Pricing',
            emphasis: 'prominent',
            direction: 'min',
            badge: 'Best Value',
            getValue: (car) => formatIndianPrice(car.price),
            getRaw: (car) => car.price
          },
          {
            key: 'warranty',
            label: 'Manufacturer Warranty',
            sub: 'Coverage Terms',
            getValue: (car) => carSpecsMap[car.id]?.warranty || '3 Years / Unlimited km'
          },
          {
            key: 'rating',
            label: 'Satisfaction Rating',
            sub: 'Verified Reviews',
            direction: 'max',
            badge: 'Top Rated',
            getValue: (car) => `★ ${car.rating} / 5.0`,
            getRaw: (car) => car.rating
          }
        ]
      }
    ];

    return rawSections.map((section) => ({
      ...section,
      rows: section.rows.map((row) => {
        const displayValues = compareCars.map((car) => String(row.getValue(car)));
        const hasDifference = new Set(displayValues).size > 1;
        const winnerId = row.direction
          ? findWinnerId(compareCars, row.getRaw || row.getValue, row.direction)
          : null;
        return { ...row, hasDifference, winnerId };
      })
    }));
  }, [compareCars, carSpecsMap]);

  const totalRows = useMemo(
    () => specSections.reduce((sum, s) => sum + s.rows.length, 0),
    [specSections]
  );

  const differenceCount = useMemo(
    () =>
      specSections.reduce(
        (sum, s) => sum + s.rows.filter((r) => r.hasDifference).length,
        0
      ),
    [specSections]
  );

  /* Executive KPI summary cards shown above the matrix when >= 2 vehicles are compared */
  const executiveHighlights = useMemo(() => {
    if (compareCars.length < 2) return [];
    const lookup = [
      { title: 'Quickest 0–100', key: 'acceleration', direction: 'min', accent: 'emerald' },
      { title: 'Highest Power', key: 'power', direction: 'max', accent: 'azure' },
      { title: 'Top Velocity', key: 'topSpeed', direction: 'max', accent: 'azure' },
      { title: 'Best Value', key: 'price', direction: 'min', accent: 'amber' }
    ];

    const allRows = specSections.flatMap((s) => s.rows);
    return lookup
      .map((item) => {
        const row = allRows.find((r) => r.key === item.key);
        if (!row) return null;
        const winnerCar = row.winnerId
          ? compareCars.find((c) => c.id === row.winnerId)
          : null;
        if (!winnerCar) return null;
        return {
          title: item.title,
          accent: item.accent,
          carName: winnerCar.name,
          brand: winnerCar.brand,
          value: row.getValue(winnerCar)
        };
      })
      .filter(Boolean);
  }, [compareCars, specSections]);

  const hasVacantSlot = compareCars.length < 4;
  const totalMatrixCols = hasVacantSlot ? compareCars.length + 1 : compareCars.length;

  const handleLoadMatchup = (pair) => {
    clearCompare();
    pair.forEach((car) => addToCompare(car));
  };

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="compare-page-wrapper">
      <Header />

      <main className="compare-main-container">
        <div className="container">
          {/* Top Breadcrumbs & Actions */}
          <div className="compare-navigation-bar">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/" className="breadcrumb-item">Home</Link>
              <span className="breadcrumb-separator">/</span>
              <Link to="/new-cars" className="breadcrumb-item">Inventory</Link>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-item active">Vehicle Comparison</span>
            </nav>

            <div className="compare-top-controls">
              {hasVacantSlot && (
                <button
                  type="button"
                  className="btn-add-vehicle-slot"
                  onClick={() => setIsAddModalOpen(true)}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  <span>Add Vehicle ({compareCars.length}/4)</span>
                </button>
              )}

              {compareCars.length > 0 && (
                <button
                  type="button"
                  className="btn-clear-compare"
                  onClick={clearCompare}
                >
                  Clear All
                </button>
              )}
            </div>
          </div>

          {/* Editorial Hero Header */}
          <header className="compare-header-hero">
            <div className="compare-hero-copy">
              <span className="compare-eyebrow">Interactive Telemetry Matrix</span>
              <h1 className="compare-page-title">Vehicle Comparison Matrix</h1>
              <p className="compare-page-subtitle">
                Benchmark acceleration, output, dimensions, and ownership value side-by-side across up to four flagship models.
              </p>
            </div>
            <div className="compare-slot-meter" aria-label={`${compareCars.length} of 4 comparison slots filled`}>
              <span className="slot-meter-label">Slots Active</span>
              <div className="slot-meter-bars">
                {[0, 1, 2, 3].map((idx) => (
                  <span
                    key={idx}
                    className={`slot-meter-bar ${idx < compareCars.length ? 'filled' : ''}`}
                  />
                ))}
              </div>
              <strong className="slot-meter-count">{compareCars.length} / 4</strong>
            </div>
          </header>

          {/* Empty / Single-Vehicle State */}
          {compareCars.length < 2 ? (
            <section className="compare-empty-hub">
              <div className="empty-hub-card">
                <div className="empty-hub-icon" aria-hidden="true">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v18" />
                    <path d="M3 8h6" />
                    <path d="M3 16h6" />
                    <path d="M15 8h6" />
                    <path d="M15 16h6" />
                    <circle cx="6" cy="8" r="1.5" />
                    <circle cx="18" cy="16" r="1.5" />
                  </svg>
                </div>

                <h2>
                  {compareCars.length === 0
                    ? 'Build Your Comparison Lineup'
                    : 'Add 1 More Vehicle to Unlock Telemetry'}
                </h2>
                <p>
                  {compareCars.length === 0
                    ? 'Select 2 to 4 vehicles from the Torque Talk showroom—or launch a curated head-to-head matchup below.'
                    : `${compareCars[0].brand} ${compareCars[0].name} is locked into Slot 1. Pick at least one rival to reveal full performance winners.`}
                </p>

                {/* 4 Visual Comparison Slots */}
                <div className="empty-slots-grid">
                  {[0, 1, 2, 3].map((slotIdx) => {
                    const car = compareCars[slotIdx];
                    if (car) {
                      return (
                        <div key={car.id} className="empty-slot-filled">
                          <img
                            src={car.image}
                            alt={car.name}
                            className="empty-slot-img"
                            onError={handleCarImageError}
                          />
                          <div className="empty-slot-meta">
                            <span className="empty-slot-tag">Slot {slotIdx + 1}</span>
                            <strong>{car.name}</strong>
                            <span className="empty-slot-price">{formatIndianPrice(car.price)}</span>
                          </div>
                          <button
                            type="button"
                            className="btn-remove-preview"
                            onClick={() => removeFromCompare(car.id)}
                            aria-label={`Remove ${car.name}`}
                            title="Remove"
                          >
                            ✕
                          </button>
                        </div>
                      );
                    }
                    return (
                      <button
                        key={slotIdx}
                        type="button"
                        className="empty-slot-vacant"
                        onClick={() => setIsAddModalOpen(true)}
                      >
                        <span className="empty-slot-plus">+</span>
                        <span className="empty-slot-label">Slot {slotIdx + 1}</span>
                        <span className="empty-slot-hint">Select vehicle</span>
                      </button>
                    );
                  })}
                </div>

                <div className="empty-hub-actions">
                  <button
                    type="button"
                    className="btn-primary-action"
                    onClick={() => setIsAddModalOpen(true)}
                  >
                    + Choose Vehicle to Compare
                  </button>
                  <button
                    type="button"
                    className="btn-secondary-action"
                    onClick={() => navigate('/new-cars')}
                  >
                    Browse All Inventory
                  </button>
                </div>

                {/* Curated 1-Click Head-to-Head Matchups */}
                {curatedPresets.length > 0 && (
                  <div className="curated-matchups-wrap">
                    <span className="curated-matchups-label">Popular Head-to-Head Matchups</span>
                    <div className="curated-matchups-grid">
                      {curatedPresets.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          className="curated-matchup-card"
                          onClick={() => handleLoadMatchup(preset.pair)}
                        >
                          <span className="matchup-eyebrow">{preset.label}</span>
                          <div className="matchup-pair-names">
                            <strong>{preset.pair[0].name}</strong>
                            <span className="matchup-vs">vs</span>
                            <strong>{preset.pair[1].name}</strong>
                          </div>
                          <span className="matchup-cta">Load Comparison →</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          ) : (
            <>
              {/* Executive KPI Winner Ribbon */}
              {executiveHighlights.length > 0 && (
                <section className="compare-highlights-strip" aria-label="Comparison Leaders">
                  {executiveHighlights.map((item) => (
                    <div key={item.title} className={`highlight-kpi highlight-${item.accent}`}>
                      <span className="highlight-kpi-label">{item.title}</span>
                      <strong className="highlight-kpi-value">{item.value}</strong>
                      <span className="highlight-kpi-car">
                        {item.brand} {item.carName}
                      </span>
                    </div>
                  ))}
                </section>
              )}

              {/* Matrix Controls Toolbar */}
              <div className="compare-matrix-toolbar">
                <div className="toolbar-jump-pills" role="navigation" aria-label="Jump to section">
                  {specSections.map((section) => (
                    <button
                      key={section.id}
                      type="button"
                      className="toolbar-jump-btn"
                      onClick={() => scrollToSection(section.id)}
                    >
                      {section.shortTitle}
                    </button>
                  ))}
                </div>

                <div className="toolbar-right-tools">
                  <span className="toolbar-diff-count">
                    {differenceCount} of {totalRows} metrics differ
                  </span>
                  <button
                    type="button"
                    className={`toolbar-diff-toggle ${showDifferencesOnly ? 'active' : ''}`}
                    aria-pressed={showDifferencesOnly}
                    onClick={() => setShowDifferencesOnly((prev) => !prev)}
                  >
                    <span className="toggle-track" aria-hidden="true">
                      <span className="toggle-thumb" />
                    </span>
                    <span>Differences Only</span>
                  </button>
                </div>
              </div>

              {/* Comparison Matrix Table */}
              <div className="compare-table-wrapper">
                <div
                  className="compare-matrix-table"
                  style={{ '--compare-cols': totalMatrixCols }}
                >
                  {/* Header Vehicle Cards Row */}
                  <div className="matrix-row matrix-header-row">
                    <div className="matrix-cell matrix-label-cell matrix-label-head">
                      <span className="label-category">Lineup</span>
                      <strong className="label-metric">Selected Models</strong>
                      <span className="label-sub">{compareCars.length} of 4 slots active</span>
                    </div>

                    {compareCars.map((car) => (
                      <div key={car.id} className="matrix-cell matrix-car-card-cell">
                        <button
                          type="button"
                          className="btn-remove-car"
                          onClick={() => removeFromCompare(car.id)}
                          aria-label={`Remove ${car.name}`}
                          title={`Remove ${car.name}`}
                        >
                          ✕
                        </button>

                        <div
                          className="car-cell-img-wrapper"
                          onClick={() => navigate(`/car/${car.id}`)}
                          title="View Full Showcase"
                        >
                          <img
                            src={car.image}
                            alt={car.name}
                            className="car-cell-img"
                            onError={handleCarImageError}
                          />
                          <div className="car-cell-img-scrim" aria-hidden="true" />
                          <span className={`cell-badge ${car.isUsed ? 'badge-used' : 'badge-new'}`}>
                            {car.isUsed ? 'Pre-Owned' : 'New'}
                          </span>
                        </div>

                        <div className="car-cell-meta">
                          <span className="car-cell-brand">{car.brand}</span>
                          <h3
                            className="car-cell-name"
                            onClick={() => navigate(`/car/${car.id}`)}
                          >
                            {car.name}
                          </h3>
                          <div className="car-cell-price">{formatIndianPrice(car.price)}</div>

                          <button
                            type="button"
                            className="btn-cell-view"
                            onClick={() => navigate(`/car/${car.id}`)}
                          >
                            View Showcase →
                          </button>
                        </div>
                      </div>
                    ))}

                    {hasVacantSlot && (
                      <div
                        className="matrix-cell matrix-add-slot-cell"
                        role="button"
                        tabIndex={0}
                        onClick={() => setIsAddModalOpen(true)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setIsAddModalOpen(true);
                          }
                        }}
                      >
                        <div className="add-slot-inner">
                          <span className="add-slot-icon">+</span>
                          <span className="add-slot-text">Add Vehicle</span>
                          <span className="add-slot-sub">Slot {compareCars.length + 1} of 4</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Spec Sections */}
                  {specSections.map((section) => {
                    const visibleRows = showDifferencesOnly
                      ? section.rows.filter((r) => r.hasDifference)
                      : section.rows;

                    if (visibleRows.length === 0) return null;

                    return (
                      <React.Fragment key={section.id}>
                        <div id={section.id} className="matrix-section-divider">
                          <span className="section-divider-icon">
                            <SectionIcon name={section.icon} />
                          </span>
                          <span>{section.title}</span>
                          <span className="section-divider-count">
                            {visibleRows.length} {visibleRows.length === 1 ? 'metric' : 'metrics'}
                          </span>
                        </div>

                        {visibleRows.map((row) => (
                          <div
                            key={row.key}
                            className={`matrix-row ${row.hasDifference && showDifferencesOnly ? 'matrix-row-diff' : ''}`}
                          >
                            <div className="matrix-cell matrix-label-cell">
                              <span className="label-metric">
                                {row.label}
                                {row.hasDifference && !showDifferencesOnly && (
                                  <span
                                    className="diff-indicator-dot"
                                    title="Values differ across selected models"
                                    aria-hidden="true"
                                  />
                                )}
                              </span>
                              <span className="label-sub">{row.sub}</span>
                            </div>

                            {compareCars.map((car) => {
                              const isWinner = row.winnerId === car.id;
                              const valueClass =
                                row.emphasis === 'prominent'
                                  ? 'cell-data-prominent'
                                  : row.emphasis === 'highlight'
                                    ? 'cell-data-highlight'
                                    : 'cell-data';

                              return (
                                <div
                                  key={car.id}
                                  className={`matrix-cell ${isWinner ? 'cell-winner' : ''}`}
                                >
                                  <span className={valueClass}>{row.getValue(car)}</span>
                                  {isWinner && row.badge && (
                                    <span className="winner-tag">{row.badge}</span>
                                  )}
                                </div>
                              );
                            })}

                            {hasVacantSlot && <div className="matrix-cell empty-filler-cell" />}
                          </div>
                        ))}
                      </React.Fragment>
                    );
                  })}

                  {/* Bottom Action Row */}
                  <div className="matrix-row matrix-actions-row">
                    <div className="matrix-cell matrix-label-cell">
                      <span className="label-metric">Next Step</span>
                      <span className="label-sub">Private Concierge</span>
                    </div>
                    {compareCars.map((car) => (
                      <div key={car.id} className="matrix-cell">
                        <button
                          type="button"
                          className="btn-matrix-testdrive"
                          onClick={() => navigate(`/book-test-drive?carId=${car.id}`)}
                        >
                          Book Test Drive
                        </button>
                      </div>
                    ))}
                    {hasVacantSlot && <div className="matrix-cell empty-filler-cell" />}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Vehicle Selection Modal */}
      {isAddModalOpen && (
        <div
          className="compare-modal-backdrop"
          onClick={() => setIsAddModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Select Vehicle to Compare"
        >
          <div className="compare-modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-eyebrow">Showroom Catalog</span>
                <h2>Select Vehicle to Compare</h2>
                <p>
                  {availableCars.length} available models · {compareCars.length}/4 slots filled
                </p>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setIsAddModalOpen(false)}
                aria-label="Close vehicle selector"
              >
                ✕
              </button>
            </div>

            <div className="modal-filter-toolbar">
              <div className="modal-search-wrapper">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  placeholder="Search by car model or brand..."
                  value={modalSearchQuery}
                  onChange={(e) => setModalSearchQuery(e.target.value)}
                  className="modal-search-input"
                  autoFocus
                />
                {modalSearchQuery && (
                  <button
                    type="button"
                    className="modal-search-clear"
                    onClick={() => setModalSearchQuery('')}
                    aria-label="Clear search"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="modal-brand-pills">
                {allBrands.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    className={`brand-pill-btn ${selectedBrandFilter === brand ? 'active' : ''}`}
                    onClick={() => setSelectedBrandFilter(brand)}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            <div className="modal-cars-grid">
              {availableCars.length > 0 ? (
                availableCars.map((car) => (
                  <div key={car.id} className="modal-car-card">
                    <div className="modal-car-img-wrap">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="modal-car-img"
                        loading="lazy"
                        onError={handleCarImageError}
                      />
                    </div>
                    <div className="modal-car-info">
                      <span className="modal-car-brand">{car.brand}</span>
                      <h4 className="modal-car-title">{car.name}</h4>
                      <span className="modal-car-price">{formatIndianPrice(car.price)}</span>
                      <span className="modal-car-specs">
                        {car.fuel} · {car.transmission}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn-add-modal-car"
                      onClick={() => {
                        addToCompare(car);
                        setIsAddModalOpen(false);
                      }}
                    >
                      + Add to Compare
                    </button>
                  </div>
                ))
              ) : (
                <div className="modal-empty-results">
                  <p>No vehicles match your search. Reset the brand filter or keyword to browse all models.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default ComparePage;
