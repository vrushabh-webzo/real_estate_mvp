import { ArrowDownRight, Box } from 'lucide-react';

export default function Hero({ scrollY }) {
  const parallaxOffset = Math.min(scrollY * 0.28, 180);
  const imageScale = 1.06 + Math.min(scrollY * 0.00018, 0.12);

  return (
    <section id="top" className="hero">
      <div
        className="hero-media"
        style={{
          transform: `translate3d(0, ${parallaxOffset}px, 0) scale(${imageScale})`
        }}
      >
        <img src="/images/hero-villa.jpg" alt="Villa Solstice cantilevered cliffside residence at twilight" />
      </div>
      <div className="hero-scrim" />

      <div className="container hero-content">
        <div>
          <div className="eyebrow">Architectural Estates · Private Sanctuaries</div>
          <h1 className="display-title hero-title">
            Living Spaces Sculpted in <em>Stone &amp; Horizon</em>
          </h1>
          <p className="hero-subtitle">
            Curated cliffside villas, double-height sky penthouses, and turnkey boutique hotel
            residences—engineered for stillness and explored in real-time 3D.
          </p>
          <div className="hero-actions">
            <a href="#spatial-3d" className="btn-gold">
              <Box size={16} />
              <span>Enter 3D Room Viewer</span>
            </a>
            <a href="#residences" className="btn-ghost">
              <span>Explore Collection</span>
              <ArrowDownRight size={16} />
            </a>
          </div>
        </div>

        <aside className="hero-telemetry" aria-label="Featured residence highlights">
          <div className="telemetry-row">
            <span className="telemetry-label">Portfolio Volume</span>
            <span className="telemetry-value">$89.4M</span>
          </div>
          <div className="telemetry-row">
            <span className="telemetry-label">Spatial Mode</span>
            <span className="telemetry-value">Interactive 3D</span>
          </div>
          <div className="telemetry-row">
            <span className="telemetry-label">Locations</span>
            <span className="telemetry-value">Big Sur · NYC · Como</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
