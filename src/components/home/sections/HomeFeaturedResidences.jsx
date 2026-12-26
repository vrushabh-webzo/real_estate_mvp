import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import PropertyCard from '../../property/PropertyCard';

export default function HomeFeaturedResidences({ leadProperty, secondaryFeatured, onOpenInquiry }) {
  return (
    <section className="py-[clamp(4.5rem,8vw,8.5rem)]">
      <div className="container-editorial">
        <div className="gsap-reveal flex flex-wrap justify-between items-end gap-6 mb-[clamp(2.5rem,4vw,3.75rem)]">
          <div>
            <div className="eyebrow eyebrow-olive mb-3.5">Curated Portfolio</div>
            <h2 className="display-section">Featured Residences</h2>
          </div>
          <Link to="/properties" className="btn-outline">
            <span>View All 06 Estates</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {leadProperty && (
          <div className="gsap-reveal group bg-alabaster border border-charcoal/10 hover:border-olive/35 transition-all duration-500 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center mb-[clamp(1.75rem,3vw,2.5rem)]">
            <div className="relative overflow-hidden bg-stone aspect-[16/10] h-full">
              <Link to={`/properties/${leadProperty.slug}`} className="block h-full">
                <img src={leadProperty.heroImage} alt={leadProperty.title} className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105" />
              </Link>
            </div>
            <div className="p-7 md:p-12">
              <div className="eyebrow eyebrow-olive mb-3">Flagship Commission · {leadProperty.location}</div>
              <h3 className="display-sub text-[clamp(1.9rem,3vw,2.6rem)] mb-2.5">{leadProperty.title}</h3>
              <div className="font-serif text-2xl text-olive mb-4">{leadProperty.priceFormatted}</div>
              <p className="text-sage mb-6 leading-[1.75]">{leadProperty.description}</p>
              <div className="flex flex-wrap gap-5 text-[0.82rem] text-sage pb-6 mb-6 border-b border-charcoal/10">
                <span>{leadProperty.bedrooms} Bedrooms</span><span>·</span>
                <span>{leadProperty.bathrooms} Bathrooms</span><span>·</span>
                <span>{leadProperty.areaFormatted}</span><span>·</span>
                <span>{leadProperty.architect}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to={`/properties/${leadProperty.slug}`} className="btn-primary">
                  <span>Inspect Dossier</span><ArrowUpRight size={15} />
                </Link>
                <button type="button" className="btn-outline" onClick={() => onOpenInquiry(leadProperty)}>
                  Private Viewing
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-11 gsap-reveal">
          {secondaryFeatured.map((property) => (
            <PropertyCard key={property.id} property={property} onOpenInquiry={onOpenInquiry} />
          ))}
        </div>
      </div>
    </section>
  );
}
