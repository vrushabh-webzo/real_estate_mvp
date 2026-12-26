import {
  Eye,
  Layers,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sun,
  Tag,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { LIGHTING_MOODS, TOUR_ROOMS } from '../../../data/virtualTour';

export default function VirtualTourControls({
  activeRoomId,
  lightingMood,
  setLightingMood,
  showLabels,
  setShowLabels,
  showHotspots,
  setShowHotspots,
  activeHotspot,
  onClearHotspot,
  showFloorPlan,
  setShowFloorPlan,
  isFullscreen,
  onZoom,
  onResetCamera,
  onToggleFullscreen,
  onSelectRoom
}) {
  const buttonBase =
    'w-9 h-9 border border-ivory/20 inline-flex items-center justify-center transition-colors';

  return (
    <>
      <div className="absolute top-4 right-4 flex flex-wrap gap-2 justify-end">
        <button type="button" title="Zoom In" onClick={() => onZoom(0.82)} className={`${buttonBase} bg-obsidian/85 text-ivory hover:border-champagne`}>
          <ZoomIn size={15} />
        </button>
        <button type="button" title="Zoom Out" onClick={() => onZoom(1.22)} className={`${buttonBase} bg-obsidian/85 text-ivory hover:border-champagne`}>
          <ZoomOut size={15} />
        </button>
        <button type="button" title="Reset Camera" onClick={onResetCamera} className={`${buttonBase} bg-obsidian/85 text-ivory hover:border-champagne`}>
          <RotateCcw size={15} />
        </button>
        <button
          type="button"
          title="Toggle Room Labels"
          onClick={() => setShowLabels((value) => !value)}
          className={`${buttonBase} ${showLabels ? 'bg-champagne text-obsidian' : 'bg-obsidian/85 text-ivory'}`}
        >
          <Tag size={15} />
        </button>
        <button
          type="button"
          title="Toggle Architectural Hotspots"
          onClick={() => setShowHotspots((value) => !value)}
          className={`${buttonBase} ${showHotspots ? 'bg-champagne text-obsidian' : 'bg-obsidian/85 text-ivory'}`}
        >
          <Eye size={15} />
        </button>
        <button
          type="button"
          title="Toggle Floor Plan"
          onClick={() => setShowFloorPlan((value) => !value)}
          className={`${buttonBase} ${showFloorPlan ? 'bg-champagne text-obsidian' : 'bg-obsidian/85 text-ivory'}`}
        >
          <Layers size={15} />
        </button>
        <button type="button" title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'} onClick={onToggleFullscreen} className={`${buttonBase} bg-obsidian/85 text-ivory hover:border-champagne`}>
          {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>
      </div>

      {activeHotspot && (
        <div className="absolute bottom-20 right-4 w-[min(320px,calc(100%-32px))] bg-alabaster/95 text-charcoal border border-charcoal/15 p-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[0.65rem] tracking-[0.16em] uppercase text-olive font-bold">
              Material Specification
            </span>
            <button type="button" onClick={onClearHotspot} className="text-base" aria-label="Close material details">
              ×
            </button>
          </div>
          <div className="font-serif text-xl mb-1">{activeHotspot.title}</div>
          <div className="text-xs text-champagne font-semibold mb-1.5">{activeHotspot.spec}</div>
          <p className="text-[0.82rem] text-sage leading-relaxed">{activeHotspot.detail}</p>
        </div>
      )}

      {showFloorPlan && (
        <div className="absolute bottom-20 left-4 w-[min(360px,calc(100%-32px))] bg-obsidian/95 border border-champagne/45 p-4">
          <div className="flex justify-between mb-3">
            <span className="text-[0.68rem] tracking-[0.16em] uppercase text-champagne">
              Schematic Floor Plan · Click Zone
            </span>
            <button type="button" onClick={() => setShowFloorPlan(false)} aria-label="Close floor plan">×</button>
          </div>
          <svg viewBox="0 0 320 220" className="w-full h-auto block">
            <rect x="10" y="10" width="300" height="200" fill="#1E2823" stroke="#B89B6E" strokeWidth="1" />
            <g onClick={() => onSelectRoom('kitchen')} className="cursor-pointer">
              <rect x="16" y="16" width="90" height="124" fill={activeRoomId === 'kitchen' ? '#354A3B' : '#26332D'} stroke="rgba(245,242,234,0.25)" />
              <text x="61" y="82" fill="#F5F2EA" fontSize="9" textAnchor="middle">KITCHEN</text>
            </g>
            <g onClick={() => onSelectRoom('living-room')} className="cursor-pointer">
              <rect x="106" y="16" width="104" height="124" fill={activeRoomId === 'living-room' ? '#354A3B' : '#26332D'} stroke="rgba(245,242,234,0.25)" />
              <text x="158" y="82" fill="#F5F2EA" fontSize="9" textAnchor="middle">LIVING SALON</text>
            </g>
            <g onClick={() => onSelectRoom('bedroom')} className="cursor-pointer">
              <rect x="210" y="16" width="94" height="68" fill={activeRoomId === 'bedroom' ? '#354A3B' : '#26332D'} stroke="rgba(245,242,234,0.25)" />
              <text x="257" y="54" fill="#F5F2EA" fontSize="9" textAnchor="middle">BEDROOM</text>
            </g>
            <g onClick={() => onSelectRoom('bathroom')} className="cursor-pointer">
              <rect x="210" y="84" width="94" height="56" fill={activeRoomId === 'bathroom' ? '#354A3B' : '#26332D'} stroke="rgba(245,242,234,0.25)" />
              <text x="257" y="116" fill="#F5F2EA" fontSize="9" textAnchor="middle">BATH</text>
            </g>
            <g onClick={() => onSelectRoom('balcony')} className="cursor-pointer">
              <rect x="16" y="140" width="288" height="64" fill={activeRoomId === 'balcony' ? '#354A3B' : '#202B26'} stroke="rgba(245,242,234,0.25)" />
              <text x="160" y="176" fill="#B89B6E" fontSize="9" textAnchor="middle">CANTILEVERED SKY BALCONY</text>
            </g>
          </svg>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 bg-obsidian/90 backdrop-blur-md border-t border-ivory/15 px-4 py-3 flex flex-wrap justify-between items-center gap-3">
        <div className="flex flex-wrap gap-1.5">
          {TOUR_ROOMS.map((room) => (
            <button
              key={room.id}
              type="button"
              onClick={() => onSelectRoom(room.id)}
              className={`px-3.5 py-2 text-[0.7rem] font-semibold tracking-[0.12em] uppercase border border-ivory/20 transition-colors ${
                activeRoomId === room.id ? 'bg-champagne text-obsidian' : 'bg-transparent text-ivory hover:border-champagne'
              }`}
            >
              {room.shortLabel}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Sun size={14} className="text-champagne" />
          {Object.values(LIGHTING_MOODS).map((mood) => (
            <button
              key={mood.id}
              type="button"
              onClick={() => setLightingMood(mood.id)}
              className={`px-2.5 py-1.5 text-[0.68rem] tracking-[0.1em] uppercase border border-ivory/20 transition-colors ${
                lightingMood === mood.id ? 'bg-olive text-ivory' : 'bg-transparent text-ivory'
              }`}
            >
              {mood.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
