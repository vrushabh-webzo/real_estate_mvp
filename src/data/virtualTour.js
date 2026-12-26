export const TOUR_ROOMS = [
  {
    id: 'overview',
    label: 'Residence Overview',
    shortLabel: 'Overview',
    floorArea: '7,850 sq ft',
    ceilingHeight: '14 ft',
    position: [13.5, 9.5, 14.5],
    target: [0, 1.2, 0],
    description:
      'Complete architectural volume of The Aurelia Sky Residence—organizing living salon, culinary pavilion, primary suite, spa bath, and cantilevered sky balcony around a central travertine core.'
  },
  {
    id: 'living-room',
    label: 'Great Living Salon',
    shortLabel: 'Living Room',
    floorArea: '2,150 sq ft',
    ceilingHeight: '14.5 ft',
    position: [4.2, 2.35, 5.8],
    target: [-1.2, 1.1, -1.8],
    description:
      'Monolithic honed Roman travertine hearth wall, fluted white oak acoustic paneling, and curved Belgian bouclé seating oriented toward floor-to-ceiling low-iron glazing.'
  },
  {
    id: 'kitchen',
    label: 'Travertine Kitchen Pavilion',
    shortLabel: 'Kitchen',
    floorArea: '1,120 sq ft',
    ceilingHeight: '12 ft',
    position: [-1.6, 2.15, 4.9],
    target: [-4.4, 1.0, -1.5],
    description:
      'Sculptural cantilevered travertine island with integrated induction monolith, smoked oak cabinetry, and brushed bronze architectural fixtures.'
  },
  {
    id: 'bedroom',
    label: 'Primary Bedroom Suite',
    shortLabel: 'Bedrooms',
    floorArea: '1,480 sq ft',
    ceilingHeight: '12 ft',
    position: [5.8, 2.1, -0.4],
    target: [4.6, 0.9, -3.2],
    description:
      'Quiet eastern wing featuring recessed cove lighting, bespoke walnut headboard wall, acoustic drapery, and direct terrace access.'
  },
  {
    id: 'bathroom',
    label: 'Thermal Limestone Bath',
    shortLabel: 'Bathrooms',
    floorArea: '640 sq ft',
    ceilingHeight: '11 ft',
    position: [6.4, 2.0, 4.1],
    target: [4.8, 0.85, 2.5],
    description:
      'Carved monolithic soaking vessel, dual travertine vanities, and walk-in rain sanctuary bathed in diffused natural light.'
  },
  {
    id: 'balcony',
    label: 'Cantilevered Sky Balcony',
    shortLabel: 'Balcony',
    floorArea: '1,200 sq ft',
    ceilingHeight: 'Open Sky',
    position: [-5.5, 2.4, 7.6],
    target: [0, 0.8, 5.2],
    description:
      'Planted travertine loggia with frameless laminated glass balustrade, sunken reflecting basin, and panoramic sunset orientation.'
  }
];

export const TOUR_HOTSPOTS = [
  {
    id: 'hs-hearth',
    roomId: 'living-room',
    position: [-1.2, 1.35, -3.2],
    title: 'Roman Travertine Hearth',
    spec: 'Honed Vein-Cut Limestone · 4.4m Monolith',
    detail: 'Hand-selected from Tivoli quarries with concealed linear ethanol flame.'
  },
  {
    id: 'hs-island',
    roomId: 'kitchen',
    position: [-4.4, 1.15, -1.2],
    title: 'Cantilevered Culinary Island',
    spec: 'Book-Matched Travertine · Brushed Bronze',
    detail: 'Custom-milled stone block with concealed downdraft ventilation and wine column.'
  },
  {
    id: 'hs-bed',
    roomId: 'bedroom',
    position: [4.6, 1.1, -3.0],
    title: 'Acoustic Walnut Sanctuary',
    spec: 'NRC 0.85 Fluted Timber · Circadian Cove',
    detail: 'Engineered for museum-grade quietude with automated blackout linen drapery.'
  },
  {
    id: 'hs-bath',
    roomId: 'bathroom',
    position: [4.8, 0.95, 2.5],
    title: 'Carved Limestone Soaking Vessel',
    spec: 'Single-Block Basalt & Travertine',
    detail: 'Heated stone backrest with chromotherapy ambient illumination.'
  },
  {
    id: 'hs-balcony',
    roomId: 'balcony',
    position: [0.5, 0.9, 5.6],
    title: 'Reflecting Loggia & Olive Planter',
    spec: 'Frameless Low-Iron Glass · Basalt Pool',
    detail: '1,200 sq ft cantilevered outdoor salon with integrated architectural planters.'
  }
];

export const LIGHTING_MOODS = {
  daylight: {
    id: 'daylight',
    label: 'Morning Daylight',
    bg: '#ECE7DC',
    ambientIntensity: 0.9,
    sunColor: '#FFF7EA',
    sunIntensity: 1.65,
    sunPosition: [12, 18, 10],
    fillColor: '#D6E0DA',
    fillIntensity: 0.55
  },
  golden: {
    id: 'golden',
    label: 'Golden Hour',
    bg: '#1E2420',
    ambientIntensity: 0.55,
    sunColor: '#F3B87A',
    sunIntensity: 2.1,
    sunPosition: [-14, 7, 11],
    fillColor: '#8E9B90',
    fillIntensity: 0.4
  },
  twilight: {
    id: 'twilight',
    label: 'Architectural Twilight',
    bg: '#141B18',
    ambientIntensity: 0.42,
    sunColor: '#B89B6E',
    sunIntensity: 1.2,
    sunPosition: [8, 12, -10],
    fillColor: '#6C7D76',
    fillIntensity: 0.45
  }
};
