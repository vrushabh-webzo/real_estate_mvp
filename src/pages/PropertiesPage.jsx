import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumbs from '../components/common/Breadcrumbs';
import PageTransition from '../components/common/PageTransition';
import { PROPERTIES } from '../data/properties';
import { filterProperties } from '../utils/filterProperties';
import PropertyFilters from '../components/property/PropertyFilters';
import PropertyResults from '../components/property/PropertyResults';

const DEFAULTS = {
  q: '',
  category: 'All',
  status: 'All',
  beds: 'Any',
  baths: 'Any',
  price: 'All',
  sort: 'featured',
};

export default function PropertiesPage({ onOpenInquiry }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(4);

  const filters = Object.fromEntries(
    Object.entries(DEFAULTS).map(([key, fallback]) => [key, searchParams.get(key) || fallback]),
  );

  const setFilter = (key) => (value) =>
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value === DEFAULTS[key]) next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: true },
    );

  const filtered = filterProperties(PROPERTIES, filters);
  const clearAll = () => setSearchParams({}, { replace: true });

  const displayed = filtered.slice(0, visibleCount);

  return (
    <PageTransition>
      <div className="pt-28 md:pt-32 pb-[clamp(4rem,8vw,7rem)]">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Residences' }]} />

          <div className="flex flex-wrap justify-between items-end gap-6 mb-10">
            <div>
              <div className="eyebrow eyebrow-olive mb-3">
                Global Collection
              </div>
              <h1 className="display-section">Architectural Residences</h1>
            </div>
            <p className="max-w-[420px] text-sage text-[0.94rem]">
              Filter our curated portfolio of cliffside villas, skyline penthouses, and turnkey
              hotel sanctuaries by location, typology, and scale.
            </p>
          </div>

          <PropertyFilters
            query={filters.q}
            setQuery={setFilter('q')}
            category={filters.category}
            setCategory={setFilter('category')}
            status={filters.status}
            setStatus={setFilter('status')}
            beds={filters.beds}
            setBeds={setFilter('beds')}
            baths={filters.baths}
            setBaths={setFilter('baths')}
            priceRange={filters.price}
            setPriceRange={setFilter('price')}
            sortBy={filters.sort}
            setSortBy={setFilter('sort')}
            viewMode={viewMode}
            setViewMode={setViewMode}
            displayedCount={displayed.length}
            filteredCount={filtered.length}
            onClearAll={clearAll}
          />

          <PropertyResults
            properties={displayed}
            viewMode={viewMode}
            onOpenInquiry={onOpenInquiry}
            visibleCount={visibleCount}
            totalCount={filtered.length}
            onLoadMore={() => setVisibleCount((count) => count + 4)}
            onClearFilters={clearAll}
          />
        </div>
      </div>
    </PageTransition>
  );
}
