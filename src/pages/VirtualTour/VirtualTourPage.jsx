import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Compass,
  Eye,
  Layers,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sun,
  Tag,
  Upload,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { LIGHTING_MOODS, TOUR_ROOMS } from '../../data/virtualTour';
import PageTransition from '../../components/common/PageTransition';

const ApartmentScene = lazy(() => import('../../components/3d/ApartmentScene'));

export default function VirtualTourPage({ onOpenInquiry }) {
  const viewerContainerRef = useRef(null);
  const controlsRef = useRef(null);
  const fileInputRef = useRef(null);

  const [activeRoomId, setActiveRoomId] = useState('overview');
  const [lightingMood, setLightingMood] = useState('daylight');
  const [showLabels, setShowLabels] = useState(true);
  const [showHotspots, setShowHotspots] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [showFloorPlan, setShowFloorPlan] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [customModelUrl, setCustomModelUrl] = useState(null);
  const [customModelName, setCustomModelName] = useState('');
  const [transitionTrigger, setTransitionTrigger] = useState(0);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const activeRoom = TOUR_ROOMS.find((r) => r.id === activeRoomId) || TOUR_ROOMS[0];

  const handleSelectRoom = (roomId) => {
    setActiveRoomId(roomId);
    setActiveHotspot(null);
    setTransitionTrigger((n) => n + 1);
  };

  const handleResetCamera = () => {
    setTransitionTrigger((n) => n + 1);
  };

  const handleZoom = (factor) => {
    const controls = controlsRef.current;
    if (!controls) return;
    const camera = controls.object;
    const offset = camera.position.clone().sub(controls.target).multiplyScalar(factor);
    if (offset.length() >= 2.5 && offset.length() <= 26) {
      camera.position.copy(controls.target).add(offset);
      controls.update();
    }
  };

  const toggleFullscreen = async () => {
    if (!viewerContainerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await viewerContainerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customModelUrl) URL.revokeObjectURL(customModelUrl);
    const url = URL.createObjectURL(file);
    setCustomModelUrl(url);
    setCustomModelName(file.name);
    setActiveRoomId('overview');
    setTransitionTrigger((n) => n + 1);
  };

  const clearCustomModel = () => {
    if (customModelUrl) URL.revokeObjectURL(customModelUrl);
    setCustomModelUrl(null);
    setCustomModelName('');
  };

  const ctrlBtnBase =
    'w-9 h-9 border border-ivory/20 inline-flex items-center justify-center transition-colors';

  return (
    <PageTransition>
      <div className="bg-obsidian text-ivory min-h-screen pt-24">
        {/* Header Bar */}
        <div className="container-editorial pb-7">
          <div className="flex flex-wrap justify-between items-end gap-5">
            <div>
              <div className="eyebrow mb-2.5">
                Interactive 3D Spatial Studio · Three.js &amp; R3F
              </div>
              <h1 className="display-section text-[clamp(2rem,4vw,3.2rem)] text-balance">
                The Aurelia Sky Residence — 3D Tour
              </h1>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <input
                ref={fileInputRef}
                type="file"
                accept=".glb,.gltf"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-outline-light !px-4 !py-2.5 !text-[0.72rem]"
              >
                <Upload size={14} />
                <span>{customModelName ? `Loaded: ${customModelName}` : 'Load .GLB / .GLTF'}</span>
              </button>
              {customModelUrl && (
                <button
                  type="button"
                  onClick={clearCustomModel}
                  className="btn-outline-light !px-3.5 !py-2.5 !text-[0.72rem]"
                >
                  Restore Residence
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenInquiry(null)}
                className="btn-champagne !px-5 !py-2.5 !text-[0.72rem]"
              >
                <span>Guided Live Tour</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Main Interactive 3D Viewport */}
        <div className="container-editorial pb-12">
          <div
            ref={viewerContainerRef}
            className={`relative border border-ivory/20 bg-[#141B18] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.38)] ${
              isFullscreen ? 'h-screen' : 'h-[clamp(440px,68vh,720px)]'
            }`}
          >
            <div className="pointer-events-none absolute inset-0 z-[1] shadow-[inset_0_0_100px_rgba(0,0,0,0.34)]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-[1] bg-gradient-to-t from-obsidian/55 to-transparent" />
            {!webglSupported ? (
              <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                <h2 className="display-sub mb-2.5">
                  WebGL 3D Context Unavailable
                </h2>
                <p className="max-w-[460px] text-ivory/75 mb-5">
                  Your current browser or device does not have hardware WebGL enabled. You can still
                  inspect the architectural floor plan and high-resolution residence dossier.
                </p>
                <button
                  type="button"
                  className="btn-champagne"
                  onClick={() => setShowFloorPlan(true)}
                >
                  View Architectural Floor Plan
                </button>
              </div>
            ) : (
              <Suspense
                fallback={
                  <div className="h-full flex flex-col items-center justify-center gap-3">
                    <Compass size={30} className="text-champagne" />
                    <span className="text-xs tracking-[0.2em] uppercase">
                      Initializing 3D Architectural Twin...
                    </span>
                  </div>
                }
              >
                <ApartmentScene
                  activeRoom={activeRoom}
                  lightingMood={lightingMood}
                  showLabels={showLabels}
                  showHotspots={showHotspots}
                  activeHotspot={activeHotspot}
                  onSelectHotspot={setActiveHotspot}
                  onSelectRoom={handleSelectRoom}
                  customModelUrl={customModelUrl}
                  transitionTrigger={transitionTrigger}
                  controlsRef={controlsRef}
                />
              </Suspense>
            )}

            {/* Top-Left Room Telemetry Overlay */}
            <div className="absolute top-4 left-4 max-w-[320px] bg-obsidian/85 backdrop-blur-md border border-ivory/15 px-4 py-3.5 pointer-events-none shadow-xl">
              <div className="flex items-center gap-2 text-[0.65rem] tracking-[0.18em] uppercase text-champagne">
                <span className="w-1.5 h-1.5 rounded-full bg-champagne animate-pulse" />
                <span>{activeRoom.floorArea} · Ceiling {activeRoom.ceilingHeight}</span>
              </div>
              <div className="font-serif text-[1.35rem] my-1">
                {activeRoom.label}
              </div>
              <p className="text-[0.78rem] text-ivory/80 leading-relaxed">
                {activeRoom.description}
              </p>
            </div>

            {/* Top-Right Viewer Controls */}
            <div className="absolute top-4 right-4 flex flex-wrap gap-2 justify-end">
              <button
                type="button"
                title="Zoom In"
                onClick={() => handleZoom(0.82)}
                className={`${ctrlBtnBase} bg-obsidian/85 text-ivory hover:border-champagne`}
              >
                <ZoomIn size={15} />
              </button>
              <button
                type="button"
                title="Zoom Out"
                onClick={() => handleZoom(1.22)}
                className={`${ctrlBtnBase} bg-obsidian/85 text-ivory hover:border-champagne`}
              >
                <ZoomOut size={15} />
              </button>
              <button
                type="button"
                title="Reset Camera"
                onClick={handleResetCamera}
                className={`${ctrlBtnBase} bg-obsidian/85 text-ivory hover:border-champagne`}
              >
                <RotateCcw size={15} />
              </button>
              <button
                type="button"
                title="Toggle Room Labels"
                onClick={() => setShowLabels((v) => !v)}
                className={`${ctrlBtnBase} ${
                  showLabels ? 'bg-champagne text-obsidian' : 'bg-obsidian/85 text-ivory'
                }`}
              >
                <Tag size={15} />
              </button>
              <button
                type="button"
                title="Toggle Architectural Hotspots"
                onClick={() => setShowHotspots((v) => !v)}
                className={`${ctrlBtnBase} ${
                  showHotspots ? 'bg-champagne text-obsidian' : 'bg-obsidian/85 text-ivory'
                }`}
              >
                <Eye size={15} />
              </button>
              <button
                type="button"
                title="Toggle Floor Plan"
                onClick={() => setShowFloorPlan((v) => !v)}
                className={`${ctrlBtnBase} ${
                  showFloorPlan ? 'bg-champagne text-obsidian' : 'bg-obsidian/85 text-ivory'
                }`}
              >
                <Layers size={15} />
              </button>
              <button
                type="button"
                title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                onClick={toggleFullscreen}
                className={`${ctrlBtnBase} bg-obsidian/85 text-ivory hover:border-champagne`}
              >
                {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              </button>
            </div>

            {/* Active Hotspot Detail Card */}
            {activeHotspot && (
              <div className="absolute bottom-20 right-4 w-[min(320px,calc(100%-32px))] bg-alabaster/95 text-charcoal border border-charcoal/15 p-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[0.65rem] tracking-[0.16em] uppercase text-olive font-bold">
                    Material Specification
                  </span>
                  <button type="button" onClick={() => setActiveHotspot(null)} className="text-base">
                    ×
                  </button>
                </div>
                <div className="font-serif text-xl mb-1">
                  {activeHotspot.title}
                </div>
                <div className="text-xs text-champagne font-semibold mb-1.5">
                  {activeHotspot.spec}
                </div>
                <p className="text-[0.82rem] text-sage leading-relaxed">
                  {activeHotspot.detail}
                </p>
              </div>
            )}

            {/* Floor Plan Overlay */}
            {showFloorPlan && (
              <div className="absolute bottom-20 left-4 w-[min(360px,calc(100%-32px))] bg-obsidian/95 border border-champagne/45 p-4">
                <div className="flex justify-between mb-3">
                  <span className="text-[0.68rem] tracking-[0.16em] uppercase text-champagne">
                    Schematic Floor Plan · Click Zone
                  </span>
                  <button type="button" onClick={() => setShowFloorPlan(false)}>×</button>
                </div>

                {/* Interactive Architectural SVG Floor Plan */}
                <svg viewBox="0 0 320 220" className="w-full h-auto block">
                  <rect x="10" y="10" width="300" height="200" fill="#1E2823" stroke="#B89B6E" strokeWidth="1" />
                  <g onClick={() => handleSelectRoom('kitchen')} className="cursor-pointer">
                    <rect x="16" y="16" width="90" height="124" fill={activeRoomId === 'kitchen' ? '#354A3B' : '#26332D'} stroke="rgba(245,242,234,0.25)" />
                    <text x="61" y="82" fill="#F5F2EA" fontSize="9" textAnchor="middle">KITCHEN</text>
                  </g>
                  <g onClick={() => handleSelectRoom('living-room')} className="cursor-pointer">
                    <rect x="106" y="16" width="104" height="124" fill={activeRoomId === 'living-room' ? '#354A3B' : '#26332D'} stroke="rgba(245,242,234,0.25)" />
                    <text x="158" y="82" fill="#F5F2EA" fontSize="9" textAnchor="middle">LIVING SALON</text>
                  </g>
                  <g onClick={() => handleSelectRoom('bedroom')} className="cursor-pointer">
                    <rect x="210" y="16" width="94" height="68" fill={activeRoomId === 'bedroom' ? '#354A3B' : '#26332D'} stroke="rgba(245,242,234,0.25)" />
                    <text x="257" y="54" fill="#F5F2EA" fontSize="9" textAnchor="middle">BEDROOM</text>
                  </g>
                  <g onClick={() => handleSelectRoom('bathroom')} className="cursor-pointer">
                    <rect x="210" y="84" width="94" height="56" fill={activeRoomId === 'bathroom' ? '#354A3B' : '#26332D'} stroke="rgba(245,242,234,0.25)" />
                    <text x="257" y="116" fill="#F5F2EA" fontSize="9" textAnchor="middle">BATH</text>
                  </g>
                  <g onClick={() => handleSelectRoom('balcony')} className="cursor-pointer">
                    <rect x="16" y="140" width="288" height="64" fill={activeRoomId === 'balcony' ? '#354A3B' : '#202B26'} stroke="rgba(245,242,234,0.25)" />
                    <text x="160" y="176" fill="#B89B6E" fontSize="9" textAnchor="middle">CANTILEVERED SKY BALCONY</text>
                  </g>
                </svg>
              </div>
            )}

            {/* Bottom Room Navigation & Lighting Bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-obsidian/90 backdrop-blur-md border-t border-ivory/15 px-4 py-3 flex flex-wrap justify-between items-center gap-3">
              <div className="flex flex-wrap gap-1.5">
                {TOUR_ROOMS.map((room) => (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => handleSelectRoom(room.id)}
                    className={`px-3.5 py-2 text-[0.7rem] font-semibold tracking-[0.12em] uppercase border border-ivory/20 transition-colors ${
                      activeRoomId === room.id
                        ? 'bg-champagne text-obsidian'
                        : 'bg-transparent text-ivory hover:border-champagne'
                    }`}
                  >
                    {room.shortLabel}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Sun size={14} className="text-champagne" />
                {Object.values(LIGHTING_MOODS).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setLightingMood(m.id)}
                    className={`px-2.5 py-1.5 text-[0.68rem] tracking-[0.1em] uppercase border border-ivory/20 transition-colors ${
                      lightingMood === m.id ? 'bg-olive text-ivory' : 'bg-transparent text-ivory'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Honest Architectural Note */}
          <div className="mt-4 flex flex-wrap justify-between items-center gap-4 text-[0.84rem] text-ivory/70">
            <span>
              Interactive procedural WebGL residence model (Orbit: Drag · Zoom: Scroll / Pinch ·
              Hotspots: Click +). Load any local .glb or .gltf file above.
            </span>
            <Link to="/properties/the-aurelia-sky-penthouse" className="text-champagne hover:underline">
              View Full Residence Dossier →
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
