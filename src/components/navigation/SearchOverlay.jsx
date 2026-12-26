import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { PROPERTIES } from '../../data/properties';
import { PROJECTS } from '../../data/projects';

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedProperties = PROPERTIES.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.architect.toLowerCase().includes(q)
    );
    const matchedProjects = PROJECTS.filter(
      (proj) =>
        !q ||
        proj.title.toLowerCase().includes(q) ||
        proj.location.toLowerCase().includes(q) ||
        proj.category.toLowerCase().includes(q)
    );
    return { matchedProperties, matchedProjects };
  }, [query]);

  const handleGo = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[130] bg-obsidian/92 backdrop-blur-lg text-ivory p-6 md:p-16 overflow-y-auto"
          onClick={onClose}
        >
          <div className="container-narrow pt-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-8">
              <span className="eyebrow">Portfolio Search</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-10 h-10 border border-ivory/25 inline-flex items-center justify-center hover:border-champagne transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex items-center gap-4 border-b border-ivory/25 pb-4 mb-10">
              <Search size={24} className="text-champagne shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search residences, destinations, architects..."
                className="w-full bg-transparent border-none outline-none font-serif text-[clamp(1.5rem,3vw,2.4rem)] text-ivory placeholder:text-ivory/40"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <div className="text-[0.7rem] tracking-[0.2em] uppercase text-champagne mb-4">
                  Residences ({results.matchedProperties.length})
                </div>
                <div className="grid gap-3.5">
                  {results.matchedProperties.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleGo(`/properties/${p.slug}`)}
                      className="flex items-center justify-between gap-4 px-3.5 py-3 border border-ivory/15 text-left bg-alabaster/[0.03] hover:bg-alabaster/[0.08] transition-colors"
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={p.heroImage}
                          alt={p.title}
                          className="w-16 h-12 object-cover shrink-0"
                        />
                        <div>
                          <div className="font-serif text-xl">{p.title}</div>
                          <div className="text-[0.78rem] text-ivory/70">
                            {p.location} · {p.priceFormatted}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight size={16} className="text-champagne shrink-0" />
                    </button>
                  ))}
                  {results.matchedProperties.length === 0 && (
                    <p className="text-ivory/60 text-sm">
                      No residences matched your query.
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="text-[0.7rem] tracking-[0.2em] uppercase text-champagne mb-4">
                  Developments ({results.matchedProjects.length})
                </div>
                <div className="grid gap-3.5">
                  {results.matchedProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => handleGo(`/projects/${proj.slug}`)}
                      className="flex items-center justify-between gap-4 px-3.5 py-3 border border-ivory/15 text-left bg-alabaster/[0.03] hover:bg-alabaster/[0.08] transition-colors"
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={proj.heroImage}
                          alt={proj.title}
                          className="w-16 h-12 object-cover shrink-0"
                        />
                        <div>
                          <div className="font-serif text-xl">{proj.title}</div>
                          <div className="text-[0.78rem] text-ivory/70">
                            {proj.location} · {proj.status}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight size={16} className="text-champagne shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
