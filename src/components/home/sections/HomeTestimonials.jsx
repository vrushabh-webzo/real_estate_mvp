import { TESTIMONIALS } from '../../../data/company';

export default function HomeTestimonials() {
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
