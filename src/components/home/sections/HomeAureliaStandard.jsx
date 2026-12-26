import { Compass, ShieldCheck, Sparkles } from 'lucide-react';

export default function HomeAureliaStandard() {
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
