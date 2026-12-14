import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './EditorialCarShowcase.css';

/*
  ShowcaseSection Data
  Arranged into exactly TWO large visual sections, each featuring TWO
  distinct, full-bleed luxury car showcases with hover-to-play video.
*/
const SHOWCASE_SECTIONS = [
  {
    id: 'performance-icons',
    cars: [
      {
        id: 15,
        name: 'Porsche 911',
        badge: 'Gasoline · Flat-6',
        tagline: 'Iconic rear-engine sports car built for pure driving precision.',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/2/20/Porsche_911_%28992%29_Carrera_GTS.jpg',
        video: '/video/Porche 911.mp4'
      },
      {
        id: 26,
        name: 'Lamborghini Temerario',
        badge: 'Hybrid · Twin-Turbo V8',
        tagline: 'High-revving electrified supercar with unmistakable Italian drama.',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Lamborghini_Temerario_IMG_5361.jpg/1280px-Lamborghini_Temerario_IMG_5361.jpg',
        video: '/video/Lamborghini Temerario (2).mp4'
      }
    ]
  },
  {
    id: 'british-grand-tourers',
    cars: [
      {
        id: 29,
        name: 'Aston Martin DB12',
        badge: 'Gasoline · Twin-Turbo V8',
        tagline: 'The world’s first super tourer, sculpted for effortless velocity.',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Aston_Martin_DB12_1X7A1921.jpg/1280px-Aston_Martin_DB12_1X7A1921.jpg',
        video: '/video/Aston Martin DB12.mp4'
      },
      {
        id: 34,
        name: 'Aston Martin Valhalla',
        badge: 'Hybrid · Mid-Engine',
        tagline: 'Formula 1 inspired aerodynamics fused with hybrid hypercar thrust.',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/0/0b/2022_Aston_Martin_Valhalla_1.jpg',
        video: '/video/spider-teaser-desktop.mp4'
      }
    ]
  }
];

function ShowcasePanel({ car }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Pause and clean up video if component unmounts while hovered
  useEffect(() => {
    const videoEl = videoRef.current;
    return () => {
      if (videoEl) {
        videoEl.pause();
        videoEl.currentTime = 0;
      }
    };
  }, []);

  const supportsHover = () => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return window.matchMedia('(hover: hover)').matches;
  };

  const handleMouseEnter = () => {
    if (!supportsHover()) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    setIsPlaying(true);
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback silently to static image if browser blocks autoplay
        setIsPlaying(false);
      });
    }
  };

  const handleMouseLeave = () => {
    const videoEl = videoRef.current;
    setIsPlaying(false);
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
  };

  return (
    <Link
      to={`/car/${car.id}`}
      className={`editorial-panel ${isPlaying ? 'is-playing' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={`Explore ${car.name}`}
    >
      {/* Static Photograph (default state) */}
      <img
        src={car.image}
        alt={car.name}
        className="editorial-panel-img"
        loading="lazy"
      />

      {/* Hover-to-Play Video (muted, inline, no controls) */}
      <video
        ref={videoRef}
        src={car.video}
        muted
        loop
        playsInline
        preload="metadata"
        className="editorial-panel-video"
        aria-hidden="true"
      />

      {/* Subtle Top & Bottom Editorial Gradients */}
      <div className="editorial-panel-scrim" aria-hidden="true" />

      {/* Top Centered Model Name */}
      <header className="editorial-panel-top">
        <h3 className="editorial-panel-title">{car.name}</h3>
      </header>

      {/* Bottom Minimal Info + Circular CTA */}
      <footer className="editorial-panel-bottom">
        <div className="editorial-panel-meta">
          <div className="editorial-panel-pills">
            <span className="editorial-panel-badge">{car.badge}</span>
            <span className="editorial-panel-hover-hint">Hover to preview</span>
          </div>
          <p className="editorial-panel-tagline">{car.tagline}</p>
        </div>

        <span className="editorial-panel-cta" aria-hidden="true">
          <span className="editorial-cta-label">Explore Model</span>
          <span className="editorial-cta-circle">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </span>
        </span>
      </footer>
    </Link>
  );
}

function EditorialCarShowcase() {
  return (
    <div id="popular-cars" className="editorial-showcase-wrapper">
      <div className="editorial-intro container">
        <span className="editorial-intro-eyebrow">Torque Talk Flagships</span>
        <h2 className="editorial-intro-heading">
          Your journey <span className="editorial-intro-accent">starts now.</span>
        </h2>
        <div className="editorial-intro-line" aria-hidden="true" />
      </div>

      {SHOWCASE_SECTIONS.map((section) => (
        <section
          key={section.id}
          className="editorial-showcase-section"
          aria-label="Luxury Car Showcase"
        >
          <div className="container">
            <div className="editorial-two-col-grid">
              {section.cars.map((car) => (
                <ShowcasePanel key={car.id} car={car} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

export default EditorialCarShowcase;
