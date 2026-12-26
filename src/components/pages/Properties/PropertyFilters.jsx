import { useMemo } from 'react';
import { LayoutGrid, List, RotateCcw, Search } from 'lucide-react';

const CATEGORIES = ['All', 'Cliffside Villa', 'Skyline Penthouse', 'Hotel Sanctuary', 'Courtyard Estate'];
const STATUSES = ['All', 'Available', 'New Release', 'Reserved'];

export default function PropertyFilters({
  query,
  setQuery,
  category,
  setCategory,
  status,
  setStatus,
  beds,
  setBeds,
  baths,
  setBaths,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  displayedCount,
  filteredCount,
  onClearAll
}) {
  const activeFilters = useMemo(
    () =>
      [
        query && { label: `Search: "${query}"`, clear: () => setQuery('') },
        category !== 'All' && { label: category, clear: () => setCategory('All') },
        status !== 'All' && { label: status, clear: () => setStatus('All') },
        beds !== 'Any' && { label: `${beds}+ Beds`, clear: () => setBeds('Any') },
        baths !== 'Any' && { label: `${baths}+ Baths`, clear: () => setBaths('Any') },
        priceRange !== 'All' && { label: `Price: ${priceRange}`, clear: () => setPriceRange('All') }
      ].filter(Boolean),
    [query, category, status, beds, baths, priceRange, setQuery, setCategory, setStatus, setBeds, setBaths, setPriceRange]
  );

  return (
    <>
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
              <Search size={15} className="text-sage absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label htmlFor="prop-cat" className="block text-[0.68rem] tracking-[0.15em] uppercase text-sage mb-1.5">
              Property Type
            </label>
            <select id="prop-cat" className="editorial-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>{item === 'All' ? 'All Types' : item}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prop-price" className="block text-[0.68rem] tracking-[0.15em] uppercase text-sage mb-1.5">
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
            <label htmlFor="prop-beds" className="block text-[0.68rem] tracking-[0.15em] uppercase text-sage mb-1.5">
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
            <label htmlFor="prop-baths" className="block text-[0.68rem] tracking-[0.15em] uppercase text-sage mb-1.5">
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
            <label htmlFor="prop-status" className="block text-[0.68rem] tracking-[0.15em] uppercase text-sage mb-1.5">
              Status
            </label>
            <select id="prop-status" className="editorial-select" value={status} onChange={(e) => setStatus(e.target.value)}>
              {STATUSES.map((item) => (
                <option key={item} value={item}>{item === 'All' ? 'All Statuses' : item}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="border-t border-charcoal/10 mt-4 pt-4 flex flex-wrap justify-between items-center gap-3.5">
          <div className="text-[0.84rem] text-sage">
            Showing <strong>{displayedCount}</strong> of <strong>{filteredCount}</strong> residences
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
                className={`px-3 py-2 ${viewMode === 'grid' ? 'bg-olive text-ivory' : 'bg-transparent text-charcoal'}`}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                aria-label="List view"
                onClick={() => setViewMode('list')}
                className={`px-3 py-2 ${viewMode === 'list' ? 'bg-olive text-ivory' : 'bg-transparent text-charcoal'}`}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2.5 mb-7">
          {activeFilters.map((filter) => (
            <button key={filter.label} type="button" onClick={filter.clear} className="status-pill cursor-pointer">
              <span>{filter.label}</span>
              <span>×</span>
            </button>
          ))}
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.12em] uppercase text-olive ml-1.5"
          >
            <RotateCcw size={13} />
            <span>Clear All</span>
          </button>
        </div>
      )}
    </>
  );
}
