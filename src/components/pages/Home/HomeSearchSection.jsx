import { Search } from 'lucide-react';

export default function HomeSearchSection({
  onSubmit,
  location,
  setLocation,
  category,
  setCategory,
  bedrooms,
  setBedrooms,
  price,
  setPrice
}) {
  return (
    <section className="py-[clamp(2.5rem,4vw,3.5rem)] bg-stone">
      <div className="container-editorial">
        <form
          onSubmit={onSubmit}
          className="bg-alabaster border border-charcoal/10 p-5 md:p-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end"
        >
          <div>
            <label htmlFor="home-search-loc" className="block text-[0.68rem] tracking-[0.16em] uppercase text-sage mb-2">
              Destination or Estate
            </label>
            <input
              id="home-search-loc"
              type="text"
              className="editorial-input"
              placeholder="Big Sur, Tribeca, Como..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="home-search-cat" className="block text-[0.68rem] tracking-[0.16em] uppercase text-sage mb-2">
              Typology
            </label>
            <select id="home-search-cat" className="editorial-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="All">All Typologies</option>
              <option value="Cliffside Villa">Cliffside Villa</option>
              <option value="Skyline Penthouse">Skyline Penthouse</option>
              <option value="Hotel Sanctuary">Hotel Sanctuary</option>
              <option value="Courtyard Estate">Courtyard Estate</option>
            </select>
          </div>

          <div>
            <label htmlFor="home-search-beds" className="block text-[0.68rem] tracking-[0.16em] uppercase text-sage mb-2">
              Bedrooms
            </label>
            <select id="home-search-beds" className="editorial-select" value={bedrooms} onChange={(e) => setBedrooms(e.target.value)}>
              <option value="Any">Any Bedrooms</option>
              <option value="3">3+ Bedrooms</option>
              <option value="4">4+ Bedrooms</option>
              <option value="5">5+ Bedrooms</option>
            </select>
          </div>

          <div>
            <label htmlFor="home-search-price" className="block text-[0.68rem] tracking-[0.16em] uppercase text-sage mb-2">
              Valuation
            </label>
            <select id="home-search-price" className="editorial-select" value={price} onChange={(e) => setPrice(e.target.value)}>
              <option value="All">All Valuations</option>
              <option value="under-18">Under $18M</option>
              <option value="18-25">$18M – $25M</option>
              <option value="over-25">$25M+</option>
            </select>
          </div>

          <button type="submit" className="btn-primary h-12">
            <Search size={15} />
            <span>Search Residences</span>
          </button>
        </form>
      </div>
    </section>
  );
}
