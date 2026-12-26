import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, RotateCcw, Search } from 'lucide-react';
import { PROPERTIES } from '../../data/properties';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import PropertyCard from '../../components/property/PropertyCard';
import PageTransition from '../../components/common/PageTransition';

const CATEGORIES = ['All', 'Cliffside Villa', 'Skyline Penthouse', 'Hotel Sanctuary', 'Courtyard Estate'];
const STATUSES = ['All', 'Available', 'New Release', 'Reserved'];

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
    const list = PROPERTIES.filter((p) => {
      if (q && !p.title.toLowerCase().includes(q) && !p.location.toLowerCase().includes(q)) {
        return false;
      }
      if (category !== 'All' && p.category !== category) return false;
      if (status !== 'All' && p.status !== status) return false;
      if (beds !== 'Any' && p.bedrooms < Number(beds)) return false;
      if (baths !== 'Any' && p.bathrooms < Number(baths)) return false;
      if (priceRange === 'under-18' && p.price >= 18000000) return false;
      if (priceRange === '18-25' && (p.price < 18000000 || p.price > 25000000)) return false;
      if (priceRange === 'over-25' && p.price <= 25000000) return false;
      return true;
    });

    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'newest') return [...list].sort((a, b) => b.yearBuilt - a.yearBuilt);
    return list;
  }, [query, category, status, beds, baths, priceRange, sortBy]);

  const activeFilters = [
    query && { label: `Search: "${query}"`, clear: () => setQuery('') },
    category !== 'All' && { label: category, clear: () => setCategory('All') },
    status !== 'All' && { label: status, clear: () => setStatus('All') },
    beds !== 'Any' && { label: `${beds}+ Beds`, clear: () => setBeds('Any') },
    baths !== 'Any' && { label: `${baths}+ Baths`, clear: () => setBaths('Any') },
    priceRange !== 'All' && { label: `Price: ${priceRange}`, clear: () => setPriceRange('All') }
  ].filter(Boolean);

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

          {/* Filter Panel */}
          <div className="bg-alabaster border border-charcoal/10 p-5 md:p-7 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
              <div>
                <label
                  htmlFor="prop-search"
                  className="block text-[0.68rem] tracking-[0.15em] uppercase text-sage mb-1.5"
                >
                  Location / Name
                </label>
                <div className="relative">
                  <input
                    id="prop-search"
                    type="text"
                    className="editorial-input !pl-9"
                    placeholder="Search..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <Search
                    size={15}
                    className="text-sage absolute left-3 top-1/2 -translate-y-1/2"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="prop-cat"
                  className="block text-[0.68rem] tracking-[0.15em] uppercase text-sage mb-1.5"
                >
                  Property Type
                </label>
                <select id="prop-cat" className="editorial-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c === 'All' ? 'All Types' : c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="prop-price"
                  className="block text-[0.68rem] tracking-[0.15em] uppercase text-sage mb-1.5"
                >
                  Price Range
                </label>
                <select id="prop-price" className="editorial-select" value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
                  <option value="All">All Prices</option>
                  <option value="under-18">Under $18M</option>
                  <option value="18-25">$18M – $25M</option>
                  <option value="over-25">$25M+</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="prop-beds"
                  className="block text-[0.68rem] tracking-[0.15em] uppercase text-sage mb-1.5"
                >
                  Bedrooms
                </label>
                <select id="prop-beds" className="editorial-select" value={beds} onChange={(e) => setBeds(e.target.value)}>
                  <option value="Any">Any</option>
                  <option value="3">3+ Beds</option>
                  <option value="4">4+ Beds</option>
                  <option value="5">5+ Beds</option>
                  <option value="6">6+ Beds</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="prop-baths"
                  className="block text-[0.68rem] tracking-[0.15em] uppercase text-sage mb-1.5"
                >
                  Bathrooms
                </label>
                <select id="prop-baths" className="editorial-select" value={baths} onChange={(e) => setBaths(e.target.value)}>
                  <option value="Any">Any</option>
                  <option value="4">4+ Baths</option>
                  <option value="5">5+ Baths</option>
                  <option value="7">7+ Baths</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="prop-status"
                  className="block text-[0.68rem] tracking-[0.15em] uppercase text-sage mb-1.5"
                >
                  Status
                </label>
                <select id="prop-status" className="editorial-select" value={status} onChange={(e) => setStatus(e.target.value)}>
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Sort, View Toggle, Count */}
            <div className="border-t border-charcoal/10 mt-4 pt-4 flex flex-wrap justify-between items-center gap-3.5">
              <div className="text-[0.84rem] text-sage">
                Showing <strong>{displayed.length}</strong> of <strong>{filtered.length}</strong>{' '}
                residences
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label="Sort properties"
                  className="editorial-select !w-auto !py-2 !px-3.5 !text-[0.82rem]"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="newest">Newest Built</option>
                </select>

                <div className="inline-flex border border-charcoal/15">
                  <button
                    type="button"
                    aria-label="Grid view"
                    onClick={() => setViewMode('grid')}
                    className={`px-3 py-2 ${
                      viewMode === 'grid' ? 'bg-olive text-ivory' : 'bg-transparent text-charcoal'
                    }`}
                  >
                    <LayoutGrid size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="List view"
                    onClick={() => setViewMode('list')}
                    className={`px-3 py-2 ${
                      viewMode === 'list' ? 'bg-olive text-ivory' : 'bg-transparent text-charcoal'
                    }`}
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5 mb-7">
              {activeFilters.map((f) => (
                <button
                  key={f.label}
                  type="button"
                  onClick={f.clear}
                  className="status-pill cursor-pointer"
                >
                  <span>{f.label}</span>
                  <span>×</span>
                </button>
              ))}
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1.5 text-xs tracking-[0.12em] uppercase text-olive ml-1.5"
              >
                <RotateCcw size={13} />
                <span>Clear All</span>
              </button>
            </div>
          )}

          {/* Results */}
          {displayed.length === 0 ? (
            <div className="py-16 px-6 text-center bg-alabaster border border-charcoal/10">
              <h3 className="display-sub mb-2.5">
                No Residences Match Your Criteria
              </h3>
              <p className="text-sage mb-6">
                Adjust your architectural filters or clear them to view the full collection.
              </p>
              <button type="button" className="btn-primary" onClick={clearAll}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-11' : 'grid gap-7'}>
              {displayed.map((prop) => (
                <PropertyCard
                  key={prop.id}
                  property={prop}
                  view={viewMode}
                  onOpenInquiry={onOpenInquiry}
                />
              ))}
            </div>
          )}

          {/* Load More Pagination */}
          {visibleCount < filtered.length && (
            <div className="text-center mt-12">
              <button
                type="button"
                className="btn-outline"
                onClick={() => setVisibleCount((c) => c + 4)}
              >
                Load More Residences ({filtered.length - visibleCount} Remaining)
              </button>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
