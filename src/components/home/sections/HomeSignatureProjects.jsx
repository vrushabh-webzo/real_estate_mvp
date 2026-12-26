import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../../../data/projects';

export default function HomeSignatureProjects() {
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
