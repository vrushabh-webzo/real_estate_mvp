import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageTransition from '../../components/common/PageTransition';

export default function NotFoundPage() {
  return (
    <PageTransition>
      <div className="min-h-[82vh] flex items-center justify-center px-6 pt-32 pb-20 text-center">
        <div className="max-w-[560px]">
          <div className="eyebrow eyebrow-olive justify-center mb-4">
            404 · Residence Not Found
          </div>
          <h1 className="display-hero mb-4">
            Uncharted Space
          </h1>
          <p className="text-sage mb-8 leading-relaxed">
            The architectural dossier or page you requested could not be located. Return to our
            curated portfolio or homepage.
          </p>
          <div className="flex flex-wrap gap-3.5 justify-center">
            <Link to="/" className="btn-primary">
              <ArrowLeft size={15} />
              <span>Return Home</span>
            </Link>
            <Link to="/properties" className="btn-outline">
              Explore Residences
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
