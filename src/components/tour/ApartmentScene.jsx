import SceneLoader from './scene/SceneLoader';
import { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { LIGHTING_MOODS } from '../../data/virtualTour';
import CameraRig from './scene/CameraRig';
import ArchitecturalApartment from './scene/ArchitecturalApartment';

/* Procedural PBR Canvas Textures (Zero External Assets Required) */

function CustomGLBModel({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} position={[0, 0, 0]} />;
}

/* Procedural Architectural Apartment Model */

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function ApartmentScene({
  activeRoom,
  lightingMood,
  showLabels,
  showHotspots,
  activeHotspot,
  onSelectHotspot,
  onSelectRoom,
  customModelUrl,
  transitionTrigger,
  controlsRef
}) {
  const mood = LIGHTING_MOODS[lightingMood] || LIGHTING_MOODS.daylight;
  const isEvening = lightingMood === 'evening' || lightingMood === 'sunset';

  return (
    <SceneErrorBoundary
      fallback={
        <div className="h-full flex flex-col items-center justify-center p-8 text-center text-ivory">
          <p className="font-serif text-[1.6rem] mb-2">
            Unable to Load Custom 3D Asset
          </p>
          <p className="text-ivory/70 text-[0.9rem]">
            Please verify the .glb or .gltf file is valid and try again.
          </p>
        </div>
      }
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: isEvening ? 1.12 : 1.18
        }}
        camera={{ position: activeRoom.position, fov: 46, near: 0.1, far: 120 }}
        className="w-full h-full"
        style={{ background: mood.bg }}
      >
        <color attach="background" args={[mood.bg]} />
        <fog attach="fog" args={[mood.bg, 18, 42]} />
        <ambientLight intensity={mood.ambientIntensity * 0.75} />
        <directionalLight
          castShadow
          position={mood.sunPosition}
          intensity={mood.sunIntensity}
          color={mood.sunColor}
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0004}
        />
        <directionalLight
          position={[-10, 8, -8]}
          intensity={mood.fillIntensity}
          color={mood.fillColor}
        />

        {/* Procedural Studio Environment for Realistic PBR Reflections */}
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={isEvening ? 1.1 : 2.2}
            color={mood.sunColor}
            scale={[16, 6, 1]}
            position={[0, 8, 4]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#DCE6EC"
            scale={[12, 8, 1]}
            position={[-10, 3, 0]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={0.9}
            color="#E8D7BC"
            scale={[14, 4, 1]}
            position={[0, 2, -10]}
          />
        </Environment>

        <CameraRig
          activeRoom={activeRoom}
          controlsRef={controlsRef}
          transitionTrigger={transitionTrigger}
        />

        <Suspense fallback={<SceneLoader />}>
          {customModelUrl ? (
            <CustomGLBModel url={customModelUrl} />
          ) : (
            <ArchitecturalApartment
              showLabels={showLabels}
              showHotspots={showHotspots}
              activeHotspot={activeHotspot}
              onSelectHotspot={onSelectHotspot}
              onSelectRoom={onSelectRoom}
              isEvening={isEvening}
            />
          )}
          <ContactShadows
            position={[0, -0.02, 0]}
            opacity={0.42}
            scale={28}
            blur={2.0}
            far={8}
          />
        </Suspense>

        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.07}
          minDistance={2.5}
          maxDistance={26}
          maxPolarAngle={Math.PI / 2 - 0.04}
        />
      </Canvas>
    </SceneErrorBoundary>
  );
}
