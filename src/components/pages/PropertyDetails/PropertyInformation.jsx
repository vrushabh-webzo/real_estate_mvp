import { Bath, BedDouble, CheckCircle2, Compass, MapPin } from 'lucide-react';

export default function PropertyInformation({ property, activeFloorIndex, onSelectFloor }) {
  const activeFloor = property.floorPlans?.[activeFloorIndex];

  return (
    <div className="grid gap-12">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-alabaster border border-charcoal/10">
        <div>
          <div className="text-[0.68rem] tracking-[0.16em] uppercase text-sage">Bedrooms</div>
          <div className="font-serif text-[1.6rem] flex items-center gap-2">
            <BedDouble size={18} className="text-olive" /> {property.bedrooms}
          </div>
        </div>
        <div>
          <div className="text-[0.68rem] tracking-[0.16em] uppercase text-sage">Bathrooms</div>
          <div className="font-serif text-[1.6rem] flex items-center gap-2">
            <Bath size={18} className="text-olive" /> {property.bathrooms}
          </div>
        </div>
        <div>
          <div className="text-[0.68rem] tracking-[0.16em] uppercase text-sage">Interior Area</div>
          <div className="font-serif text-[1.6rem]">{property.areaFormatted}</div>
        </div>
        <div>
          <div className="text-[0.68rem] tracking-[0.16em] uppercase text-sage">Architect</div>
          <div className="font-serif text-[1.25rem]">{property.architect}</div>
        </div>
      </div>

      <div>
        <div className="eyebrow eyebrow-olive mb-3">Architectural Narrative</div>
        <p className="text-[1.05rem] leading-[1.85] text-charcoal">{property.description}</p>
      </div>

      <div>
        <div className="eyebrow eyebrow-olive mb-3.5">Signature Amenities</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {property.amenities.map((amenity) => (
            <div key={amenity} className="px-4 py-3.5 bg-alabaster border border-charcoal/10 flex items-center gap-2.5 text-[0.9rem]">
              <CheckCircle2 size={16} className="text-olive shrink-0" />
              <span>{amenity}</span>
            </div>
          ))}
        </div>
      </div>

      {property.floorPlans && (
        <div>
          <div className="eyebrow eyebrow-olive mb-3.5">Spatial Floor Plans</div>
          <div className="flex flex-wrap gap-2.5 mb-4">
            {property.floorPlans.map((floor, index) => (
              <button
                key={floor.level}
                type="button"
                onClick={() => onSelectFloor(index)}
                className={`${activeFloorIndex === index ? 'btn-primary' : 'btn-outline'} !px-4 !py-2.5 !text-[0.72rem]`}
              >
                {floor.level}
              </button>
            ))}
          </div>

          {activeFloor && (
            <div className="p-6 bg-stone border border-charcoal/10">
              <div className="flex justify-between mb-3.5 pb-3 border-b border-charcoal/10">
                <strong className="font-serif text-[1.35rem]">{activeFloor.level}</strong>
                <span className="text-olive font-semibold">{activeFloor.area}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {activeFloor.rooms.map((room) => (
                  <span key={room} className="status-pill">{room}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div>
        <div className="eyebrow eyebrow-olive mb-3.5">Geographic Orientation</div>
        <div className="p-7 bg-obsidian text-ivory flex flex-wrap justify-between items-center gap-5">
          <div>
            <div className="flex items-center gap-2 text-champagne mb-1.5">
              <MapPin size={16} />
              <span className="text-xs tracking-[0.16em] uppercase">{property.location}</span>
            </div>
            <div className="font-serif text-2xl">{property.coordinates}</div>
            <p className="text-[0.85rem] text-ivory/70 mt-1.5">
              Lot / Footprint: {property.lotSize} · Completed {property.yearBuilt}
            </p>
          </div>
          <div className="flex items-center gap-2.5 text-champagne">
            <Compass size={28} />
            <span className="text-[0.74rem] tracking-[0.14em] uppercase">Solar &amp; Horizon Aligned</span>
          </div>
        </div>
      </div>
    </div>
  );
}
