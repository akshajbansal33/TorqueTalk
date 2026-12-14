import React from 'react';
import './PageLoader.css';

function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite" aria-label="Loading page">
      <div className="page-loader-spinner" />
      <p className="page-loader-text">Loading Torque Talk...</p>
    </div>
  );
}

export default PageLoader;
