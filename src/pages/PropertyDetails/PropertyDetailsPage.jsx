import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Box,
  CheckCircle2,
  Compass,
  Heart,
  MapPin,
  Maximize2,
  X
} from 'lucide-react';
import { PROPERTIES } from '../../data/properties';
import { useFavorites } from '../../context/FavoritesContext';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import PropertyCard from '../../components/property/PropertyCard';
import PageTransition from '../../components/common/PageTransition';

export default function PropertyDetailsPage({ onOpenInquiry }) {
  const { slug } = useParams();
  const property = PROPERTIES.find((p) => p.slug === slug) || PROPERTIES[0];
  const { isFavorite, toggleFavorite } = useFavorites();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeFloorIdx, setActiveFloorIdx] = useState(0);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setActiveFloorIdx(0);
    setSent(false);
  }, [slug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setActiveImageIdx((i) => (i + 1) % property.gallery.length);
      if (e.key === 'ArrowLeft')
        setActiveImageIdx((i) => (i - 1 + property.gallery.length) % property.gallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, property.gallery.length]);

  const saved = isFavorite(property.id);
  const similar = PROPERTIES.filter((p) => property.similarIds?.includes(p.id));

  const handleEnquiry = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@')) return;
    setSent(true);
  };

  return (
    <PageTransition>
      <div className="pt-28 pb-[clamp(4rem,8vw,7rem)]">
        <div className="container-editorial">
          <Breadcrumbs
            items={[
              { label: 'Residences', to: '/properties' },
              { label: property.title }
            ]}
          />

          {/* Header */}
          <div className="flex flex-wrap justify-between items-end gap-6 mb-8">
            <div>
              <div className="flex flex-wrap gap-2.5 mb-3.5">
                <span className="status-pill is-champagne">{property.status}</span>
                <span className="status-pill">{property.category}</span>
              </div>
              <h1 className="display-section mb-2">
                {property.title}
              </h1>
              <p className="text-sage text-[1.02rem]">
                {property.subtitle} · {property.location}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="text-right">
                <div className="text-[0.68rem] tracking-[0.16em] uppercase text-sage">
                  Offering Price
                </div>
                <div className="font-serif text-[clamp(1.8rem,3vw,2.5rem)] text-olive">
                  {property.priceFormatted}
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleFavorite(property.id)}
                className="btn-outline !px-4 !py-3"
              >
                <Heart size={16} className={saved ? 'fill-champagne text-champagne' : ''} />
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>

          {/* Main Gallery + Lightbox Trigger */}
          <div className="mb-12">
            <div
              onClick={() => setLightboxOpen(true)}
              className="relative aspect-[16/9] max-h-[72vh] w-full overflow-hidden bg-stone cursor-pointer"
            >
              <img
                src={property.gallery[activeImageIdx]}
                alt={`${property.title} view ${activeImageIdx + 1}`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxOpen(true);
                }}
                className="status-pill is-dark absolute bottom-4 right-4"
              >
                <Maximize2 size={13} />
                <span>Fullscreen Gallery ({property.gallery.length})</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
              {property.gallery.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`aspect-[16/10] overflow-hidden transition-opacity ${
                    activeImageIdx === idx
                      ? 'border-2 border-olive opacity-100'
                      : 'border border-charcoal/15 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${property.title} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Two-Column Content + Sticky Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 lg:gap-16 items-start">
            {/* Left Main Narrative */}
            <div className="grid gap-12">
              {/* Key Specifications */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-alabaster border border-charcoal/10">
                <div>
                  <div className="text-[0.68rem] tracking-[0.16em] uppercase text-sage">Bedrooms</div>
                  <div className="font-serif text-[1.6rem] flex items-center gap-2">
                    <BedDouble size={18} className="text-olive" /> {property.bedrooms}
                  </div>
                </div>
                <div>
                  <div className="text-[0.68rem] tracking-[0.16em] uppercase text-sage">Bathrooms</div>
                  <div className="font-serif text-[1.6rem] flex items-center gap-2">
                    <Bath size={18} className="text-olive" /> {property.bathrooms}
                  </div>
                </div>
                <div>
                  <div className="text-[0.68rem] tracking-[0.16em] uppercase text-sage">Interior Area</div>
                  <div className="font-serif text-[1.6rem]">{property.areaFormatted}</div>
                </div>
                <div>
                  <div className="text-[0.68rem] tracking-[0.16em] uppercase text-sage">Architect</div>
                  <div className="font-serif text-[1.25rem]">{property.architect}</div>
                </div>
              </div>

              {/* Description */}
              <div>
                <div className="eyebrow eyebrow-olive mb-3">
                  Architectural Narrative
                </div>
                <p className="text-[1.05rem] leading-[1.85] text-charcoal">
                  {property.description}
                </p>
              </div>

              {/* Amenities */}
              <div>
                <div className="eyebrow eyebrow-olive mb-3.5">
                  Signature Amenities
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {property.amenities.map((item) => (
                    <div
                      key={item}
                      className="px-4 py-3.5 bg-alabaster border border-charcoal/10 flex items-center gap-2.5 text-[0.9rem]"
                    >
                      <CheckCircle2 size={16} className="text-olive shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floor Plans */}
              {property.floorPlans && (
                <div>
                  <div className="eyebrow eyebrow-olive mb-3.5">
                    Spatial Floor Plans
                  </div>
                  <div className="flex flex-wrap gap-2.5 mb-4">
                    {property.floorPlans.map((fp, idx) => (
                      <button
                        key={fp.level}
                        type="button"
                        onClick={() => setActiveFloorIdx(idx)}
                        className={`${activeFloorIdx === idx ? 'btn-primary' : 'btn-outline'} !px-4 !py-2.5 !text-[0.72rem]`}
                      >
                        {fp.level}
                      </button>
                    ))}
                  </div>

                  {property.floorPlans[activeFloorIdx] && (
                    <div className="p-6 bg-stone border border-charcoal/10">
                      <div className="flex justify-between mb-3.5 pb-3 border-b border-charcoal/10">
                        <strong className="font-serif text-[1.35rem]">
                          {property.floorPlans[activeFloorIdx].level}
                        </strong>
                        <span className="text-olive font-semibold">
                          {property.floorPlans[activeFloorIdx].area}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {property.floorPlans[activeFloorIdx].rooms.map((room) => (
                          <span key={room} className="status-pill">
                            {room}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Location Map Presentation */}
              <div>
                <div className="eyebrow eyebrow-olive mb-3.5">
                  Geographic Orientation
                </div>
                <div className="p-7 bg-obsidian text-ivory flex flex-wrap justify-between items-center gap-5">
                  <div>
                    <div className="flex items-center gap-2 text-champagne mb-1.5">
                      <MapPin size={16} />
                      <span className="text-xs tracking-[0.16em] uppercase">
                        {property.location}
                      </span>
                    </div>
                    <div className="font-serif text-2xl">
                      {property.coordinates}
                    </div>
                    <p className="text-[0.85rem] text-ivory/70 mt-1.5">
                      Lot / Footprint: {property.lotSize} · Completed {property.yearBuilt}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5 text-champagne">
                    <Compass size={28} />
                    <span className="text-[0.74rem] tracking-[0.14em] uppercase">
                      Solar &amp; Horizon Aligned
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sticky Information & Enquiry Panel */}
            <aside className="lg:sticky lg:top-24 w-full">
              <div className="bg-alabaster border border-charcoal/10 p-6 md:p-9">
                <div className="eyebrow eyebrow-olive mb-2.5">
                  Interactive Experience
                </div>
                <h3 className="display-sub mb-2.5">
                  Explore in Real-Time 3D
                </h3>
                <p className="text-[0.88rem] text-sage mb-4">
                  Inspect spatial proportions, room transitions, and daylighting in our WebGL
                  apartment viewer.
                </p>
                <Link
                  to="/virtual-tour"
                  className="btn-champagne w-full mb-6"
                >
                  <Box size={16} />
                  <span>Launch 3D Virtual Tour</span>
                </Link>

                <div className="border-t border-charcoal/10 pt-5">
                  <h4 className="font-serif text-[1.4rem] mb-3">
                    Request Dossier
                  </h4>

                  {sent ? (
                    <div className="p-4 bg-ivory border border-charcoal/10">
                      <strong className="block mb-1.5">Request Prepared</strong>
                      <p className="text-[0.85rem] text-sage">
                        Thank you, {name}. Your enquiry for {property.title} was validated locally
                        (frontend-only demonstration).
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleEnquiry} className="grid gap-3">
                      <input
                        className="editorial-input"
                        type="text"
                        placeholder="Full Name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                      <input
                        className="editorial-input"
                        type="email"
                        placeholder="Email Address"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      <textarea
                        className="editorial-textarea"
                        rows={3}
                        placeholder="Questions or preferred viewing dates..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                      <button type="submit" className="btn-primary w-full">
                        Prepare Private Enquiry
                      </button>
                      <button
                        type="button"
                        className="btn-outline w-full"
                        onClick={() => onOpenInquiry(property)}
                      >
                        Open Concierge Modal
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </aside>
          </div>

          {/* Similar Properties */}
          {similar.length > 0 && (
            <div className="mt-[clamp(4rem,7vw,6rem)]">
              <div className="eyebrow eyebrow-olive mb-3">
                Comparable Estates
              </div>
              <h2 className="display-section mb-8">
                Similar Residences
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-11">
                {similar.map((item) => (
                  <PropertyCard key={item.id} property={item} onOpenInquiry={onOpenInquiry} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] bg-obsidian/95 flex flex-col justify-between p-6 text-ivory"
          >
            <div className="flex justify-between items-center">
              <span className="text-[0.8rem] tracking-[0.18em] uppercase">
                {property.title} — {activeImageIdx + 1} / {property.gallery.length}
              </span>
              <button
                type="button"
                aria-label="Close fullscreen viewer"
                onClick={() => setLightboxOpen(false)}
                className="w-10 h-10 border border-ivory/30 inline-flex items-center justify-center hover:border-champagne"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center my-4">
              <img
                src={property.gallery[activeImageIdx]}
                alt={property.title}
                className="max-h-[78vh] max-w-[90vw] object-contain"
              />
            </div>

            <div className="flex justify-center gap-4">
              <button
                type="button"
                className="btn-outline-light"
                onClick={() =>
                  setActiveImageIdx((i) => (i - 1 + property.gallery.length) % property.gallery.length)
                }
              >
                <ArrowLeft size={16} />
                <span>Previous</span>
              </button>
              <button
                type="button"
                className="btn-outline-light"
                onClick={() => setActiveImageIdx((i) => (i + 1) % property.gallery.length)}
              >
                <span>Next</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
