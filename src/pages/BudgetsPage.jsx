import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import BudgetCard from '../components/BudgetCard';
import Footer from '../components/Footer';
import { budgets } from '../data/budgets';
import { useCarCatalog } from '../context/CarCatalogContext';
import './Home.css';

// Price bounds (min exclusive, max inclusive) for each budget tier
const BUDGET_RANGES = {
  '9000000': [0, 9000000],
  '12000000': [9000000, 12000000],
  '18000000': [12000000, 18000000],
  '25000000': [18000000, 25000000],
  '40000000': [25000000, 40000000],
  luxury: [40000000, Infinity]
};

function BudgetsPage() {
  const navigate = useNavigate();
  const { cars } = useCarCatalog();

  const handleBudgetClick = (budgetValue) => {
    navigate(`/new-cars?budget=${encodeURIComponent(budgetValue)}&mode=budget`);
  };

  const getBudgetCount = (value) => {
    const range = BUDGET_RANGES[value];
    if (!range) return 0;
    const [minPrice, maxPrice] = range;
    return cars.filter((car) => !car.isUsed && car.price > minPrice && car.price <= maxPrice).length;
  };

  return (
    <div className="budgets-page-wrapper" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <div className="budgets-hero">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/video/budget_car.png"
          src="/video/home.mp4"
          className="budgets-hero-img"
        >
          Your browser does not support the video tag.
        </video>
        <div className="budgets-hero-overlay"></div>

        <button className="budgets-back-btn" onClick={() => navigate('/')} title="Back to Home">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px' }} className="back-arrow-svg">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Home
        </button>
      </div>

      <main style={{ flexGrow: 1 }} className="page-container">
        <div className="budgets-grid" style={{ margin: '0' }}>
          {budgets.map((budget) => (
            <BudgetCard
              key={budget.id}
              budget={budget}
              dynamicCount={getBudgetCount(budget.value)}
              onClick={handleBudgetClick}
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default BudgetsPage;
