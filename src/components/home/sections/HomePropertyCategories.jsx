import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const CATEGORIES = [
  { name: 'Cliffside Villa', count: '02', image: '/images/hero-villa.jpg', note: 'Coastal & alpine stone monoliths' },
  { name: 'Skyline Penthouse', count: '01', image: '/images/penthouse-living.jpg', note: 'Double-height urban sanctuaries' },
  { name: 'Hotel Sanctuary', count: '01', image: '/images/hotel-suite.jpg', note: 'Turnkey five-star stewardship' },
  { name: 'Courtyard Estate', count: '02', image: '/images/courtyard-estate.jpg', note: 'Cloistered Mediterranean & Kyoto gardens' }
];

export default function HomePropertyCategories() {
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
