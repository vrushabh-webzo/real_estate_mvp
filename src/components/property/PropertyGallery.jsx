import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react';

export default function PropertyGallery({
  property,
  activeImageIndex,
  setActiveImageIndex,
  lightboxOpen,
  setLightboxOpen
}) {
  useEffect(() => {
    if (!lightboxOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (event.key === 'ArrowRight') {
        setActiveImageIndex((index) => (index + 1) % property.gallery.length);
      }
      if (event.key === 'ArrowLeft') {
        setActiveImageIndex((index) => (index - 1 + property.gallery.length) % property.gallery.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, property.gallery.length, setActiveImageIndex, setLightboxOpen]);

  return (
    <>
      <div className="mb-12">
        <div
          onClick={() => setLightboxOpen(true)}
          className="relative aspect-[16/9] max-h-[72vh] w-full overflow-hidden bg-stone cursor-pointer"
        >
          <img
            src={property.gallery[activeImageIndex]}
            alt={`${property.title} view ${activeImageIndex + 1}`}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxOpen(true);
            }}
            className="status-pill is-dark absolute bottom-4 right-4"
          >
            <Maximize2 size={13} />
            <span>Fullscreen Gallery ({property.gallery.length})</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
          {property.gallery.map((image, index) => (
            <button
              key={image + index}
              type="button"
              onClick={() => setActiveImageIndex(index)}
              className={`aspect-[16/10] overflow-hidden transition-opacity ${
                activeImageIndex === index
                  ? 'border-2 border-olive opacity-100'
                  : 'border border-charcoal/15 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={image}
                alt={`${property.title} thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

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
                {property.title} — {activeImageIndex + 1} / {property.gallery.length}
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
                src={property.gallery[activeImageIndex]}
                alt={property.title}
                className="max-h-[78vh] max-w-[90vw] object-contain"
              />
            </div>

            <div className="flex justify-center gap-4">
              <button
                type="button"
                className="btn-outline-light"
                onClick={() => setActiveImageIndex((index) => (index - 1 + property.gallery.length) % property.gallery.length)}
              >
                <ArrowLeft size={16} />
                <span>Previous</span>
              </button>
              <button
                type="button"
                className="btn-outline-light"
                onClick={() => setActiveImageIndex((index) => (index + 1) % property.gallery.length)}
              >
                <span>Next</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
