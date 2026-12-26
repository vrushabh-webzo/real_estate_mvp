import { Link } from 'react-router-dom';

export default function HomeContactCallToAction({ onOpenInquiry }) {
  return (
    <section className="py-[clamp(4.5rem,8vw,8.5rem)]">
      <div className="container-editorial bg-obsidian text-ivory p-8 md:p-20 flex flex-wrap items-center justify-between gap-8">
        <div className="max-w-[620px]">
          <div className="eyebrow mb-3.5">Private Advisory</div>
          <h2 className="display-section mb-3.5">Begin a Private Architectural Consultation.</h2>
          <p className="text-ivory/75">
            Request off-market dossiers, arrange a helicopter or private site visit, or schedule
            a guided 3D walkthrough with our senior partners.
          </p>
        </div>
        <div className="flex flex-wrap gap-3.5">
          <button type="button" className="btn-champagne" onClick={() => onOpenInquiry(null)}>
            Schedule Viewing
          </button>
          <Link to="/contact" className="btn-outline-light">Contact Offices</Link>
        </div>
      </div>
    </section>
  );
}
