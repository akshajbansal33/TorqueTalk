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

  const kpiCards = [
    {
      label: 'Garage Total On-Road Value',
      value: garageValue,
      subtitle: 'Incl. RTO, Insurance & TCS',
      accent: 'red'
    },
    {
      label: 'Cars in Garage',
      value: financialSummary.itemsCount,
      subtitle: 'Active reservations',
      accent: 'gold'
    },
    {
      label: 'Compare Count',
      value: compareCars.length,
      subtitle: 'Max 4 vehicles'
    },
    {
      label: 'Saved EMI Plans',
      value: savedCalculations.length,
      subtitle: 'Portfolio calculations'
    },
    {
      label: 'Preferred Hub City',
      value: preferredHubCity || 'Mumbai',
      subtitle: 'Primary handover studio'
    }
  ];

  const handleAdminLogout = () => {
    logout();
    navigate('/signup');
  };

  return (
    <div className="dashboard-page-wrapper">
      <Header />

      <main className="dashboard-main container">
        <section className="dashboard-hero">
          <div>
            <span className="dashboard-eyebrow">Torque Talk Executive Command</span>
            <h1 className="dashboard-title">Admin Dashboard</h1>
            <p className="dashboard-subtitle">
              Signed in as <strong>{currentUser?.name}</strong> ({currentUser?.email})
            </p>
          </div>
          <div className="dashboard-hero-actions">
            <button type="button" className="btn-dashboard-outline" onClick={() => navigate('/')}>
              View Showroom
            </button>
            <button type="button" className="btn-dashboard-logout" onClick={handleAdminLogout}>
              Logout
            </button>
          </div>
        </section>

        <section className="dashboard-stats-grid" aria-label="Dashboard KPIs">
          {kpiCards.map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
        </section>

        <FleetBreakdownChart cars={cars} />
        <AddCarForm />
        <SavedCalculationsTable />
        <RecentlyViewedStrip />
      </main>

      <Footer />
    </div>
  );
}

export default DashboardPage;
