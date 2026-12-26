import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { useFavorites } from '../context/FavoritesContext';
import Breadcrumbs from '../components/common/Breadcrumbs';
import PropertyCard from '../components/property/PropertyCard';
import PageTransition from '../components/common/PageTransition';

export default function FavoritesPage({ onOpenInquiry }) {
  const { favoriteIds, clearFavorites } = useFavorites();
  const savedIds = new Set(favoriteIds);
  const savedProperties = PROPERTIES.filter((p) => savedIds.has(p.id));

  return (
    <PageTransition>
      <div className="pt-28 md:pt-32 pb-[clamp(4rem,8vw,7rem)]">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Saved Collection' }]} />

          <div className="flex flex-wrap justify-between items-end gap-5 mb-10">
            <div>
              <div className="eyebrow eyebrow-olive mb-3">
                Private Shortlist
              </div>
              <h1 className="display-section">Saved Residences</h1>
            </div>

            {savedProperties.length > 0 && (
              <button type="button" className="btn-outline" onClick={clearFavorites}>
                <Trash2 size={15} />
                <span>Clear Collection ({savedProperties.length})</span>
              </button>
            )}
          </div>

          {savedProperties.length === 0 ? (
            <div className="py-[clamp(3.5rem,8vw,6rem)] px-6 text-center bg-alabaster border border-charcoal/10">
              <Heart size={40} className="text-champagne mx-auto mb-4" />
              <h2 className="display-sub mb-3">
                Your Private Collection is Empty
              </h2>
              <p className="max-w-[460px] mx-auto mb-7 text-sage">
                Save residences as you explore our portfolio to compare architectural specifications,
                locations, and 3D spatial tours. Saved selections persist locally in your browser.
              </p>
              <Link to="/properties" className="btn-primary">
                Explore Residences
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-11">
              {savedProperties.map((prop) => (
                <PropertyCard
                  key={prop.id}
                  property={prop}
                  onOpenInquiry={onOpenInquiry}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
