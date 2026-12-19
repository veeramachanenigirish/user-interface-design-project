import React from 'react';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img
            src="/dreammap-logo.jpg"
            alt="DreamMap"
            style={{ height: 28, width: 'auto', borderRadius: 6, objectFit: 'contain' }}
          />
          <span>— Travel Bucket List &amp; Smart Trip Planner</span>
        </div>
        <div>
          Distances use OpenStreetMap OSRM routing when available and clearly labelled straight-line estimates otherwise.
        </div>
      </div>
    </footer>
  );
}
