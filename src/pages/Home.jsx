import React, { useCallback } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import HomeShowcase from '../components/HomeShowcase';
import EditorialCarShowcase from '../components/EditorialCarShowcase';
import CompareBar from '../components/CompareBar';
import SectionTitle from '../components/SectionTitle';
import Footer from '../components/Footer';
import { useCompare } from '../context/CompareContext';
import './Home.css';

/*
  Home Page Component
  - Cinematic full-bleed Hero
  - Three-column HomeShowcase (New Cars, Brands, Compare)
  - Two-section EditorialCarShowcase (Porsche 911, Lamborghini Temerario, Aston Martin DB12, Aston Martin Valhalla)
  - Why Choose Torque Talk & Footer
*/
function Home() {
  const { compareCars, removeFromCompare, clearCompare } = useCompare();

  const scrollToCatalog = useCallback(() => {
    const element = document.getElementById('popular-cars');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCompareRemove = useCallback(
    (car) => {
      removeFromCompare(car.id);
    },
    [removeFromCompare]
  );

  const handleClearAllCompare = useCallback(() => {
    clearCompare();
  }, [clearCompare]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <Hero onScrollToCatalog={scrollToCatalog} />

      <main style={{ flexGrow: 1 }}>
        {/* Three-Column Navigation Showcase (New Cars, Brands, Compare) */}
        <HomeShowcase />

        {/* Two-Section Editorial Showcase (4 Luxury Models with Hover-to-Play Video) */}
        <EditorialCarShowcase />

        {/* Why Choose Torque Talk Section */}
        <section id="why-us" className="section-wrapper">
          <div className="container">
            <SectionTitle
              title="Why Choose Torque Talk?"
              subtitle="India's leading auto research portal"
            />
            <div className="why-us-grid">
              <div className="why-us-card">
                <div className="why-us-icon-wrapper">⚖️</div>
                <h3 className="why-us-title">Detailed Comparisons</h3>
                <p className="why-us-desc">
                  Compare up to 4 models side-by-side on prices, gearbox capacities, fuel mileage,
                  and star ratings to discover your fit.
                </p>
              </div>
              <div className="why-us-card">
                <div className="why-us-icon-wrapper">🔍</div>
                <h3 className="why-us-title">Smart Filter Match</h3>
                <p className="why-us-desc">
                  Refine listings down to specific seating capacities, budgets, brands, or
                  transmission styles instantly without delays.
                </p>
              </div>
              <div className="why-us-card">
                <div className="why-us-icon-wrapper">🛡️</div>
                <h3 className="why-us-title">Premium Showroom</h3>
                <p className="why-us-desc">
                  Explore high-fidelity images, ratings, specs, and details of the finest brand new
                  luxury cars in the market.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <CompareBar
        compareCars={compareCars}
        onRemove={handleCompareRemove}
        onClearAll={handleClearAllCompare}
      />

      <Footer />
    </div>
  );
}

export default Home;
