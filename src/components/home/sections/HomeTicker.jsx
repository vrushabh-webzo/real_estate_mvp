

const TICKER_ITEMS = [
  'VILLA SOLSTICE · BIG SUR',
  'THE AURELIA SKY RESIDENCE · TRIBECA',
  'AMANAYA PAVILION SUITE · LAKE COMO',
  'CASA PALOMA · MALLORCA',
  'INTERACTIVE 3D SPATIAL TOURS'
];

export default function HomeTicker() {
  return (
    <div className="overflow-hidden border-y border-charcoal/10 bg-alabaster py-4" aria-hidden="true">
      <div className="flex w-max gap-12 animate-ticker">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => (
          <div
            key={index}
            className="inline-flex items-center gap-4 text-[0.72rem] font-semibold tracking-[0.22em] uppercase text-sage whitespace-nowrap"
          >
            <span className="text-champagne text-[0.65rem]">◆</span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
