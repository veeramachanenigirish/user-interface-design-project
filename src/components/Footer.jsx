import React from 'react';
import { Compass } from 'lucide-react';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Compass size={16} color="var(--primary)" />
          <strong style={{ color: 'var(--ink)' }}>DreamMap</strong>
          <span>— Travel Bucket List &amp; Smart Trip Planner</span>
        </div>
        <div>
          Distances use OpenStreetMap OSRM routing when available and clearly labelled straight-line estimates otherwise.
        </div>
      </div>
    </footer>
  );
}
