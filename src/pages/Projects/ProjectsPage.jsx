import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import PageTransition from '../../components/common/PageTransition';

const STATUS_FILTERS = ['All', 'Completed', 'Under Construction', 'Phase II Open'];

export default function ProjectsPage() {
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered =
    statusFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.status === statusFilter);

  return (
    <PageTransition>
      <div className="pt-28 md:pt-32 pb-[clamp(4rem,8vw,7rem)]">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Developments & Projects' }]} />

          <div className="flex flex-wrap justify-between items-end gap-6 mb-10">
            <div>
              <div className="eyebrow eyebrow-olive mb-3">
                Masterplanned Enclaves
              </div>
              <h1 className="display-section">Signature Developments</h1>
            </div>

            <div className="flex flex-wrap gap-2">
              {STATUS_FILTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatusFilter(s)}
                  className={`${statusFilter === s ? 'btn-primary' : 'btn-outline'} !px-4 !py-2.5 !text-[0.7rem]`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-[clamp(2.5rem,5vw,4.5rem)]">
            {filtered.map((proj, index) => (
              <article
                key={proj.id}
                className={`group bg-alabaster border border-charcoal/10 hover:border-olive/35 transition-all duration-500 grid grid-cols-1 ${
                  index % 2 === 0
                    ? 'lg:grid-cols-[1.15fr_0.85fr]'
                    : 'lg:grid-cols-[0.85fr_1.15fr]'
                } items-center`}
              >
                <div
                  className={`relative overflow-hidden bg-stone aspect-[16/10] h-full ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <Link to={`/projects/${proj.slug}`} className="block h-full">
                    <img
                      src={proj.heroImage}
                      alt={proj.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                  </Link>
                </div>

                <div className="p-7 md:p-12">
                  <div className="flex flex-wrap gap-2.5 mb-3.5">
                    <span className="status-pill is-champagne">{proj.status}</span>
                    <span className="status-pill">{proj.category}</span>
                  </div>

                  <div className="text-[0.74rem] tracking-[0.16em] uppercase text-sage mb-2">
                    {proj.location} · Completion {proj.completion}
                  </div>

                  <h2 className="display-sub text-[clamp(1.8rem,3vw,2.4rem)] mb-3">
                    {proj.title}
                  </h2>

                  <p className="text-sage leading-relaxed mb-5">
                    {proj.summary}
                  </p>

                  <div className="text-[0.84rem] text-charcoal py-3.5 border-y border-charcoal/10 mb-6 flex flex-wrap gap-4">
                    <span>Scale: <strong>{proj.units}</strong></span>
                    <span>Architect: <strong>{proj.architect}</strong></span>
                  </div>

                  <Link to={`/projects/${proj.slug}`} className="btn-primary">
                    <span>View Development Dossier</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
