import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Footer({ onOpenInquiry }) {
  return (
    <footer className="bg-obsidian text-ivory pt-[clamp(4rem,7vw,6.5rem)] pb-9 border-t border-ivory/15">
      <div className="container-editorial">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-14 pb-[clamp(3rem,5vw,4.5rem)] border-b border-ivory/15">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-3 font-serif text-[1.6rem] tracking-[0.22em] mb-4"
            >
              <span className="w-2 h-2 bg-champagne rotate-45 inline-block" />
              <span>AURELIA</span>
            </Link>
            <p className="text-ivory/70 text-[0.9rem] leading-relaxed max-w-[320px]">
              International architectural real estate &amp; hospitality development studio curating
              landmark villas, sky residences, and tranquil sanctuaries.
            </p>
          </div>

          <div>
            <div className="text-[0.7rem] tracking-[0.2em] uppercase text-champagne mb-4">
              Portfolio
            </div>
            <div className="grid gap-2.5 text-[0.9rem] text-ivory/80">
              <Link to="/properties" className="nav-underline w-fit">All Residences</Link>
              <Link to="/virtual-tour" className="nav-underline w-fit">3D Virtual Experience</Link>
              <Link to="/projects" className="nav-underline w-fit">Developments</Link>
              <Link to="/favorites" className="nav-underline w-fit">Saved Collection</Link>
            </div>
          </div>

          <div>
            <div className="text-[0.7rem] tracking-[0.2em] uppercase text-champagne mb-4">
              Practice
            </div>
            <div className="grid gap-2.5 text-[0.9rem] text-ivory/80">
              <Link to="/about" className="nav-underline w-fit">About Aurelia</Link>
              <Link to="/services" className="nav-underline w-fit">Private Services</Link>
              <Link to="/contact" className="nav-underline w-fit">Contact Offices</Link>
            </div>
          </div>

          <div>
            <div className="text-[0.7rem] tracking-[0.2em] uppercase text-champagne mb-4">
              Private Desk
            </div>
            <div className="grid gap-2.5 text-[0.9rem] text-ivory/80">
              <span>New York · Tribeca</span>
              <span>Milan · Brera</span>
              <span>Big Sur · Coastline</span>
              <button
                type="button"
                onClick={() => onOpenInquiry(null)}
                className="mt-2 inline-flex items-center gap-1.5 text-champagne text-[0.78rem] font-semibold tracking-[0.14em] uppercase w-fit hover:text-ivory transition-colors"
              >
                <span>Schedule Consultation</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-wrap justify-between items-center gap-4 text-[0.74rem] tracking-[0.14em] uppercase text-ivory/55">
          <span>© {new Date().getFullYear()} Aurelia Architectural Estates</span>
          <span>Modern Organic Luxury · Frontend Showcase</span>
        </div>
      </div>
    </footer>
  );
}
