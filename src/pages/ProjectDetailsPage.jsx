import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MapPin } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import NotFoundPage from './NotFoundPage';
import Breadcrumbs from '../components/common/Breadcrumbs';
import PageTransition from '../components/common/PageTransition';

export default function ProjectDetailsPage({ onOpenInquiry }) {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) return <NotFoundPage />;

  return (
    <PageTransition>
      <div className="pt-28 pb-[clamp(4rem,8vw,7rem)]">
        <div className="container-editorial">
          <Breadcrumbs
            items={[
              { label: 'Projects', to: '/projects' },
              { label: project.title }
            ]}
          />

          <div className="flex flex-wrap justify-between items-end gap-6 mb-8">
            <div>
              <div className="flex flex-wrap gap-2.5 mb-3.5">
                <span className="status-pill is-champagne">{project.status}</span>
                <span className="status-pill">{project.category}</span>
              </div>
              <h1 className="display-section mb-2">{project.title}</h1>
              <div className="flex items-center gap-2 text-sage">
                <MapPin size={16} className="text-olive" />
                <span>{project.location} · Completion {project.completion}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => onOpenInquiry({ title: project.title, location: project.location })}
            >
              Request Development Prospectus
            </button>
          </div>

          {/* Hero Photo */}
          <div className="aspect-[16/9] max-h-[68vh] overflow-hidden mb-6 bg-stone">
            <img
              src={project.heroImage}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Gallery Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {project.gallery.map((img, i) => (
              <div key={img + i} className="aspect-[16/10] overflow-hidden bg-stone">
                <img
                  src={img}
                  alt={`${project.title} gallery ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Narrative & Specs */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-20 items-start">
            <div>
              <div className="eyebrow eyebrow-olive mb-3">
                Masterplan Vision
              </div>
              <p className="text-[1.08rem] leading-[1.85] mb-7">
                {project.summary}
              </p>

              <div className="eyebrow eyebrow-olive mb-3.5">
                Key Highlights
              </div>
              <div className="grid gap-3">
                {project.highlights.map((h) => (
                  <div
                    key={h}
                    className="p-4 bg-alabaster border border-charcoal/10 flex items-center gap-3"
                  >
                    <CheckCircle2 size={17} className="text-olive shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-stone border border-charcoal/10 p-6 md:p-10">
              <div className="eyebrow eyebrow-olive mb-3.5">
                Development Dossier
              </div>
              <div className="grid gap-4">
                {[
                  ['Location', project.location],
                  ['Scale', project.units],
                  ['Lead Architect', project.architect],
                  ['Delivery Status', `${project.status} (${project.completion})`]
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="pb-3 border-b border-charcoal/10 flex justify-between gap-4"
                  >
                    <span className="text-sage text-[0.88rem]">{k}</span>
                    <strong className="text-right text-[0.92rem]">{v}</strong>
                  </div>
                ))}
              </div>

              <div className="mt-7 grid gap-3">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onOpenInquiry({ title: project.title, location: project.location })}
                >
                  Inquire About Availability
                </button>
                <Link to="/projects" className="btn-outline justify-center">
                  <ArrowLeft size={15} />
                  <span>All Developments</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
