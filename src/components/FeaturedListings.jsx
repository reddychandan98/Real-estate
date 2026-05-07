import { useState } from 'react';
import { properties } from '../data/properties';
import PropertyCard from './PropertyCard';
import './FeaturedListings.css';

const FILTERS = ['All', 'Villa', 'Apartment', 'Penthouse', 'Bungalow'];

const FeaturedListings = () => {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? properties
    : properties.filter(p => p.type === active);

  return (
    <section className="listings" id="properties">
      <div className="listings__header">
        <p className="listings__eyebrow">Our Portfolio</p>
        <h2 className="listings__heading">
          Curated <em>Residences</em>
        </h2>
        <p className="listings__sub">
          Each property is personally vetted for architecture, location, and enduring value.
        </p>
      </div>

      <div className="listings__filters">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`listings__filter ${active === f ? 'listings__filter--active' : ''}`}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="listings__grid">
        {filtered.map(p => (
          <PropertyCard key={p.id} property={p} />
        ))}
      </div>

      <div className="listings__footer">
        <a href="#contact" className="listings__more-btn">
          Request Full Portfolio
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </section>
  );
};

export default FeaturedListings;
