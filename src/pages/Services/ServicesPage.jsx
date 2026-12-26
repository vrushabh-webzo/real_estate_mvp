import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_LIST } from '../../data/company';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import PageTransition from '../../components/common/PageTransition';

export default function ServicesPage({ onOpenInquiry }) {
  return (
    <PageTransition>
      <div className="pt-28 md:pt-32 pb-[clamp(4rem,8vw,7rem)]">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Our Services' }]} />

          <div className="max-w-[740px] mb-[clamp(3rem,6vw,5rem)]">
            <div className="eyebrow eyebrow-olive mb-3.5">
              Private Client Capabilities
            </div>
            <h1 className="display-section mb-4">
              End-to-End Architectural &amp; Estate Advisory.
            </h1>
            <p className="text-sage text-[1.04rem] leading-[1.8]">
              From discreet off-market acquisitions and architectural commissioning to turnkey
              five-star estate stewardship, every service is led by senior partners.
            </p>
          </div>
        </div>

        {/* Alternating Distinct Editorial Layouts */}
        <div className="grid gap-0">
          {SERVICES_LIST.map((service, idx) => {
            const isDark = idx % 3 === 1;
            const isStone = idx % 3 === 2;
            const sectionClass = isDark
              ? 'bg-obsidian text-ivory'
              : isStone
              ? 'bg-stone text-charcoal'
              : '';

            return (
              <section key={service.number} className={`${sectionClass} py-[clamp(4.5rem,8vw,8.5rem)]`}>
                <div
                  className={`container-editorial grid grid-cols-1 ${
                    idx % 2 === 0
                      ? 'lg:grid-cols-[1.15fr_0.85fr]'
                      : 'lg:grid-cols-[0.85fr_1.15fr]'
                  } gap-8 lg:gap-20 items-center`}
                >
                  <div className={idx % 2 === 1 ? 'lg:order-2' : ''}>
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full aspect-[16/11] object-cover"
                    />
                  </div>

                  <div>
                    <div className={`eyebrow ${!isDark ? 'eyebrow-olive' : ''} mb-3.5`}>
                      Service {service.number}
                    </div>
                    <h2 className="display-section text-[clamp(1.85rem,3.2vw,2.75rem)] mb-3">
                      {service.title}
                    </h2>
                    <div
                      className={`font-serif text-xl italic mb-4 ${
                        isDark ? 'text-stone' : 'text-olive'
                      }`}
                    >
                      {service.subtitle}
                    </div>
                    <p
                      className={`leading-[1.8] mb-6 ${
                        isDark ? 'text-ivory/80' : 'text-sage'
                      }`}
                    >
                      {service.description}
                    </p>

                    <div className="flex flex-wrap gap-2.5 mb-7">
                      {service.deliverables.map((d) => (
                        <span
                          key={d}
                          className={`status-pill ${isDark ? 'is-dark' : ''}`}
                        >
                          {d}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      className={isDark ? 'btn-champagne' : 'btn-primary'}
                      onClick={() => onOpenInquiry({ title: service.title, location: 'Private Advisory' })}
                    >
                      <span>Request Consultation</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <div className="container-editorial mt-12 text-center">
          <Link to="/contact" className="btn-outline">
            Visit Our Global Offices
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
