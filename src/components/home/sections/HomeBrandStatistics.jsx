import { BRAND_STATS } from '../../../data/company';
import AnimatedCounter from '../../common/AnimatedCounter';

export default function HomeBrandStatistics() {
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
