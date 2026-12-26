import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Compass,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { BRAND_STATS, TESTIMONIALS } from '../../../data/company';
import { PROJECTS } from '../../../data/projects';
import AnimatedCounter from '../../common/AnimatedCounter';
import PropertyCard from '../../property/PropertyCard';

const TICKER_ITEMS = [
  'VILLA SOLSTICE · BIG SUR',
  'THE AURELIA SKY RESIDENCE · TRIBECA',
  'AMANAYA PAVILION SUITE · LAKE COMO',
  'CASA PALOMA · MALLORCA',
  'INTERACTIVE 3D SPATIAL TOURS'
];

const CATEGORIES = [
  { name: 'Cliffside Villa', count: '02', image: '/images/hero-villa.jpg', note: 'Coastal & alpine stone monoliths' },
  { name: 'Skyline Penthouse', count: '01', image: '/images/penthouse-living.jpg', note: 'Double-height urban sanctuaries' },
  { name: 'Hotel Sanctuary', count: '01', image: '/images/hotel-suite.jpg', note: 'Turnkey five-star stewardship' },
  { name: 'Courtyard Estate', count: '02', image: '/images/courtyard-estate.jpg', note: 'Cloistered Mediterranean & Kyoto gardens' }
];

export function HomeTicker() {
  return (
    <div className="overflow-hidden border-y border-charcoal/10 bg-alabaster py-4" aria-hidden="true">
      <div className="flex w-max gap-12 animate-ticker">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => (
          <div
            key={index}
            className="inline-flex items-center gap-4 text-[0.72rem] font-semibold tracking-[0.22em] uppercase text-sage whitespace-nowrap"
          >
            <span className="text-champagne text-[0.65rem]">◆</span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HomeFeaturedResidences({ leadProperty, secondaryFeatured, onOpenInquiry }) {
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

export function HomeSpatialExperience() {
  return (
    <section className="bg-obsidian text-ivory py-[clamp(4.5rem,8vw,8.5rem)]">
      <div className="container-editorial grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-20 items-center">
        <div className="gsap-reveal">
          <div className="eyebrow mb-4">Interactive Spatial Studio</div>
          <h2 className="display-section mb-5">Walk Through the Architecture in Real-Time 3D.</h2>
          <p className="text-ivory/80 leading-[1.8] mb-7 max-w-[520px]">
            Inspect room proportions, travertine materiality, and natural daylight moods from
            anywhere in the world. Orbit freely, transition smoothly between living salon,
            kitchen pavilion, primary suite, thermal bath, and sky balcony, or load custom GLB
            architectural models.
          </p>
          <div className="grid grid-cols-3 gap-4 py-5 border-y border-ivory/15 mb-8">
            <div><div className="font-serif text-2xl text-champagne">06</div><div className="text-xs text-ivory/70">Room Camera Presets</div></div>
            <div><div className="font-serif text-2xl text-champagne">360°</div><div className="text-xs text-ivory/70">Orbit &amp; Hotspot Inspection</div></div>
            <div><div className="font-serif text-2xl text-champagne">GLB</div><div className="text-xs text-ivory/70">Custom Model Support</div></div>
          </div>
          <Link to="/virtual-tour" className="btn-champagne">
            <Box size={16} />
            <span>Launch 3D Virtual Tour</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="gsap-reveal relative">
          <div className="relative border border-ivory/20 p-3 bg-alabaster/[0.04] shadow-2xl">
            <div className="relative overflow-hidden">
              <img
                src="/images/penthouse-living.jpg"
                alt="Interactive 3D Apartment Experience preview"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/30 pointer-events-none" />
              <div className="absolute top-3.5 left-3.5 flex items-center gap-2 px-3 py-1.5 bg-obsidian/80 backdrop-blur-md border border-ivory/15 text-[0.65rem] tracking-[0.18em] uppercase text-champagne">
                <span className="w-1.5 h-1.5 rounded-full bg-champagne animate-pulse" />
                <span>360° WebGL · Real-Time</span>
              </div>
              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap gap-2">
                {['Living Salon', 'Kitchen Pavilion', 'Primary Suite', 'Sky Balcony'].map((zone) => (
                  <span key={zone} className="px-2.5 py-1 bg-obsidian/75 backdrop-blur-md border border-ivory/15 text-[0.65rem] tracking-[0.14em] uppercase text-ivory/90">
                    {zone}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePropertyCategories() {
  return (
    <section className="py-[clamp(4.5rem,8vw,8.5rem)]">
      <div className="container-editorial">
        <div className="gsap-reveal mb-[clamp(2rem,4vw,3rem)]">
          <div className="eyebrow eyebrow-olive mb-3">Architectural Typologies</div>
          <h2 className="display-section">Residences by Setting</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7 gsap-reveal">
          {CATEGORIES.map((category, index) => (
            <Link
              key={category.name}
              to={`/properties?category=${encodeURIComponent(category.name)}`}
              className="group bg-alabaster border border-charcoal/10 hover:border-olive/40 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(24,33,29,0.08)] transition-all duration-500 flex flex-col"
            >
              <div className="relative overflow-hidden bg-stone aspect-[3/4]">
                <img src={category.image} alt={category.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/65 via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 text-[0.68rem] tracking-[0.2em] font-semibold text-ivory/85">0{index + 1}</span>
                <span className="absolute bottom-3.5 right-3.5 w-8 h-8 border border-ivory/35 bg-obsidian/55 backdrop-blur-sm text-ivory flex items-center justify-center opacity-80 group-hover:bg-champagne group-hover:text-obsidian group-hover:border-champagne transition-all duration-300">
                  <ArrowUpRight size={14} />
                </span>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-serif text-[1.35rem] group-hover:text-olive transition-colors">{category.name}</span>
                  <span className="text-xs text-champagne font-semibold">{category.count}</span>
                </div>
                <p className="text-[0.82rem] text-sage">{category.note}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeAureliaStandard() {
  const commitments = [
    {
      icon: Compass,
      title: 'Architectural Curation',
      desc: 'Selected exclusively for spatial proportion, natural light orientation, and noble materials.'
    },
    {
      icon: Sparkles,
      title: 'Five-Star Stewardship',
      desc: 'Turnkey estate management, thermal spa engineering, and private concierge staffing.'
    },
    {
      icon: ShieldCheck,
      title: 'Discreet Family-Office Desk',
      desc: 'Confidential off-market placements and cross-border acquisition guidance.'
    }
  ];

  return (
    <section className="bg-stone text-charcoal py-[clamp(4.5rem,8vw,8.5rem)]">
      <div className="container-editorial grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-20 items-center">
        <div className="gsap-reveal">
          <img src="/images/wellness-sanctuary.jpg" alt="Limestone thermal sanctuary" className="w-full aspect-[4/5] object-cover" />
        </div>
        <div className="gsap-reveal">
          <div className="eyebrow eyebrow-olive mb-3.5">The Aurelia Standard</div>
          <h2 className="display-section mb-5">Quiet Restraint, Enduring Materiality.</h2>
          <p className="text-sage leading-[1.8] mb-8">
            We represent fewer than forty architectural landmarks worldwide at any time. Every
            estate undergoes independent structural, acoustic, and environmental review before
            joining our portfolio.
          </p>
          <div className="grid gap-5">
            {commitments.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4 pt-4 border-t border-charcoal/10">
                <Icon size={20} className="text-olive shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-[1.35rem] mb-1">{title}</h3>
                  <p className="text-[0.88rem] text-sage">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeBrandStatistics() {
  return (
    <section className="bg-olive text-ivory py-[clamp(4.5rem,8vw,8.5rem)]">
      <div className="container-editorial grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {BRAND_STATS.map((stat) => (
          <div key={stat.label} className="border-l border-ivory/25 pl-6">
            <div className="font-serif text-[clamp(2.5rem,4.5vw,3.8rem)] leading-none text-ivory mb-2.5">
              <AnimatedCounter
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                decimals={stat.value % 1 !== 0 ? 1 : 0}
              />
            </div>
            <div className="text-[0.74rem] tracking-[0.18em] uppercase text-champagne">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HomeSignatureProjects() {
  return (
    <section className="py-[clamp(4.5rem,8vw,8.5rem)]">
      <div className="container-editorial">
        <div className="gsap-reveal flex flex-wrap justify-between items-end gap-6 mb-[clamp(2rem,4vw,3rem)]">
          <div>
            <div className="eyebrow eyebrow-olive mb-3">New Developments</div>
            <h2 className="display-section">Signature Projects</h2>
          </div>
          <Link to="/projects" className="btn-outline">
            <span>Explore Developments</span>
            <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-11 gsap-reveal">
          {PROJECTS.slice(0, 2).map((project) => (
            <Link key={project.id} to={`/projects/${project.slug}`} className="group bg-alabaster border border-charcoal/10 hover:border-olive/35 transition-all duration-500 block">
              <div className="relative overflow-hidden bg-stone aspect-[16/10]">
                <img src={project.heroImage} alt={project.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex justify-between text-[0.72rem] tracking-[0.16em] uppercase text-champagne mb-2">
                  <span>{project.location}</span><span>{project.status}</span>
                </div>
                <h3 className="display-sub mb-2.5">{project.title}</h3>
                <p className="text-[0.9rem] text-sage leading-relaxed">{project.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeTestimonials() {
  return (
    <section className="py-[clamp(4.5rem,8vw,8.5rem)] bg-alabaster border-t border-charcoal/10">
      <div className="container-editorial">
        <div className="eyebrow eyebrow-olive mb-3.5">Client Perspectives</div>
        <h2 className="display-section mb-[clamp(2rem,4vw,3rem)]">Words from Private Collectors</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-9">
          {TESTIMONIALS.map((testimonial) => (
            <blockquote key={testimonial.author} className="p-7 md:p-8 bg-ivory border border-charcoal/10 flex flex-col justify-between gap-6 hover:border-olive/30 transition-colors">
              <div>
                <div className="font-serif text-5xl leading-none text-champagne/70 mb-2">“</div>
                <p className="font-serif text-xl leading-relaxed italic text-charcoal">{testimonial.quote}</p>
              </div>
              <div className="pt-4 border-t border-charcoal/10">
                <div className="font-semibold text-[0.88rem]">{testimonial.author}</div>
                <div className="text-[0.76rem] text-sage">{testimonial.role}</div>
              </div>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeContactCallToAction({ onOpenInquiry }) {
  return (
    <section className="py-[clamp(4.5rem,8vw,8.5rem)]">
      <div className="container-editorial bg-obsidian text-ivory p-8 md:p-20 flex flex-wrap items-center justify-between gap-8">
        <div className="max-w-[620px]">
          <div className="eyebrow mb-3.5">Private Advisory</div>
          <h2 className="display-section mb-3.5">Begin a Private Architectural Consultation.</h2>
          <p className="text-ivory/75">
            Request off-market dossiers, arrange a helicopter or private site visit, or schedule
            a guided 3D walkthrough with our senior partners.
          </p>
        </div>
        <div className="flex flex-wrap gap-3.5">
          <button type="button" className="btn-champagne" onClick={() => onOpenInquiry(null)}>
            Schedule Viewing
          </button>
          <Link to="/contact" className="btn-outline-light">Contact Offices</Link>
        </div>
      </div>
    </section>
  );
}
