import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { formatIndianPrice } from '../components/CarCard';
import { useAuth } from '../context/AuthContext';
import { useCarCatalog } from '../context/CarCatalogContext';
import { useCompare } from '../context/CompareContext';
import { useGarage } from '../context/GarageContext';
import { useUserPreferencesStore } from '../store/userPreferencesStore';
import {
  StatCard,
  FleetBreakdownChart,
  SavedCalculationsTable,
  RecentlyViewedStrip,
  AddCarForm
} from '../components/dashboard';
import './DashboardPage.css';

function KpiIcon({ name }) {
  if (name === 'value') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    );
  }
  if (name === 'garage') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 17H3a2 2 0 0 1-2-2V9l3-5h16l3 5v6a2 2 0 0 1-2 2h-2" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
      </svg>
    );
  }
  if (name === 'compare') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18" />
        <path d="M4 8h5M4 16h5M15 8h5M15 16h5" />
      </svg>
    );
  }
  if (name === 'emi') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="6" x2="16" y2="6" />
        <line x1="8" y1="10" x2="8.01" y2="10" />
        <line x1="12" y1="10" x2="12.01" y2="10" />
        <line x1="16" y1="10" x2="16.01" y2="10" />
        <line x1="8" y1="14" x2="8.01" y2="14" />
        <line x1="12" y1="14" x2="12.01" y2="14" />
        <line x1="16" y1="14" x2="16.01" y2="14" />
      </svg>
    );
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

const SECTION_LINKS = [
  { id: 'dash-overview', label: 'KPIs' },
  { id: 'dash-analytics', label: 'Fleet Analytics' },
  { id: 'dash-add-car', label: 'Add Vehicle' },
  { id: 'dash-emi', label: 'EMI Plans' },
  { id: 'dash-history', label: 'Recent Views' }
];

function DashboardPage() {
  const navigate = useNavigate();
  const { currentUser, isAdmin, logout } = useAuth();
  const { cars } = useCarCatalog();
  const { compareCars } = useCompare();
  const { financialSummary } = useGarage();
  const savedCalculations = useUserPreferencesStore((s) => s.savedCalculations);
  const preferredHubCity = useUserPreferencesStore((s) => s.preferredHubCity);

  if (!isAdmin) {
    return (
      <div className="dashboard-page-wrapper">
        <Header />
        <main className="dashboard-main container">
          <div className="dashboard-unauthorized" role="alert">
            <h1>Access Restricted</h1>
            <p>Administrator authentication is required to view this dashboard.</p>
            <button type="button" className="btn-dashboard-home" onClick={() => navigate('/signup')}>
              Go to Sign Up / Admin Login
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const garageValue =
    financialSummary.totalOnRoadPrice > 0
      ? formatIndianPrice(financialSummary.totalOnRoadPrice)
      : '₹ 0.00 Lakh';

  const initials = (currentUser?.name || 'Admin')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const kpiCards = [
    {
      label: 'Garage Total On-Road Value',
      value: garageValue,
      subtitle: 'Incl. RTO, Insurance & TCS',
      icon: <KpiIcon name="value" />,
      accent: 'azure'
    },
    {
      label: 'Cars in Garage',
      value: financialSummary.itemsCount,
      subtitle: 'Active reservations',
      icon: <KpiIcon name="garage" />,
      accent: 'emerald'
    },
    {
      label: 'Compare Count',
      value: compareCars.length,
      subtitle: 'Max 4 vehicles',
      icon: <KpiIcon name="compare" />,
      accent: 'gold'
    },
    {
      label: 'Saved EMI Plans',
      value: savedCalculations.length,
      subtitle: 'Portfolio calculations',
      icon: <KpiIcon name="emi" />,
      accent: 'default'
    },
    {
      label: 'Preferred Hub City',
      value: preferredHubCity || 'Mumbai',
      subtitle: 'Primary handover studio',
      icon: <KpiIcon name="city" />,
      accent: 'red'
    }
  ];

  const handleAdminLogout = () => {
    logout();
    navigate('/signup');
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="dashboard-page-wrapper">
      <Header />

      <main className="dashboard-main container">
        {/* Executive Command Header */}
        <section className="dashboard-hero">
          <div className="dashboard-hero-left">
            <div className="dashboard-avatar" aria-hidden="true">
              {initials}
            </div>
            <div>
              <div className="dashboard-eyebrow-row">
                <span className="dashboard-live-dot" aria-hidden="true" />
                <span className="dashboard-eyebrow">Torque Talk Executive Command</span>
              </div>
              <h1 className="dashboard-title">Admin Dashboard</h1>
              <p className="dashboard-subtitle">
                Signed in as <strong>{currentUser?.name}</strong> ({currentUser?.email}) ·{' '}
                <span>{cars.length} catalog models live</span>
              </p>
            </div>
          </div>

          <div className="dashboard-hero-actions">
            <button
              type="button"
              className="btn-dashboard-outline"
              onClick={() => navigate('/new-cars')}
            >
              Manage Inventory
            </button>
            <button type="button" className="btn-dashboard-outline" onClick={() => navigate('/')}>
              View Showroom
            </button>
            <button type="button" className="btn-dashboard-logout" onClick={handleAdminLogout}>
              Logout
            </button>
          </div>
        </section>

        {/* Quick Section Navigation Bar */}
        <nav className="dashboard-jump-nav" aria-label="Dashboard sections">
          {SECTION_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              className="dashboard-jump-pill"
              onClick={() => scrollToSection(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <section id="dash-overview" className="dashboard-stats-grid" aria-label="Dashboard KPIs">
          {kpiCards.map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
        </section>

        <div id="dash-analytics" className="dashboard-anchor">
          <FleetBreakdownChart cars={cars} />
        </div>

        <div id="dash-add-car" className="dashboard-anchor">
          <AddCarForm />
        </div>

        <div id="dash-emi" className="dashboard-anchor">
          <SavedCalculationsTable />
        </div>

        <div id="dash-history" className="dashboard-anchor">
          <RecentlyViewedStrip />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default DashboardPage;
