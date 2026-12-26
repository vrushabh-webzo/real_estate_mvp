import { Link } from 'react-router-dom';
import { ArrowUpRight, Box } from 'lucide-react';

export default function HomeSpatialExperience() {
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
