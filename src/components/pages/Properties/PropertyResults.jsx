import PropertyCard from '../../property/PropertyCard';

export default function PropertyResults({
  properties,
  viewMode,
  onOpenInquiry,
  visibleCount,
  totalCount,
  onLoadMore,
  onClearFilters
}) {
  return (
    <>
      {properties.length === 0 ? (
        <div className="py-16 px-6 text-center bg-alabaster border border-charcoal/10">
          <h3 className="display-sub mb-2.5">
            No Residences Match Your Criteria
          </h3>
          <p className="text-sage mb-6">
            Adjust your architectural filters or clear them to view the full collection.
          </p>
          <button type="button" className="btn-primary" onClick={onClearFilters}>
            Reset Filters
          </button>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-11' : 'grid gap-7'}>
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              view={viewMode}
              onOpenInquiry={onOpenInquiry}
            />
          ))}
        </div>
      )}

      {visibleCount < totalCount && (
        <div className="text-center mt-12">
          <button type="button" className="btn-outline" onClick={onLoadMore}>
            Load More Residences ({totalCount - visibleCount} Remaining)
          </button>
        </div>
      )}
    </>
  );
}
