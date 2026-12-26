import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import PageTransition from '../../components/common/PageTransition';
import { PROPERTIES } from '../../data/properties';
import PropertyFilters from '../../components/pages/Properties/PropertyFilters';
import PropertyResults from '../../components/pages/Properties/PropertyResults';

export default function PropertiesPage({ onOpenInquiry }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [status, setStatus] = useState(searchParams.get('status') || 'All');
  const [beds, setBeds] = useState(searchParams.get('beds') || 'Any');
  const [baths, setBaths] = useState(searchParams.get('baths') || 'Any');
  const [priceRange, setPriceRange] = useState(searchParams.get('price') || 'All');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(4);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PROPERTIES.filter((property) => {
      if (q && !property.title.toLowerCase().includes(q) && !property.location.toLowerCase().includes(q)) {
        return false;
      }
      if (category !== 'All' && property.category !== category) return false;
      if (status !== 'All' && property.status !== status) return false;
      if (beds !== 'Any' && property.bedrooms < Number(beds)) return false;
      if (baths !== 'Any' && property.bathrooms < Number(baths)) return false;
      if (priceRange === 'under-18' && property.price >= 18000000) return false;
      if (priceRange === '18-25' && (property.price < 18000000 || property.price > 25000000)) return false;
      if (priceRange === 'over-25' && property.price <= 25000000) return false;
      return true;
    });

    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'newest') return [...list].sort((a, b) => b.yearBuilt - a.yearBuilt);
    return list;
  }, [query, category, status, beds, baths, priceRange, sortBy]);

  const clearAll = () => {
    setQuery('');
    setCategory('All');
    setStatus('All');
    setBeds('Any');
    setBaths('Any');
    setPriceRange('All');
    setSearchParams({});
  };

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
            query={query}
            setQuery={setQuery}
            category={category}
            setCategory={setCategory}
            status={status}
            setStatus={setStatus}
            beds={beds}
            setBeds={setBeds}
            baths={baths}
            setBaths={setBaths}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            sortBy={sortBy}
            setSortBy={setSortBy}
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
