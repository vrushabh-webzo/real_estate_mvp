import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight, Box, Compass, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { PROPERTIES } from '../../data/properties';
import { PROJECTS } from '../../data/projects';
import { BRAND_STATS, TESTIMONIALS } from '../../data/company';
import AnimatedCounter from '../../components/common/AnimatedCounter';
import MagneticButton from '../../components/common/MagneticButton';
import PropertyCard from '../../components/property/PropertyCard';
import PageTransition from '../../components/common/PageTransition';

gsap.registerPlugin(ScrollTrigger);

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

export default function HomePage({ onOpenInquiry }) {
  const navigate = useNavigate();
  const heroBgRef = useRef(null);
  const rootRef = useRef(null);

  const [searchLoc, setSearchLoc] = useState('');
  const [searchCat, setSearchCat] = useState('All');
  const [searchBeds, setSearchBeds] = useState('Any');
  const [searchPrice, setSearchPrice] = useState('All');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.home-hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }

      gsap.utils.toArray('.gsap-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true
            }
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchLoc.trim()) params.set('q', searchLoc.trim());
    if (searchCat !== 'All') params.set('category', searchCat);
    if (searchBeds !== 'Any') params.set('beds', searchBeds);
    if (searchPrice !== 'All') params.set('price', searchPrice);
    navigate(`/properties?${params.toString()}`);
  };

  const featured = PROPERTIES.filter((p) => p.featured);
  const leadProperty = featured[0];
  const secondaryFeatured = featured.slice(1, 3);

  return (
    <PageTransition>
      <div ref={rootRef}>
        {/* 1. CINEMATIC HERO */}
        <section className="home-hero-section relative min-h-[100svh] flex items-end overflow-hidden bg-obsidian text-ivory pt-28 pb-[clamp(3.5rem,7vw,6rem)]">
          <div
            ref={heroBgRef}
            className="absolute -top-[8%] inset-x-0 bottom-0 bg-[url('/images/hero-villa.jpg')] bg-cover bg-center brightness-[0.68]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-obsidian/50 via-obsidian/20 to-obsidian/85"
            aria-hidden="true"
          />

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
                <MagneticButton
                  className="btn-champagne"
                  onClick={() => navigate('/properties')}
                >
                  <span>Explore Portfolio</span>
                  <ArrowUpRight size={16} />
                </MagneticButton>

                <Link to="/virtual-tour" className="btn-outline-light">
                  <Box size={16} />
                  <span>Enter 3D Residence</span>
                </Link>
              </div>
            </motion.div>

            {/* Scroll Indicator */}
            <div className="hidden md:flex absolute right-0 bottom-2 flex-col items-end gap-3 text-[0.68rem] tracking-[0.22em] uppercase text-ivory/75">
              <span className="flex items-center gap-2">
                <span>Scroll to Discover</span>
                <ArrowDown size={14} className="text-champagne animate-bounce" />
              </span>
              <span className="w-24 h-px bg-gradient-to-l from-champagne to-transparent" />
            </div>
          </div>
        </section>

        {/* TICKER */}
        <div className="overflow-hidden border-y border-charcoal/10 bg-alabaster py-4" aria-hidden="true">
          <div className="flex w-max gap-12 animate-ticker">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-4 text-[0.72rem] font-semibold tracking-[0.22em] uppercase text-sage whitespace-nowrap"
              >
                <span className="text-champagne text-[0.65rem]">◆</span>
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* 2. ADVANCED PROPERTY SEARCH BAR */}
        <section className="py-[clamp(2.5rem,4vw,3.5rem)] bg-stone">
          <div className="container-editorial">
            <form
              onSubmit={handleSearchSubmit}
              className="bg-alabaster border border-charcoal/10 p-5 md:p-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end"
            >
              <div>
                <label
                  htmlFor="home-search-loc"
                  className="block text-[0.68rem] tracking-[0.16em] uppercase text-sage mb-2"
                >
                  Destination or Estate
                </label>
                <input
                  id="home-search-loc"
                  type="text"
                  className="editorial-input"
                  placeholder="Big Sur, Tribeca, Como..."
                  value={searchLoc}
                  onChange={(e) => setSearchLoc(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="home-search-cat"
                  className="block text-[0.68rem] tracking-[0.16em] uppercase text-sage mb-2"
                >
                  Typology
                </label>
                <select
                  id="home-search-cat"
                  className="editorial-select"
                  value={searchCat}
                  onChange={(e) => setSearchCat(e.target.value)}
                >
                  <option value="All">All Typologies</option>
                  <option value="Cliffside Villa">Cliffside Villa</option>
                  <option value="Skyline Penthouse">Skyline Penthouse</option>
                  <option value="Hotel Sanctuary">Hotel Sanctuary</option>
                  <option value="Courtyard Estate">Courtyard Estate</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="home-search-beds"
                  className="block text-[0.68rem] tracking-[0.16em] uppercase text-sage mb-2"
                >
                  Bedrooms
                </label>
                <select
                  id="home-search-beds"
                  className="editorial-select"
                  value={searchBeds}
                  onChange={(e) => setSearchBeds(e.target.value)}
                >
                  <option value="Any">Any Bedrooms</option>
                  <option value="3">3+ Bedrooms</option>
                  <option value="4">4+ Bedrooms</option>
                  <option value="5">5+ Bedrooms</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="home-search-price"
                  className="block text-[0.68rem] tracking-[0.16em] uppercase text-sage mb-2"
                >
                  Valuation
                </label>
                <select
                  id="home-search-price"
                  className="editorial-select"
                  value={searchPrice}
                  onChange={(e) => setSearchPrice(e.target.value)}
                >
                  <option value="All">All Valuations</option>
                  <option value="under-18">Under $18M</option>
                  <option value="18-25">$18M – $25M</option>
                  <option value="over-25">$25M+</option>
                </select>
              </div>

              <button type="submit" className="btn-primary h-12">
                <Search size={15} />
                <span>Search Residences</span>
              </button>
            </form>
          </div>
        </section>

        {/* 3. FEATURED LUXURY PROPERTIES (ASYMMETRIC EDITORIAL) */}
        <section className="py-[clamp(4.5rem,8vw,8.5rem)]">
          <div className="container-editorial">
            <div className="gsap-reveal flex flex-wrap justify-between items-end gap-6 mb-[clamp(2.5rem,4vw,3.75rem)]">
              <div>
                <div className="eyebrow eyebrow-olive mb-3.5">
                  Curated Portfolio
                </div>
                <h2 className="display-section">Featured Residences</h2>
              </div>
              <Link to="/properties" className="btn-outline">
                <span>View All 06 Estates</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Lead Asymmetric Feature */}
            {leadProperty && (
              <div className="gsap-reveal group bg-alabaster border border-charcoal/10 hover:border-olive/35 transition-all duration-500 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center mb-[clamp(1.75rem,3vw,2.5rem)]">
                <div className="relative overflow-hidden bg-stone aspect-[16/10] h-full">
                  <Link to={`/properties/${leadProperty.slug}`} className="block h-full">
                    <img
                      src={leadProperty.heroImage}
                      alt={leadProperty.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                  </Link>
                </div>

                <div className="p-7 md:p-12">
                  <div className="eyebrow eyebrow-olive mb-3">
                    Flagship Commission · {leadProperty.location}
                  </div>
                  <h3 className="display-sub text-[clamp(1.9rem,3vw,2.6rem)] mb-2.5">
                    {leadProperty.title}
                  </h3>
                  <div className="font-serif text-2xl text-olive mb-4">
                    {leadProperty.priceFormatted}
                  </div>
                  <p className="text-sage mb-6 leading-[1.75]">
                    {leadProperty.description}
                  </p>
                  <div className="flex flex-wrap gap-5 text-[0.82rem] text-sage pb-6 mb-6 border-b border-charcoal/10">
                    <span>{leadProperty.bedrooms} Bedrooms</span>
                    <span>·</span>
                    <span>{leadProperty.bathrooms} Bathrooms</span>
                    <span>·</span>
                    <span>{leadProperty.areaFormatted}</span>
                    <span>·</span>
                    <span>{leadProperty.architect}</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link to={`/properties/${leadProperty.slug}`} className="btn-primary">
                      <span>Inspect Dossier</span>
                      <ArrowUpRight size={15} />
                    </Link>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => onOpenInquiry(leadProperty)}
                    >
                      Private Viewing
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Secondary Two-Column Featured */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-11 gsap-reveal">
              {secondaryFeatured.map((prop) => (
                <PropertyCard key={prop.id} property={prop} onOpenInquiry={onOpenInquiry} />
              ))}
            </div>
          </div>
        </section>

        {/* 4. 3D VIRTUAL EXPERIENCE CALLOUT (DARK SECTION) */}
        <section className="bg-obsidian text-ivory py-[clamp(4.5rem,8vw,8.5rem)]">
          <div className="container-editorial grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-20 items-center">
            <div className="gsap-reveal">
              <div className="eyebrow mb-4">
                Interactive Spatial Studio
              </div>
              <h2 className="display-section mb-5">
                Walk Through the Architecture in Real-Time 3D.
              </h2>
              <p className="text-ivory/80 leading-[1.8] mb-7 max-w-[520px]">
                Inspect room proportions, travertine materiality, and natural daylight moods from
                anywhere in the world. Orbit freely, transition smoothly between living salon,
                kitchen pavilion, primary suite, thermal bath, and sky balcony, or load custom GLB
                architectural models.
              </p>

              <div className="grid grid-cols-3 gap-4 py-5 border-y border-ivory/15 mb-8">
                <div>
                  <div className="font-serif text-2xl text-champagne">06</div>
                  <div className="text-xs text-ivory/70">Room Camera Presets</div>
                </div>
                <div>
                  <div className="font-serif text-2xl text-champagne">360°</div>
                  <div className="text-xs text-ivory/70">Orbit &amp; Hotspot Inspection</div>
                </div>
                <div>
                  <div className="font-serif text-2xl text-champagne">GLB</div>
                  <div className="text-xs text-ivory/70">Custom Model Support</div>
                </div>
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
                      <span
                        key={zone}
                        className="px-2.5 py-1 bg-obsidian/75 backdrop-blur-md border border-ivory/15 text-[0.65rem] tracking-[0.14em] uppercase text-ivory/90"
                      >
                        {zone}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. PROPERTY CATEGORIES */}
        <section className="py-[clamp(4.5rem,8vw,8.5rem)]">
          <div className="container-editorial">
            <div className="gsap-reveal mb-[clamp(2rem,4vw,3rem)]">
              <div className="eyebrow eyebrow-olive mb-3">
                Architectural Typologies
              </div>
              <h2 className="display-section">Residences by Setting</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7 gsap-reveal">
              {CATEGORIES.map((cat, idx) => (
                <Link
                  key={cat.name}
                  to={`/properties?category=${encodeURIComponent(cat.name)}`}
                  className="group bg-alabaster border border-charcoal/10 hover:border-olive/40 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(24,33,29,0.08)] transition-all duration-500 flex flex-col"
                >
                  <div className="relative overflow-hidden bg-stone aspect-[3/4]">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/65 via-transparent to-transparent" />
                    <span className="absolute top-3.5 left-3.5 text-[0.68rem] tracking-[0.2em] font-semibold text-ivory/85">
                      0{idx + 1}
                    </span>
                    <span className="absolute bottom-3.5 right-3.5 w-8 h-8 border border-ivory/35 bg-obsidian/55 backdrop-blur-sm text-ivory flex items-center justify-center opacity-80 group-hover:bg-champagne group-hover:text-obsidian group-hover:border-champagne transition-all duration-300">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-serif text-[1.35rem] group-hover:text-olive transition-colors">{cat.name}</span>
                      <span className="text-xs text-champagne font-semibold">{cat.count}</span>
                    </div>
                    <p className="text-[0.82rem] text-sage">{cat.note}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 6. ARCHITECTURAL SHOWCASE & WHY CHOOSE US (STONE BEIGE) */}
        <section className="bg-stone text-charcoal py-[clamp(4.5rem,8vw,8.5rem)]">
          <div className="container-editorial grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-20 items-center">
            <div className="gsap-reveal">
              <img
                src="/images/wellness-sanctuary.jpg"
                alt="Limestone thermal sanctuary"
                className="w-full aspect-[4/5] object-cover"
              />
            </div>

            <div className="gsap-reveal">
              <div className="eyebrow eyebrow-olive mb-3.5">
                The Aurelia Standard
              </div>
              <h2 className="display-section mb-5">
                Quiet Restraint, Enduring Materiality.
              </h2>
              <p className="text-sage leading-[1.8] mb-8">
                We represent fewer than forty architectural landmarks worldwide at any time. Every
                estate undergoes independent structural, acoustic, and environmental review before
                joining our portfolio.
              </p>

              <div className="grid gap-5">
                {[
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
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex gap-4 pt-4 border-t border-charcoal/10"
                    >
                      <Icon size={20} className="text-olive shrink-0 mt-1" />
                      <div>
                        <h3 className="font-serif text-[1.35rem] mb-1">
                          {item.title}
                        </h3>
                        <p className="text-[0.88rem] text-sage">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 7. BRAND STATISTICS (DEEP OLIVE) */}
        <section className="bg-olive text-ivory py-[clamp(4.5rem,8vw,8.5rem)]">
          <div className="container-editorial grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {BRAND_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border-l border-ivory/25 pl-6"
              >
                <div className="font-serif text-[clamp(2.5rem,4.5vw,3.8rem)] leading-none text-ivory mb-2.5">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.value % 1 !== 0 ? 1 : 0}
                  />
                </div>
                <div className="text-[0.74rem] tracking-[0.18em] uppercase text-champagne">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8. LATEST DEVELOPMENTS & LIFESTYLE */}
        <section className="py-[clamp(4.5rem,8vw,8.5rem)]">
          <div className="container-editorial">
            <div className="gsap-reveal flex flex-wrap justify-between items-end gap-6 mb-[clamp(2rem,4vw,3rem)]">
              <div>
                <div className="eyebrow eyebrow-olive mb-3">
                  New Developments
                </div>
                <h2 className="display-section">Signature Projects</h2>
              </div>
              <Link to="/projects" className="btn-outline">
                <span>Explore Developments</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-11 gsap-reveal">
              {PROJECTS.slice(0, 2).map((proj) => (
                <Link
                  key={proj.id}
                  to={`/projects/${proj.slug}`}
                  className="group bg-alabaster border border-charcoal/10 hover:border-olive/35 transition-all duration-500 block"
                >
                  <div className="relative overflow-hidden bg-stone aspect-[16/10]">
                    <img
                      src={proj.heroImage}
                      alt={proj.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between text-[0.72rem] tracking-[0.16em] uppercase text-champagne mb-2">
                      <span>{proj.location}</span>
                      <span>{proj.status}</span>
                    </div>
                    <h3 className="display-sub mb-2.5">{proj.title}</h3>
                    <p className="text-[0.9rem] text-sage leading-relaxed">
                      {proj.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 9. TESTIMONIALS */}
        <section className="py-[clamp(4.5rem,8vw,8.5rem)] bg-alabaster border-t border-charcoal/10">
          <div className="container-editorial">
            <div className="eyebrow eyebrow-olive mb-3.5">
              Client Perspectives
            </div>
            <h2 className="display-section mb-[clamp(2rem,4vw,3rem)]">
              Words from Private Collectors
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-9">
              {TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.author}
                  className="p-7 md:p-8 bg-ivory border border-charcoal/10 flex flex-col justify-between gap-6 hover:border-olive/30 transition-colors"
                >
                  <div>
                    <div className="font-serif text-5xl leading-none text-champagne/70 mb-2">“</div>
                    <p className="font-serif text-xl leading-relaxed italic text-charcoal">
                      {t.quote}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-charcoal/10">
                    <div className="font-semibold text-[0.88rem]">{t.author}</div>
                    <div className="text-[0.76rem] text-sage">{t.role}</div>
                  </div>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 10. STRONG CONTACT CTA */}
        <section className="py-[clamp(4.5rem,8vw,8.5rem)]">
          <div className="container-editorial bg-obsidian text-ivory p-8 md:p-20 flex flex-wrap items-center justify-between gap-8">
            <div className="max-w-[620px]">
              <div className="eyebrow mb-3.5">
                Private Advisory
              </div>
              <h2 className="display-section mb-3.5">
                Begin a Private Architectural Consultation.
              </h2>
              <p className="text-ivory/75">
                Request off-market dossiers, arrange a helicopter or private site visit, or schedule
                a guided 3D walkthrough with our senior partners.
              </p>
            </div>
            <div className="flex flex-wrap gap-3.5">
              <button
                type="button"
                className="btn-champagne"
                onClick={() => onOpenInquiry(null)}
              >
                Schedule Viewing
              </button>
              <Link to="/contact" className="btn-outline-light">
                Contact Offices
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
