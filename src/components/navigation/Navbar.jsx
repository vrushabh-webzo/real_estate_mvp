import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Heart, Menu, Search, X } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';

const PORTFOLIO_LINKS = [
  { label: 'All Residences', to: '/properties', tag: '06' },
  { label: 'Cliffside Villas', to: '/properties?category=Cliffside+Villa', tag: '02' },
  { label: 'Skyline Penthouses', to: '/properties?category=Skyline+Penthouse', tag: '01' },
  { label: 'Hotel Sanctuaries', to: '/properties?category=Hotel+Sanctuary', tag: '01' },
  { label: 'Courtyard Estates', to: '/properties?category=Courtyard+Estate', tag: '02' }
];

const STUDIO_LINKS = [
  { label: 'Developments & Projects', to: '/projects' },
  { label: 'Our Services', to: '/services' },
  { label: 'About Aurelia', to: '/about' }
];

export default function Navbar({ onOpenSearch, onOpenInquiry }) {
  const { pathname } = useLocation();
  const { favoriteIds } = useFavorites();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasDarkHero = pathname === '/' || pathname === '/virtual-tour';
  const isSolid = scrolled || !hasDarkHero || mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[80] transition-all duration-500 ease-editorial border-b ${
          isSolid
            ? 'py-3.5 bg-alabaster/95 backdrop-blur-md text-charcoal border-charcoal/10 shadow-[0_8px_30px_rgba(24,33,29,0.05)]'
            : 'py-5 bg-obsidian/25 backdrop-blur-[3px] text-ivory border-ivory/10'
        }`}
      >
        <div className="container-editorial flex items-center justify-between gap-6">
          {/* Brand */}
          <Link
            to="/"
            className="inline-flex items-center gap-3 font-serif text-[1.55rem] tracking-[0.22em] font-medium"
          >
            <span className="w-2 h-2 bg-champagne rotate-45 inline-block" />
            <span>AURELIA</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-8 text-[0.78rem] font-medium tracking-[0.14em] uppercase"
            aria-label="Primary Navigation"
          >
            {/* Residences Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('portfolio')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'portfolio' ? null : 'portfolio')}
                className="inline-flex items-center gap-1.5 tracking-inherit uppercase font-inherit"
              >
                <span className={`nav-underline ${pathname.startsWith('/properties') ? 'is-active' : ''}`}>
                  Residences
                </span>
                <ChevronDown size={13} />
              </button>

              <AnimatePresence>
                {openDropdown === 'portfolio' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-[calc(100%+14px)] -left-4 min-w-[240px] bg-alabaster text-charcoal border border-charcoal/10 p-3 shadow-2xl z-[95]"
                  >
                    {PORTFOLIO_LINKS.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        className="flex items-center justify-between px-3 py-2.5 text-[0.82rem] tracking-[0.06em] normal-case hover:bg-ivory hover:text-olive transition-colors"
                      >
                        <span>{item.label}</span>
                        <span className="text-[0.7rem] text-champagne">{item.tag}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink
              to="/virtual-tour"
              className={({ isActive }) => `nav-underline ${isActive ? 'is-active' : ''}`}
            >
              3D Experience
            </NavLink>

            {/* Studio Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('studio')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'studio' ? null : 'studio')}
                className="inline-flex items-center gap-1.5 tracking-inherit uppercase font-inherit"
              >
                <span
                  className={`nav-underline ${
                    ['/projects', '/services', '/about'].some((p) => pathname.startsWith(p))
                      ? 'is-active'
                      : ''
                  }`}
                >
                  Practice
                </span>
                <ChevronDown size={13} />
              </button>

              <AnimatePresence>
                {openDropdown === 'studio' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-[calc(100%+14px)] -left-4 min-w-[240px] bg-alabaster text-charcoal border border-charcoal/10 p-3 shadow-2xl z-[95]"
                  >
                    {STUDIO_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="flex items-center justify-between px-3 py-2.5 text-[0.82rem] tracking-[0.06em] normal-case hover:bg-ivory hover:text-olive transition-colors"
                      >
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) => `nav-underline ${isActive ? 'is-active' : ''}`}
            >
              Contact
            </NavLink>
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search portfolio"
              className="inline-flex items-center justify-center w-9 h-9"
            >
              <Search size={18} />
            </button>

            <Link
              to="/favorites"
              aria-label={`Saved properties (${favoriteIds.length})`}
              className="relative inline-flex items-center justify-center w-9 h-9"
            >
              <Heart size={18} />
              {favoriteIds.length > 0 && (
                <span className="absolute top-0.5 right-0 min-w-[16px] h-4 px-1 rounded-full bg-champagne text-obsidian text-[0.62rem] font-bold inline-flex items-center justify-center">
                  {favoriteIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => onOpenInquiry(null)}
              className={`hidden md:inline-flex ${isSolid ? 'btn-primary' : 'btn-outline-light'} !px-5 !py-2.5 !text-[0.7rem]`}
            >
              <span>Inquire</span>
              <ArrowUpRight size={14} />
            </button>

            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center w-9 h-9"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed inset-0 top-[74px] z-[75] bg-ivory text-charcoal px-6 pt-8 pb-12 overflow-y-auto flex flex-col justify-between gap-8"
          >
            <div className="grid gap-4">
              {[
                { label: 'Home', to: '/' },
                { label: 'Residences', to: '/properties' },
                { label: '3D Virtual Experience', to: '/virtual-tour' },
                { label: 'Developments & Projects', to: '/projects' },
                { label: 'Our Services', to: '/services' },
                { label: 'About Aurelia', to: '/about' },
                { label: 'Saved Properties', to: '/favorites' },
                { label: 'Contact', to: '/contact' }
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="font-serif text-[1.85rem] pb-3 border-b border-charcoal/10 flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={18} className="text-champagne" />
                </Link>
              ))}
            </div>

            <button
              type="button"
              className="btn-primary w-full"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry(null);
              }}
            >
              Schedule Private Viewing
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
