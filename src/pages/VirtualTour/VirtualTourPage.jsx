import { useEffect, useRef, useState } from 'react';
import { TOUR_ROOMS } from '../../data/virtualTour';
import PageTransition from '../../components/common/PageTransition';
import VirtualTourHeader from '../../components/pages/VirtualTour/VirtualTourHeader';
import VirtualTourStage from '../../components/pages/VirtualTour/VirtualTourStage';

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

  return (
    <PageTransition>
      <div className="bg-obsidian text-ivory min-h-screen pt-24">
        <VirtualTourHeader
          fileInputRef={fileInputRef}
          onFileUpload={handleFileUpload}
          customModelName={customModelName}
          hasCustomModel={Boolean(customModelUrl)}
          onRestoreResidence={clearCustomModel}
          onOpenInquiry={onOpenInquiry}
        />

        <VirtualTourStage
          viewerContainerRef={viewerContainerRef}
          controlsRef={controlsRef}
          isFullscreen={isFullscreen}
          webglSupported={webglSupported}
          activeRoom={activeRoom}
          activeRoomId={activeRoomId}
          lightingMood={lightingMood}
          setLightingMood={setLightingMood}
          showLabels={showLabels}
          setShowLabels={setShowLabels}
          showHotspots={showHotspots}
          setShowHotspots={setShowHotspots}
          activeHotspot={activeHotspot}
          setActiveHotspot={setActiveHotspot}
          showFloorPlan={showFloorPlan}
          setShowFloorPlan={setShowFloorPlan}
          customModelUrl={customModelUrl}
          transitionTrigger={transitionTrigger}
          onSelectRoom={handleSelectRoom}
          onZoom={handleZoom}
          onResetCamera={handleResetCamera}
          onToggleFullscreen={toggleFullscreen}
        />
      </div>
    </PageTransition>
  );
}
