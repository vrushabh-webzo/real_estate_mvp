import { BRAND_STATS, TEAM_MEMBERS, TIMELINE_MILESTONES } from '../../data/company';
import AnimatedCounter from '../../components/common/AnimatedCounter';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import PageTransition from '../../components/common/PageTransition';

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="pt-28 md:pt-32">
        {/* Intro */}
        <section className="pb-[clamp(4rem,7vw,6rem)]">
          <div className="container-editorial">
            <Breadcrumbs items={[{ label: 'About Aurelia' }]} />

            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-20 items-center">
              <div>
                <div className="eyebrow eyebrow-olive mb-3.5">
                  Architectural Practice &amp; Brokerage
                </div>
                <h1 className="display-section mb-5">
                  Curating Spaces of Quiet Permanence.
                </h1>
                <p className="text-sage text-[1.02rem] leading-[1.85] mb-4">
                  Founded between Milan and New York, Aurelia bridges architectural development,
                  interior materiality, and discreet private-client advisory. We partner exclusively
                  with studios committed to natural stone, timber, acoustic calm, and environmental
                  longevity.
                </p>
                <p className="text-sage text-[1.02rem] leading-[1.85]">
                  Rather than operating as a high-volume listing portal, we steward a focused
                  portfolio of thirty-eight landmark residences and boutique hotel sanctuaries.
                </p>
              </div>

              <div>
                <img
                  src="/images/courtyard-estate.jpg"
                  alt="Aurelia architectural courtyard"
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Vision, Mission, Values */}
        <section className="bg-stone text-charcoal py-[clamp(4.5rem,8vw,8.5rem)]">
          <div className="container-editorial grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-9">
            {[
              {
                label: '01 · Vision',
                title: 'Architecture as Sanctuary',
                text: 'To elevate residential real estate from speculative commodity to enduring cultural architecture.'
              },
              {
                label: '02 · Mission',
                title: 'Clarity & Stewardship',
                text: 'Delivering transparent spatial twins, independent structural vetting, and five-star post-acquisition care.'
              },
              {
                label: '03 · Values',
                title: 'Material Honesty',
                text: 'Uncompromising preference for honed limestone, FSC timber, passive solar orientation, and acoustic serenity.'
              }
            ].map((item) => (
              <div
                key={item.title}
                className="p-7 bg-alabaster border border-charcoal/10"
              >
                <div className="eyebrow eyebrow-olive mb-3">
                  {item.label}
                </div>
                <h2 className="display-sub mb-2.5">{item.title}</h2>
                <p className="text-sage leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="bg-olive text-ivory py-[clamp(4.5rem,8vw,8.5rem)]">
          <div className="container-editorial grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {BRAND_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border-l border-ivory/25 pl-6"
              >
                <div className="font-serif text-[clamp(2.4rem,4vw,3.6rem)] leading-none mb-2">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.value % 1 !== 0 ? 1 : 0}
                  />
                </div>
                <div className="text-[0.72rem] tracking-[0.18em] uppercase text-champagne">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-[clamp(4.5rem,8vw,8.5rem)]">
          <div className="container-editorial">
            <div className="eyebrow eyebrow-olive mb-3">
              Leadership
            </div>
            <h2 className="display-section mb-9">
              Partners &amp; Curators
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-9">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.name}
                  className="p-7 bg-alabaster border border-charcoal/10"
                >
                  <div className="text-[0.72rem] tracking-[0.16em] uppercase text-champagne mb-2">
                    {member.location}
                  </div>
                  <h3 className="display-sub mb-1">{member.name}</h3>
                  <div className="text-[0.84rem] text-olive font-semibold mb-3.5">
                    {member.role}
                  </div>
                  <p className="text-[0.9rem] text-sage leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Milestones */}
        <section className="bg-obsidian text-ivory py-[clamp(4.5rem,8vw,8.5rem)]">
          <div className="container-editorial">
            <div className="eyebrow mb-3">
              Chronology
            </div>
            <h2 className="display-section mb-10">
              Practice Milestones
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {TIMELINE_MILESTONES.map((m) => (
                <div
                  key={m.year}
                  className="border-t border-champagne/45 pt-5"
                >
                  <div className="font-serif text-[2.2rem] text-champagne mb-2">
                    {m.year}
                  </div>
                  <h3 className="font-serif text-[1.35rem] mb-2">
                    {m.title}
                  </h3>
                  <p className="text-[0.88rem] text-ivory/75 leading-relaxed">
                    {m.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
