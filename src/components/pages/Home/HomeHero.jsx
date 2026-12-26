import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Box } from 'lucide-react';
import MagneticButton from '../../common/MagneticButton';

export default function HomeHero({ heroBgRef, navigate }) {
  return (
    <section className="home-hero-section relative min-h-[100svh] flex items-end overflow-hidden bg-obsidian text-ivory pt-28 pb-[clamp(3.5rem,7vw,6rem)]">
      <div
        ref={heroBgRef}
        className="absolute -top-[8%] inset-x-0 bottom-0 bg-[url('/images/hero-villa.jpg')] bg-cover bg-center brightness-[0.68]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/50 via-obsidian/20 to-obsidian/85" aria-hidden="true" />

      <div className="container-editorial relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[920px]"
        >
          <div className="flex flex-wrap items-center gap-4 mb-5">
            <div className="eyebrow">
              Modern Organic Luxury · Architectural Estates
            </div>
            <span className="hidden sm:inline-block px-2.5 py-0.5 border border-ivory/25 text-[0.65rem] tracking-[0.2em] uppercase text-ivory/80 bg-obsidian/40 backdrop-blur-sm">
              Edition 2026
            </span>
          </div>

          <h1 className="display-hero mb-6">
            Architecture Shaped by <em className="italic text-stone">Light</em>,
            Stone &amp; Horizon.
          </h1>
          <p className="max-w-[580px] text-[clamp(1rem,1.3vw,1.15rem)] text-ivory/85 leading-[1.75] mb-9">
            Aurelia curates monolithic coastal villas, double-height sky penthouses, and
            five-star hotel sanctuaries across the world’s most serene landscapes.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <MagneticButton className="btn-champagne" onClick={() => navigate('/properties')}>
              <span>Explore Portfolio</span>
              <ArrowUpRight size={16} />
            </MagneticButton>
            <Link to="/virtual-tour" className="btn-outline-light">
              <Box size={16} />
              <span>Enter 3D Residence</span>
            </Link>
          </div>
        </motion.div>

        <div className="hidden md:flex absolute right-0 bottom-2 flex-col items-end gap-3 text-[0.68rem] tracking-[0.22em] uppercase text-ivory/75">
          <span className="flex items-center gap-2">
            <span>Scroll to Discover</span>
            <ArrowDown size={14} className="text-champagne animate-bounce" />
          </span>
          <span className="w-24 h-px bg-gradient-to-l from-champagne to-transparent" />
        </div>
      </div>
    </section>
  );
}
