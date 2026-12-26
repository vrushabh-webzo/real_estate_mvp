import { sendEnquiry, SEND_ERROR } from '../utils/sendEnquiry';
import { isValidEmail } from '../utils/validation';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { useFavorites } from '../context/FavoritesContext';
import Breadcrumbs from '../components/common/Breadcrumbs';
import NotFoundPage from './NotFoundPage';
import PropertyCard from '../components/property/PropertyCard';
import PageTransition from '../components/common/PageTransition';
import PropertyGallery from '../components/property/PropertyGallery';
import PropertyInformation from '../components/property/PropertyInformation';
import PropertyEnquiryPanel from '../components/property/PropertyEnquiryPanel';

export default function PropertyDetailsPage({ onOpenInquiry }) {
  const { slug } = useParams();
  const property = PROPERTIES.find((p) => p.slug === slug);
  const { isFavorite, toggleFavorite } = useFavorites();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeFloorIdx, setActiveFloorIdx] = useState(0);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  if (!property) return <NotFoundPage />;

  const saved = isFavorite(property.id);
  const similar = PROPERTIES.filter((p) => property.similarIds?.includes(p.id));

  const handleEnquiry = async (e) => {
    e.preventDefault();
    if (!name.trim() || !isValidEmail(email)) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    try {
      await sendEnquiry({ property: property.title, name, email, message });
      setSent(true);
    } catch {
      setError(SEND_ERROR);
    }
  };

  return (
    <PageTransition>
      <div className="pt-28 pb-[clamp(4rem,8vw,7rem)]">
        <div className="container-editorial">
          <Breadcrumbs
            items={[
              { label: 'Residences', to: '/properties' },
              { label: property.title }
            ]}
          />

          {/* Header */}
          <div className="flex flex-wrap justify-between items-end gap-6 mb-8">
            <div>
              <div className="flex flex-wrap gap-2.5 mb-3.5">
                <span className="status-pill is-champagne">{property.status}</span>
                <span className="status-pill">{property.category}</span>
              </div>
              <h1 className="display-section mb-2">
                {property.title}
              </h1>
              <p className="text-sage text-[1.02rem]">
                {property.subtitle} · {property.location}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="text-right">
                <div className="text-[0.68rem] tracking-[0.16em] uppercase text-sage">
                  Offering Price
                </div>
                <div className="font-serif text-[clamp(1.8rem,3vw,2.5rem)] text-olive">
                  {property.priceFormatted}
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleFavorite(property.id)}
                className="btn-outline !px-4 !py-3"
              >
                <Heart size={16} className={saved ? 'fill-champagne text-champagne' : ''} />
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>

          <PropertyGallery
            property={property}
            activeImageIndex={activeImageIdx}
            setActiveImageIndex={setActiveImageIdx}
            lightboxOpen={lightboxOpen}
            setLightboxOpen={setLightboxOpen}
          />

          {/* Two-Column Content + Sticky Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 lg:gap-16 items-start">
            {/* Left Main Narrative */}
            <PropertyInformation
              property={property}
              activeFloorIndex={activeFloorIdx}
              onSelectFloor={setActiveFloorIdx}
            />

            <PropertyEnquiryPanel
              property={property}
              sent={sent}
              error={error}
              name={name}
              email={email}
              message={message}
              onNameChange={setName}
              onEmailChange={setEmail}
              onMessageChange={setMessage}
              onSubmit={handleEnquiry}
              onOpenInquiry={onOpenInquiry}
            />
          </div>

          {/* Similar Properties */}
          {similar.length > 0 && (
            <div className="mt-[clamp(4rem,7vw,6rem)]">
              <div className="eyebrow eyebrow-olive mb-3">
                Comparable Estates
              </div>
              <h2 className="display-section mb-8">
                Similar Residences
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-11">
                {similar.map((item) => (
                  <PropertyCard key={item.id} property={item} onOpenInquiry={onOpenInquiry} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

    </PageTransition>
  );
}
