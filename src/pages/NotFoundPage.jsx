import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './NotFoundPage.css';

function NotFoundPage() {
  return (
    <div className="not-found-wrapper">
      <Header />
      <main className="not-found-main container">
        <span className="not-found-code">404</span>
        <h1 className="not-found-title">Showroom Route Not Found</h1>
        <p className="not-found-desc">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn-not-found-primary">
            Back to Home
          </Link>
          <Link to="/new-cars" className="btn-not-found-secondary">
            Browse Inventory
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default NotFoundPage;
