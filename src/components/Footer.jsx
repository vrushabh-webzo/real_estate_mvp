export default function Footer({ onOpenInquiry }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-mark" style={{ marginBottom: 12 }}>
              <span className="brand-dot" />
              <span>AURELIA</span>
            </div>
            <p style={{ maxWidth: 380, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Private architectural brokerage representing landmark villas, sky penthouses, and
              five-star hotel residences worldwide.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48 }}>
            <div>
              <div className="telemetry-label" style={{ marginBottom: 12 }}>
                Navigation
              </div>
              <div style={{ display: 'grid', gap: 8, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <a href="#spatial-3d">3D Spatial Viewer</a>
                <a href="#residences">Residences</a>
                <a href="#philosophy">Philosophy</a>
              </div>
            </div>

            <div>
              <div className="telemetry-label" style={{ marginBottom: 12 }}>
                Private Offices
              </div>
              <div style={{ display: 'grid', gap: 8, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <span>New York · Tribeca</span>
                <span>Milan · Brera</span>
                <span>Big Sur · Coastline</span>
                <button
                  type="button"
                  onClick={() => onOpenInquiry(null)}
                  style={{ textAlign: 'left', color: 'var(--gold-bright)', marginTop: 4 }}
                >
                  Schedule Consultation →
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 AURELIA ARCHITECTURAL ESTATES</span>
          <span>INTERACTIVE 3D · LENIS SMOOTH SCROLL · VITE + REACT</span>
        </div>
      </div>
    </footer>
  );
}
