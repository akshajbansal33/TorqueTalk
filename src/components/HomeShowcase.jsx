import React from 'react';
import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import './HomeShowcase.css';

/*
  HomeShowcase Component
  Luxury 3-column navigation showcase styled to match Torque Talk's
  cinematic glassmorphism and electric azure automotive aesthetic.
*/
function HomeShowcase() {
  const { compareCars } = useCompare();

  const showcaseItems = [
    {
      id: 'new-cars',
      tag: '01 · Inventory',
      title: 'New Cars',
      description: 'Discover flagship launches and handpicked luxury models.',
      cta: 'Explore New Cars',
      to: '/new-cars',
      icon: (
        <svg width="44" height="36" viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16l4-7h18l4 7" />
          <path d="M20 16h30a3 3 0 0 1 3 3v8h-4" />
          <path d="M11 24l4.5-8.5h19L39 24" />
          <rect x="8" y="24" width="34" height="10" rx="2.5" />
          <path d="M11 34v3a1.5 1.5 0 0 0 3 0v-3M36 34v3a1.5 1.5 0 0 0 3 0v-3" />
          <circle cx="14.5" cy="29" r="2" />
          <circle cx="35.5" cy="29" r="2" />
          <path d="M21 29h8" />
        </svg>
      )
    },
    {
      id: 'brands',
      tag: '02 · Marques',
      title: 'Brands',
      description: 'Browse iconic performance and heritage manufacturers.',
      cta: 'Explore Brands',
      to: '/brands',
      icon: (
        <svg width="44" height="36" viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 24l4-8h16" />
          <path d="M9 24h30v10H9z" />
          <path d="M12 34v3a1.5 1.5 0 0 0 3 0v-3M33 34v3a1.5 1.5 0 0 0 3 0v-3" />
          <circle cx="15" cy="29" r="2" />
          <circle cx="33" cy="29" r="2" />
          <circle cx="42" cy="16" r="8" />
          <path d="M48 22l6 6" />
        </svg>
      )
    },
    {
      id: 'compare',
      tag: '03 · Matrix',
      title: 'Compare',
      description: 'Evaluate specs, pricing, and performance side-by-side.',
      cta: compareCars.length > 0 ? `Compare Models (${compareCars.length})` : 'Compare Models',
      to: '/compare',
      icon: (
        <svg width="44" height="36" viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 24l4.5-8.5h17L38 24" />
          <rect x="9" y="24" width="32" height="10" rx="2.5" />
          <path d="M12 34v3a1.5 1.5 0 0 0 3 0v-3M35 34v3a1.5 1.5 0 0 0 3 0v-3" />
          <circle cx="15" cy="29" r="2" />
          <circle cx="35" cy="29" r="2" />
          <path d="M47 9v10M42 14h10" />
        </svg>
      )
    }
  ];

  return (
    <section id="showcase-nav" className="home-showcase-section" aria-label="Explore Torque Talk">
      <div className="container">
        <div className="home-showcase-header">
          <span className="home-showcase-eyebrow">Curated Showroom</span>
          <h2 className="home-showcase-heading">
            Find your <span className="home-showcase-accent">Torque Talk.</span>
          </h2>
          <p className="home-showcase-subtitle">
            Step inside India&apos;s premier automotive showcase—choose how you want to explore.
          </p>
        </div>

        <div className="home-showcase-grid">
          {showcaseItems.map((item) => (
            <Link key={item.id} to={item.to} className="home-showcase-card">
              <span className="home-showcase-tag">{item.tag}</span>
              <div className="home-showcase-icon-ring" aria-hidden="true">
                {item.icon}
              </div>
              <h3 className="home-showcase-title">{item.title}</h3>
              <p className="home-showcase-desc">{item.description}</p>
              <span className="home-showcase-btn">
                <span>{item.cta}</span>
                <svg
                  className="home-showcase-arrow"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeShowcase;
