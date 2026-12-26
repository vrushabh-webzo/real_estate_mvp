import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumbs({ items, light = false }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-2 text-xs tracking-[0.14em] uppercase mb-5 ${
        light ? 'text-ivory/70' : 'text-sage'
      }`}
    >
      <Link to="/" className="nav-underline">
        Home
      </Link>
      {items.map((item, idx) => (
        <span key={idx} className="inline-flex items-center gap-2">
          <ChevronRight size={13} />
          {item.to ? (
            <Link to={item.to} className="nav-underline">
              {item.label}
            </Link>
          ) : (
            <span className={`font-semibold ${light ? 'text-ivory' : 'text-charcoal'}`}>
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
