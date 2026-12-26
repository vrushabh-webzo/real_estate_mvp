import { ArrowUpRight } from 'lucide-react';

export default function Navbar({ scrollY, onOpenInquiry }) {
  const isScrolled = scrollY > 40;

  return (
    <header className={`navbar ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#top" className="brand-mark">
          <span className="brand-dot" />
          <span>AURELIA</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#spatial-3d" className="nav-link">
            3D Spatial
          </a>
          <a href="#residences" className="nav-link">
            Residences
          </a>
          <a href="#philosophy" className="nav-link">
            Philosophy
          </a>
        </nav>

        <button type="button" className="btn-gold" onClick={() => onOpenInquiry(null)}>
          <span>Private Viewing</span>
          <ArrowUpRight size={16} />
        </button>
      </div>
    </header>
  );
}
