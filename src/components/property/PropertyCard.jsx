import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bath, BedDouble, Box, Heart, Maximize2 } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';

export default function PropertyCard({ property, view = 'grid', onOpenInquiry }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(property.id);

  const isList = view === 'list';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`group bg-alabaster border border-charcoal/10 hover:border-olive/40 hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(24,33,29,0.1)] transition-all duration-500 ease-editorial ${
        isList ? 'grid grid-cols-1 md:grid-cols-[minmax(260px,380px)_1fr]' : 'flex flex-col'
      }`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden bg-stone ${
          isList ? 'aspect-[4/3] md:h-full' : 'aspect-[16/11]'
        }`}
      >
        <Link to={`/properties/${property.slug}`} className="block h-full">
          <img
            src={property.heroImage}
            alt={property.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none" />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex justify-between items-start pointer-events-none">
          <span className="status-pill is-dark">{property.status}</span>

          <button
            type="button"
            onClick={() => toggleFavorite(property.id)}
            aria-label={saved ? `Remove ${property.title} from saved` : `Save ${property.title}`}
            className={`pointer-events-auto w-9 h-9 inline-flex items-center justify-center border border-ivory/25 transition-all duration-200 ${
              saved ? 'bg-champagne text-obsidian' : 'bg-obsidian/70 text-ivory hover:bg-obsidian'
            }`}
          >
            <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Category Strip & Hover Reveal */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
          <span className="status-pill text-[0.64rem]">{property.category}</span>
          <span className="text-[0.68rem] tracking-[0.16em] uppercase text-ivory font-medium opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            View Dossier →
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 md:p-7 flex flex-col justify-between flex-1 gap-4">
        <div>
          <div className="flex justify-between items-baseline gap-3 mb-1.5">
            <span className="text-[0.72rem] tracking-[0.16em] uppercase text-sage">
              {property.location}
            </span>
            <span className="font-serif text-[1.35rem] font-medium text-olive">
              {property.priceFormatted}
            </span>
          </div>

          <Link to={`/properties/${property.slug}`}>
            <h3 className="font-serif text-[clamp(1.45rem,2vw,1.85rem)] font-normal leading-tight mb-1.5 hover:text-olive transition-colors">
              {property.title}
            </h3>
          </Link>

          <p className="text-[0.88rem] text-sage leading-relaxed">
            {property.subtitle}
          </p>
        </div>

        <div>
          <div className="border-t border-charcoal/10 pt-3.5 mb-4 flex flex-wrap gap-4 text-[0.8rem] text-sage">
            <span className="inline-flex items-center gap-1.5">
              <BedDouble size={15} className="text-olive" />
              {property.bedrooms} Beds
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Bath size={15} className="text-olive" />
              {property.bathrooms} Baths
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 size={14} className="text-olive" />
              {property.areaFormatted}
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5 justify-between">
            <Link
              to={`/properties/${property.slug}`}
              className="btn-outline !px-4 !py-2.5 !text-[0.7rem] flex-1"
            >
              <span>Inspect Residence</span>
              <ArrowUpRight size={14} />
            </Link>

            <Link
              to="/virtual-tour"
              title="Launch 3D Spatial Tour"
              className="px-3.5 py-2.5 border border-charcoal/15 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-olive hover:bg-ivory transition-colors"
            >
              <Box size={14} />
              <span>3D</span>
            </Link>

            {onOpenInquiry && (
              <button
                type="button"
                onClick={() => onOpenInquiry(property)}
                className="px-3.5 py-2.5 bg-stone text-charcoal text-[0.7rem] font-semibold tracking-[0.12em] uppercase hover:bg-champagne/40 transition-colors"
              >
                Inquire
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
