import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import BodyTypeCard from '../components/BodyTypeCard';
import Footer from '../components/Footer';
import { bodyTypes } from '../data/bodyTypes';
import { useCarCatalog } from '../context/CarCatalogContext';
import './Home.css';

const BODY_TYPE_MAP = {
  Limousine: 'sedan',
  'SUV Range': 'suv',
  'Cabriolets / Roadsters': 'coupe'
};

function BodyTypesPage() {
  const navigate = useNavigate();
  const { cars } = useCarCatalog();

  const handleBodyTypeClick = (bodyTypeName) => {
    navigate(`/new-cars?bodyType=${encodeURIComponent(bodyTypeName)}`);
  };

  const getBodyTypeCount = (name) => {
    const targetType = BODY_TYPE_MAP[name] || name.toLowerCase();
    return cars.filter((car) => !car.isUsed && car.bodyType.toLowerCase() === targetType).length;
  };

  return (
    <div className="bodytypes-page-wrapper" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <div className="bodytypes-hero">
        <video
          className="bodytypes-hero-video"
          autoPlay
          loop
          muted
          playsInline
          src="/video/home.mp4"
        >
          Your browser does not support the video tag.
        </video>
        <div className="bodytypes-hero-overlay"></div>

        <button className="bodytypes-back-btn" onClick={() => navigate('/')} title="Back to Home">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px' }} className="back-arrow-svg">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Home
        </button>
      </div>

      <main style={{ flexGrow: 1 }} className="page-container">
        <div className="bodytypes-grid" style={{ margin: '0' }}>
          {bodyTypes.map((type) => (
            <BodyTypeCard
              key={type.id}
              bodyType={type}
              dynamicCount={getBodyTypeCount(type.name)}
              onClick={handleBodyTypeClick}
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default BodyTypesPage;
