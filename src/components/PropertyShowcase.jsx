import { useState } from 'react';
import { ArrowUpRight, Box, MapPin, X } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { useRevealOnScroll } from '../hooks/useScrollEffects';

const CATEGORIES = ['All', 'Cliffside Villa', 'Skyline Penthouse', 'Hotel Sanctuary', 'Courtyard Estate'];

function PropertyCard({ property, index, onInspect }) {
  const [revealRef, visible] = useRevealOnScroll(0.12);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: '50%', my: '50%' });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    setTilt({
      rx: (-py * 6).toFixed(2),
      ry: (px * 6).toFixed(2),
      mx: `${Math.round((x / rect.width) * 100)}%`,
      my: `${Math.round((y / rect.height) * 100)}%`
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: '50%', my: '50%' });
  };

  return (
    <article
      ref={revealRef}
      className={`property-card reveal-up ${visible ? 'is-visible' : ''}`}
      style={{
        transitionDelay: `${index * 90}ms`,
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        '--mx': tilt.mx,
        '--my': tilt.my
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onInspect(property)}
    >
      <div className="property-media">
        <img src={property.image} alt={property.title} loading="lazy" />
        <span className="property-badge">{property.category}</span>
        <span className="property-hover-cta">
          <span>Inspect Residence</span>
          <ArrowUpRight size={14} />
        </span>
      </div>

      <div className="property-body">
        <div className="property-top">
          <h3 className="property-title">{property.title}</h3>
          <span className="property-price">{property.price}</span>
        </div>
        <div className="property-location">
          <MapPin size={14} color="#d6b47e" />
          <span>
            {property.location} · {property.coordinates}
          </span>
        </div>
        <div className="property-specs">
          <span>{property.area}</span>
          <span>{property.beds} Beds</span>
          <span>{property.baths} Baths</span>
          <span>{property.architect}</span>
        </div>
      </div>
    </article>
  );
}

export default function PropertyShowcase({ onJumpTo3D, onOpenInquiry }) {
  const [filter, setFilter] = useState('All');
  const [selectedProperty, setSelectedProperty] = useState(null);

  const visibleProperties =
    filter === 'All' ? PROPERTIES : PROPERTIES.filter((p) => p.category === filter);

  const handleLaunch3D = (property) => {
    setSelectedProperty(null);
    onJumpTo3D(property.roomPreset);
    const el = document.getElementById('spatial-3d');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="residences" className="section-pad">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">Signature Portfolio</div>
            <h2 className="display-title section-title">
              Curated <em>Architectural</em> Residences
            </h2>
          </div>
          <p className="section-desc">
            Hover over any residence for tactile 3D depth, or open an estate dossier to inspect its
            materials and launch its interactive 3D room.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter residences by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`filter-pill ${filter === cat ? 'is-active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="property-grid">
          {visibleProperties.map((property, idx) => (
            <PropertyCard
              key={property.id}
              property={property}
              index={idx}
              onInspect={setSelectedProperty}
            />
          ))}
        </div>
      </div>

      {selectedProperty && (
        <div className="modal-backdrop" onClick={() => setSelectedProperty(null)}>
          <div
            className="modal-panel"
            style={{ position: 'relative' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close residence dossier"
              onClick={() => setSelectedProperty(null)}
            >
              <X size={18} />
            </button>

            <div style={{ aspectRatio: '16 / 9', overflow: 'hidden' }}>
              <img
                src={selectedProperty.image}
                alt={selectedProperty.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div style={{ padding: '32px 34px 36px' }}>
              <div className="eyebrow">{selectedProperty.category}</div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 16,
                  margin: '10px 0 8px'
                }}
              >
                <h3 className="display-title" style={{ fontSize: '2.5rem' }}>
                  {selectedProperty.title}
                </h3>
                <span className="property-price" style={{ fontSize: '1.25rem' }}>
                  {selectedProperty.price}
                </span>
              </div>

              <p style={{ color: 'var(--text-secondary)', marginBottom: 22 }}>
                {selectedProperty.description}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 8,
                  marginBottom: 26
                }}
              >
                {selectedProperty.materials.map((mat) => (
                  <span key={mat} className="hud-chip">
                    {mat}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => handleLaunch3D(selectedProperty)}
                >
                  <Box size={16} />
                  <span>Open in 3D Viewer</span>
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    const prop = selectedProperty;
                    setSelectedProperty(null);
                    onOpenInquiry(prop);
                  }}
                >
                  <span>Request Private Viewing</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
