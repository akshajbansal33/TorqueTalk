import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { brands } from '../data/brands';
import { useCarCatalog } from '../context/CarCatalogContext';
import { formatIndianPrice } from '../components/CarCard';
import { CAR_IMAGE_FALLBACK, handleCarImageError } from '../utils/carMedia';
import './BrandsPage.css';

const BRAND_ORIGIN = {
  BMW: 'Germany',
  'Mercedes-Benz': 'Germany',
  Porsche: 'Germany',
  Audi: 'Germany',
  'Aston Martin': 'United Kingdom',
  'Land Rover': 'United Kingdom',
  Jaguar: 'United Kingdom',
  Lamborghini: 'Italy',
  Lexus: 'Japan'
};

const ORIGIN_FILTERS = ['All', 'Germany', 'United Kingdom', 'Italy', 'Japan'];

function MarqueLogo({ logo, logoText, name }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!logo || imgFailed) {
    return <span className="marque-logo-fallback">{logoText || name.slice(0, 2)}</span>;
  }

  return (
    <img
      src={logo}
      alt={`${name} emblem`}
      loading="lazy"
      onError={() => setImgFailed(true)}
    />
  );
}

function BrandsPage() {
  const navigate = useNavigate();
  const { cars } = useCarCatalog();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrigin, setSelectedOrigin] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  /* Enrich each brand with live fleet metrics and flagship photo from CarCatalogContext */
  const enrichedBrands = useMemo(() => {
    return brands.map((brand) => {
      const brandCars = cars.filter((car) => car.brand === brand.name);
      const sortedByPrice = [...brandCars].sort((a, b) => Number(a.price) - Number(b.price));
      const newCount = brandCars.filter((car) => !car.isUsed).length;
      const featuredCar =
        brandCars.find((car) => String(car.image || '').startsWith('/Image/')) ||
        sortedByPrice[sortedByPrice.length - 1] ||
        null;

      return {
        ...brand,
        origin: BRAND_ORIGIN[brand.name] || 'Global',
        modelCount: brandCars.length,
        newCount,
        minPrice: sortedByPrice[0]?.price || 0,
        featuredImage: featuredCar?.image || CAR_IMAGE_FALLBACK
      };
    });
  }, [cars]);

  const bodyTypeCount = useMemo(() => new Set(cars.map((c) => c.bodyType)).size, [cars]);
  const totalNewCount = useMemo(() => cars.filter((c) => !c.isUsed).length, [cars]);

  const filteredBrands = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = enrichedBrands.filter((brand) => {
      const matchesOrigin = selectedOrigin === 'All' || brand.origin === selectedOrigin;
      const matchesSearch =
        !query ||
        brand.name.toLowerCase().includes(query) ||
        brand.tagline.toLowerCase().includes(query) ||
        brand.origin.toLowerCase().includes(query);
      return matchesOrigin && matchesSearch;
    });

    if (sortBy === 'models') {
      return [...list].sort((a, b) => b.modelCount - a.modelCount);
    }
    if (sortBy === 'alpha') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'price') {
      return [...list].sort((a, b) => a.minPrice - b.minPrice);
    }
    return list;
  }, [enrichedBrands, searchQuery, selectedOrigin, sortBy]);

  const handleBrandClick = (brandName) => {
    navigate(`/new-cars?brand=${encodeURIComponent(brandName)}&mode=brand`);
  };

  return (
    <div className="brands-directory-page">
      <Header />

      {/* Cinematic Video Hero (Aston Martin footage preserved) */}
      <section className="marque-hero" aria-label="Authorized Luxury Marques">
        <video
          className="marque-hero-video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/video/Aston martin.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="marque-hero-overlay" aria-hidden="true" />

        <button
          type="button"
          className="marque-back-btn"
          onClick={() => navigate('/')}
          title="Back to Home"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span>Back to Home</span>
        </button>

        <div className="marque-hero-inner">
          <div className="marque-hero-copy">
            <span className="marque-eyebrow">Authorized Global Marques</span>
            <h1 className="marque-hero-title">World-Class Automotive Houses</h1>
            <p className="marque-hero-subtitle">
              Discover heritage performance, bespoke craftsmanship, and flagship allocations across{' '}
              {brands.length} iconic manufacturers.
            </p>
          </div>

          <div className="marque-hero-stats" aria-label="Marque directory statistics">
            <div className="marque-stat">
              <strong>{brands.length}</strong>
              <span>Marques</span>
            </div>
            <span className="marque-stat-divider" aria-hidden="true" />
            <div className="marque-stat">
              <strong>{cars.length}</strong>
              <span>Models</span>
            </div>
            <span className="marque-stat-divider" aria-hidden="true" />
            <div className="marque-stat">
              <strong>{bodyTypeCount}</strong>
              <span>Body Styles</span>
            </div>
            <span className="marque-stat-divider" aria-hidden="true" />
            <div className="marque-stat">
              <strong>{totalNewCount}</strong>
              <span>New Fleet</span>
            </div>
          </div>
        </div>
      </section>

      <main className="marque-main">
        {/* Search, Region Filter & Sort Toolbar */}
        <section className="marque-toolbar" aria-label="Filter and sort marques">
          <div className="marque-search-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search marque, tagline, or country..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search brands"
            />
            {searchQuery && (
              <button
                type="button"
                className="marque-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <div className="marque-filter-group" role="group" aria-label="Filter by origin">
            {ORIGIN_FILTERS.map((origin) => (
              <button
                key={origin}
                type="button"
                className={`marque-origin-pill ${selectedOrigin === origin ? 'active' : ''}`}
                onClick={() => setSelectedOrigin(origin)}
              >
                {origin}
              </button>
            ))}
          </div>

          <div className="marque-sort-wrap">
            <label htmlFor="marque-sort">Sort</label>
            <select
              id="marque-sort"
              className="marque-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="models">Most Models</option>
              <option value="alpha">Name A–Z</option>
              <option value="price">Starting Price</option>
            </select>
          </div>
        </section>

        {/* Editorial Marque Grid */}
        {filteredBrands.length > 0 ? (
          <section className="marque-grid" aria-label="Luxury car brands">
            {filteredBrands.map((brand) => (
              <button
                key={brand.id}
                type="button"
                className="marque-card"
                onClick={() => handleBrandClick(brand.name)}
              >
                <div className="marque-card-media">
                  <img
                    src={brand.featuredImage}
                    alt={`${brand.name} flagship`}
                    className="marque-card-img"
                    loading="lazy"
                    onError={handleCarImageError}
                  />
                  <div className="marque-card-scrim" aria-hidden="true" />
                  <span className="marque-origin-chip">{brand.origin}</span>
                </div>

                <div className="marque-card-body">
                  <div className="marque-logo-medallion">
                    <MarqueLogo logo={brand.logo} logoText={brand.logoText} name={brand.name} />
                  </div>

                  <span className="marque-model-count-badge">
                    {brand.modelCount} {brand.modelCount === 1 ? 'Model' : 'Models'}
                  </span>

                  <h2 className="marque-name">{brand.name}</h2>
                  <p className="marque-tagline">{brand.tagline}</p>

                  <div className="marque-card-footer">
                    <div className="marque-price-block">
                      <span className="marque-price-label">Starting From</span>
                      <span className="marque-price-value">
                        {brand.minPrice > 0 ? formatIndianPrice(brand.minPrice) : 'On Request'}
                      </span>
                    </div>
                    <span className="marque-explore-cta">Explore Collection →</span>
                  </div>
                </div>
              </button>
            ))}
          </section>
        ) : (
          <div className="marque-empty-state">
            <h3>No Marques Found</h3>
            <p>No automotive house matches your current search or origin filter.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedOrigin('All');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default BrandsPage;
