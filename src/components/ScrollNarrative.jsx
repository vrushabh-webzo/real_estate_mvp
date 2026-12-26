import { useEffect, useRef, useState } from 'react';
import { NARRATIVE_CHAPTERS } from '../data/properties';

export default function ScrollNarrative() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef([]);

  useEffect(() => {
    const observers = stepRefs.current.map((el, idx) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIndex(idx);
          }
        },
        { rootMargin: '-35% 0px -35% 0px', threshold: 0.1 }
      );
      obs.observe(el);
      return obs;
    });

    return () => {
      observers.forEach((obs) => obs && obs.disconnect());
    };
  }, []);

  return (
    <section id="philosophy" className="narrative-section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">Design Philosophy</div>
            <h2 className="display-title section-title">
              Architecture of <em>Stillness</em>
            </h2>
          </div>
          <p className="section-desc">
            Scroll through the three pillars that define every Aurelia residence and private hotel
            sanctuary.
          </p>
        </div>

        <div className="narrative-grid">
          <div className="narrative-steps">
            {NARRATIVE_CHAPTERS.map((chapter, idx) => (
              <div
                key={chapter.step}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                className={`narrative-step ${activeIndex === idx ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <div className="narrative-step-num">
                  {chapter.step} · {chapter.label}
                </div>
                <h3>{chapter.title}</h3>
                <p>{chapter.body}</p>
                <div className="narrative-spec">{chapter.spec}</div>
              </div>
            ))}
          </div>

          <div className="narrative-sticky">
            {NARRATIVE_CHAPTERS.map((chapter, idx) => (
              <img
                key={chapter.step}
                src={chapter.image}
                alt={chapter.title}
                className={activeIndex === idx ? 'is-active' : ''}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
