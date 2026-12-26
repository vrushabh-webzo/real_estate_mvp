import { Mail, MapPin, Phone } from 'lucide-react';

const OFFICES = [
  {
    city: 'New York · Tribeca',
    address: '418 Greenwich Street, Penthouse Atelier, NY 10013',
    phone: '+1 (212) 555-0194',
    email: 'tribeca@aurelia-estates.example'
  },
  {
    city: 'Milan · Brera',
    address: 'Via Solferino 18, 20121 Milano MI, Italy',
    phone: '+39 02 5550 1842',
    email: 'milano@aurelia-estates.example'
  },
  {
    city: 'Big Sur · Coastline',
    address: 'Highway 1, Milepost 44 Private Pavilion, CA 93920',
    phone: '+1 (831) 555-0148',
    email: 'bigsur@aurelia-estates.example'
  }
];

export default function OfficeDirectory() {
  return (
    <div className="grid gap-5">
      {OFFICES.map((office) => (
        <div key={office.city} className="p-6 bg-stone border border-charcoal/10">
          <h3 className="font-serif text-2xl mb-2">
            {office.city}
          </h3>
          <div className="grid gap-2 text-[0.88rem] text-sage">
            <span className="flex items-center gap-2">
              <MapPin size={15} className="text-olive shrink-0" /> {office.address}
            </span>
            <span className="flex items-center gap-2">
              <Phone size={15} className="text-olive shrink-0" /> {office.phone}
            </span>
            <span className="flex items-center gap-2">
              <Mail size={15} className="text-olive shrink-0" /> {office.email}
            </span>
          </div>
        </div>
      ))}

      <div className="p-6 bg-obsidian text-ivory">
        <div className="eyebrow mb-2">
          Global Coordinates
        </div>
        <div className="font-serif text-[1.35rem] mb-1.5">
          New York · Milan · Big Sur · Lake Como · Mallorca · Kyoto
        </div>
        <p className="text-[0.84rem] text-ivory/70">
          Private aviation &amp; helicopter transfers coordinated upon confirmed dossier
          appointment.
        </p>
      </div>
    </div>
  );
}
