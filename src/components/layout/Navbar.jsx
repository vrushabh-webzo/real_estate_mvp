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

  // Close menus when the route changes
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-500 ease-editorial ${
          isSolid
            ? 'py-3 bg-alabaster/90 backdrop-blur-xl text-charcoal border-b border-charcoal/10 shadow-[0_12px_40px_rgba(24,33,29,0.08)]'
            : 'py-4 bg-gradient-to-b from-obsidian/70 via-obsidian/25 to-transparent text-ivory'
        }`}
      >
        <div className="container-editorial flex items-center justify-between gap-5">
          {/* Brand */}
          <Link
            to="/"
            className="group inline-flex items-center gap-3 font-serif text-[1.42rem] tracking-[0.19em] font-medium"
          >
            <span className="relative w-2.5 h-2.5 bg-champagne rotate-45 inline-block transition-transform duration-500 group-hover:rotate-[135deg]" />
            <span>AURELIA</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className={`hidden md:flex items-center gap-1.5 rounded-full px-2 py-1.5 text-[0.72rem] font-semibold tracking-[0.12em] uppercase border transition-colors duration-500 ${
              isSolid
                ? 'border-charcoal/8 bg-charcoal/[0.035]'
                : 'border-ivory/15 bg-obsidian/20 backdrop-blur-md'
            }`}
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
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full transition-colors hover:bg-white/10 tracking-inherit uppercase font-inherit"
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
                    className="absolute top-[calc(100%+14px)] -left-4 min-w-[260px] rounded-2xl bg-alabaster/95 backdrop-blur-xl text-charcoal border border-charcoal/10 p-2.5 shadow-[0_24px_60px_rgba(24,33,29,0.18)] z-[10000]"
                  >
                    {PORTFOLIO_LINKS.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        className="group flex items-center justify-between rounded-xl px-3 py-3 text-[0.82rem] tracking-[0.06em] normal-case hover:bg-olive hover:text-ivory transition-all duration-300"
                      >
                        <span>{item.label}</span>
                        <span className="text-[0.68rem] text-champagne group-hover:text-ivory/80">{item.tag}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink
              to="/virtual-tour"
              className={({ isActive }) => `rounded-full px-3 py-2 nav-underline ${isActive ? 'is-active bg-white/10' : 'hover:bg-white/10'} transition-colors`}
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
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full transition-colors hover:bg-white/10 tracking-inherit uppercase font-inherit"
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
                    className="absolute top-[calc(100%+14px)] -left-4 min-w-[260px] rounded-2xl bg-alabaster/95 backdrop-blur-xl text-charcoal border border-charcoal/10 p-2.5 shadow-[0_24px_60px_rgba(24,33,29,0.18)] z-[10000]"
                  >
                    {STUDIO_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="flex items-center justify-between rounded-xl px-3 py-3 text-[0.82rem] tracking-[0.06em] normal-case hover:bg-olive hover:text-ivory transition-all duration-300"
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
              className={({ isActive }) => `rounded-full px-3 py-2 nav-underline ${isActive ? 'is-active bg-white/10' : 'hover:bg-white/10'} transition-colors`}
            >
              Contact
            </NavLink>
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search portfolio"
              className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${
                isSolid
                  ? 'border-charcoal/10 hover:border-olive/30 hover:bg-olive hover:text-ivory'
                  : 'border-ivory/20 bg-ivory/5 hover:border-champagne hover:bg-champagne hover:text-obsidian'
              }`}
            >
              <Search size={18} />
            </button>

            <Link
              to="/favorites"
              aria-label={`Saved properties (${favoriteIds.length})`}
              className={`relative inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${
                isSolid
                  ? 'border-charcoal/10 hover:border-olive/30 hover:bg-olive hover:text-ivory'
                  : 'border-ivory/20 bg-ivory/5 hover:border-champagne hover:bg-champagne hover:text-obsidian'
              }`}
            >
              <Heart size={18} />
              {favoriteIds.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full border-2 border-alabaster bg-champagne text-obsidian text-[0.58rem] font-bold inline-flex items-center justify-center">
                  {favoriteIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => onOpenInquiry(null)}
              className={`hidden md:inline-flex items-center justify-center gap-2 !px-5 !py-2.5 ml-1 rounded-full text-[0.68rem] font-semibold tracking-[0.12em] uppercase border transition-all duration-300 hover:-translate-y-0.5 ${
                isSolid
                  ? 'border-olive bg-olive text-ivory hover:bg-charcoal'
                  : 'border-champagne/70 bg-champagne text-obsidian hover:bg-ivory hover:border-ivory'
              }`}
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
            className="md:hidden fixed inset-0 top-[64px] z-[9998] bg-alabaster/98 backdrop-blur-xl text-charcoal px-6 pt-7 pb-10 overflow-y-auto flex flex-col justify-between gap-8"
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
                  className="font-serif text-[1.65rem] py-3 px-3 rounded-2xl hover:bg-olive hover:text-ivory transition-all duration-300 border-b border-charcoal/8 flex items-center justify-between"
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
