const PRICE_RANGES = {
  'under-18': (price) => price < 18000000,
  '18-25': (price) => price >= 18000000 && price <= 25000000,
  'over-25': (price) => price > 25000000,
};

const SORTERS = {
  'price-desc': (a, b) => b.price - a.price,
  'price-asc': (a, b) => a.price - b.price,
  newest: (a, b) => b.yearBuilt - a.yearBuilt,
};

export function filterProperties(properties, { q, category, status, beds, baths, price, sort }) {
  const text = q.trim().toLowerCase();
  const list = properties.filter(
    (p) =>
      (!text || p.title.toLowerCase().includes(text) || p.location.toLowerCase().includes(text)) &&
      (category === 'All' || p.category === category) &&
      (status === 'All' || p.status === status) &&
      (beds === 'Any' || p.bedrooms >= Number(beds)) &&
      (baths === 'Any' || p.bathrooms >= Number(baths)) &&
      (!PRICE_RANGES[price] || PRICE_RANGES[price](p.price)),
  );
  return SORTERS[sort] ? list.sort(SORTERS[sort]) : list;
}
