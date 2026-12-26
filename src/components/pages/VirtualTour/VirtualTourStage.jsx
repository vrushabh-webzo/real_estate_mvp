import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import VirtualTourControls from './VirtualTourControls';

const ApartmentScene = lazy(() => import('../../3d/ApartmentScene'));

export default function VirtualTourStage({
  viewerContainerRef,
  controlsRef,
  isFullscreen,
  webglSupported,
  activeRoom,
  activeRoomId,
  lightingMood,
  setLightingMood,
  showLabels,
  setShowLabels,
  showHotspots,
  setShowHotspots,
  activeHotspot,
  setActiveHotspot,
  showFloorPlan,
  setShowFloorPlan,
  customModelUrl,
  transitionTrigger,
  onSelectRoom,
  onZoom,
  onResetCamera,
  onToggleFullscreen
}) {
  return (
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
            <h2 className="display-sub mb-2.5">WebGL 3D Context Unavailable</h2>
            <p className="max-w-[460px] text-ivory/75 mb-5">
              Your current browser or device does not have hardware WebGL enabled. You can still
              inspect the architectural floor plan and high-resolution residence dossier.
            </p>
            <button type="button" className="btn-champagne" onClick={() => setShowFloorPlan(true)}>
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
              onSelectRoom={onSelectRoom}
              customModelUrl={customModelUrl}
              transitionTrigger={transitionTrigger}
              controlsRef={controlsRef}
            />
          </Suspense>
        )}

        <div className="absolute top-4 left-4 max-w-[320px] bg-obsidian/85 backdrop-blur-md border border-ivory/15 px-4 py-3.5 pointer-events-none shadow-xl">
          <div className="flex items-center gap-2 text-[0.65rem] tracking-[0.18em] uppercase text-champagne">
            <span className="w-1.5 h-1.5 rounded-full bg-champagne animate-pulse" />
            <span>{activeRoom.floorArea} · Ceiling {activeRoom.ceilingHeight}</span>
          </div>
          <div className="font-serif text-[1.35rem] my-1">{activeRoom.label}</div>
          <p className="text-[0.78rem] text-ivory/80 leading-relaxed">{activeRoom.description}</p>
        </div>

        <VirtualTourControls
          activeRoomId={activeRoomId}
          lightingMood={lightingMood}
          setLightingMood={setLightingMood}
          showLabels={showLabels}
          setShowLabels={setShowLabels}
          showHotspots={showHotspots}
          setShowHotspots={setShowHotspots}
          activeHotspot={activeHotspot}
          onClearHotspot={() => setActiveHotspot(null)}
          showFloorPlan={showFloorPlan}
          setShowFloorPlan={setShowFloorPlan}
          isFullscreen={isFullscreen}
          onZoom={onZoom}
          onResetCamera={onResetCamera}
          onToggleFullscreen={onToggleFullscreen}
          onSelectRoom={onSelectRoom}
        />
      </div>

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
  );
}
