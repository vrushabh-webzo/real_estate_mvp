import { Component, Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Html, Lightformer, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { LIGHTING_MOODS, TOUR_HOTSPOTS, TOUR_ROOMS } from '../../data/virtualTour';

/* Procedural PBR Canvas Textures (Zero External Assets Required) */
function useArchitecturalTextures() {
  return useMemo(() => {
    // 1. Wide-Plank White Oak Floor
    const oakCanvas = document.createElement('canvas');
    oakCanvas.width = 512;
    oakCanvas.height = 512;
    const octx = oakCanvas.getContext('2d');
    octx.fillStyle = '#9D7A56';
    octx.fillRect(0, 0, 512, 512);
    const plankCount = 8;
    const plankH = 512 / plankCount;
    for (let i = 0; i < plankCount; i++) {
      const y = i * plankH;
      const shade = (i % 3) * 6 - 6;
      octx.fillStyle = `rgb(${156 + shade}, ${120 + shade}, ${84 + shade})`;
      octx.fillRect(0, y + 1, 512, plankH - 2);
      // Subtle wood grain lines
      octx.strokeStyle = 'rgba(72, 48, 28, 0.14)';
      octx.lineWidth = 1;
      for (let g = 0; g < 14; g++) {
        const gy = y + 4 + (g / 14) * (plankH - 8);
        octx.beginPath();
        octx.moveTo(0, gy);
        octx.bezierCurveTo(170, gy + ((g % 2) * 3 - 1.5), 340, gy - ((g % 2) * 2), 512, gy);
        octx.stroke();
      }
      // Plank seam
      octx.fillStyle = 'rgba(48, 32, 18, 0.45)';
      octx.fillRect(0, y, 512, 1.5);
      const jointX = ((i * 193) % 400) + 50;
      octx.fillRect(jointX, y, 1.5, plankH);
    }
    const oakTex = new THREE.CanvasTexture(oakCanvas);
    oakTex.wrapS = THREE.RepeatWrapping;
    oakTex.wrapT = THREE.RepeatWrapping;
    oakTex.repeat.set(3, 3);
    oakTex.colorSpace = THREE.SRGBColorSpace;

    // 2. Honed Vein-Cut Roman Travertine
    const travCanvas = document.createElement('canvas');
    travCanvas.width = 512;
    travCanvas.height = 512;
    const tctx = travCanvas.getContext('2d');
    tctx.fillStyle = '#E2D9CA';
    tctx.fillRect(0, 0, 512, 512);
    for (let v = 0; v < 90; v++) {
      const y = (v / 90) * 512;
      const alpha = 0.04 + (v % 5) * 0.025;
      tctx.fillStyle = v % 2 === 0 ? `rgba(176, 162, 140, ${alpha})` : `rgba(248, 244, 236, ${alpha})`;
      tctx.fillRect(0, y, 512, 2 + (v % 4));
    }
    const travTex = new THREE.CanvasTexture(travCanvas);
    travTex.wrapS = THREE.RepeatWrapping;
    travTex.wrapT = THREE.RepeatWrapping;
    travTex.repeat.set(2, 2);
    travTex.colorSpace = THREE.SRGBColorSpace;

    // 3. Woven Bouclé Rug
    const rugCanvas = document.createElement('canvas');
    rugCanvas.width = 256;
    rugCanvas.height = 256;
    const rctx = rugCanvas.getContext('2d');
    rctx.fillStyle = '#EAE3D6';
    rctx.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 4) {
      for (let y = 0; y < 256; y += 4) {
        rctx.fillStyle = (x + y) % 8 === 0 ? 'rgba(180, 170, 154, 0.28)' : 'rgba(255, 253, 248, 0.25)';
        rctx.fillRect(x, y, 2, 2);
      }
    }
    const rugTex = new THREE.CanvasTexture(rugCanvas);
    rugTex.wrapS = THREE.RepeatWrapping;
    rugTex.wrapT = THREE.RepeatWrapping;
    rugTex.repeat.set(6, 6);
    rugTex.colorSpace = THREE.SRGBColorSpace;

    return { oakTex, travTex, rugTex };
  }, []);
}

/* Smooth Camera Rig for Room Transitions */
function CameraRig({ activeRoom, controlsRef, transitionTrigger }) {
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(...activeRoom.position));
  const desiredTarget = useRef(new THREE.Vector3(...activeRoom.target));
  const isTransitioning = useRef(true);

  useEffect(() => {
    desiredPos.current.set(...activeRoom.position);
    desiredTarget.current.set(...activeRoom.target);
    isTransitioning.current = true;
  }, [activeRoom, transitionTrigger]);

  useFrame((_, delta) => {
    if (!isTransitioning.current || !controlsRef.current) return;

    const step = 1 - Math.exp(-3.8 * delta);
    camera.position.lerp(desiredPos.current, step);
    controlsRef.current.target.lerp(desiredTarget.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.05 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.05
    ) {
      isTransitioning.current = false;
    }
  });

  return null;
}

/* Optional Custom GLB/GLTF Model */
function CustomGLBModel({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} position={[0, 0, 0]} />;
}

/* Procedural Architectural Apartment Model */
function ArchitecturalApartment({
  showLabels,
  showHotspots,
  activeHotspot,
  onSelectHotspot,
  onSelectRoom,
  isEvening
}) {
  const { oakTex, travTex, rugTex } = useArchitecturalTextures();
  const warmGlow = isEvening ? 1.8 : 0.75;

  return (
    <group>
      {/* Main Architectural Slab & Base */}
      <mesh position={[0, -0.18, 1.2]} receiveShadow>
        <boxGeometry args={[15.6, 0.36, 13.8]} />
        <meshStandardMaterial map={travTex} color="#CFC5B4" roughness={0.78} />
      </mesh>

      {/* Interior Wide-Plank White Oak Floor */}
      <mesh position={[0, 0.01, -0.3]} receiveShadow>
        <boxGeometry args={[14.4, 0.04, 9.2]} />
        <meshStandardMaterial map={oakTex} roughness={0.48} metalness={0.04} />
      </mesh>

      {/* Exterior Travertine Balcony Deck */}
      <mesh position={[0, 0.01, 6.1]} receiveShadow>
        <boxGeometry args={[14.4, 0.04, 3.4]} />
        <meshStandardMaterial map={travTex} color="#DDD4C5" roughness={0.68} />
      </mesh>

      {/* Basalt Reflecting Pool Basin & Realistic Water Surface */}
      <mesh position={[1.8, 0.02, 6.1]} receiveShadow>
        <boxGeometry args={[5.9, 0.04, 2.0]} />
        <meshStandardMaterial color="#1A262B" roughness={0.35} />
      </mesh>
      <mesh position={[1.8, 0.055, 6.1]}>
        <boxGeometry args={[5.76, 0.02, 1.86]} />
        <meshPhysicalMaterial
          color="#244754"
          roughness={0.04}
          metalness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.04}
          reflectivity={0.95}
          transparent
          opacity={0.86}
        />
      </mesh>

      {/* Frameless Glass Balcony Balustrade + Bronze Shoes */}
      <mesh position={[0, 0.06, 7.76]}>
        <boxGeometry args={[14.4, 0.08, 0.09]} />
        <meshStandardMaterial color="#3B352E" metalness={0.75} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.58, 7.76]}>
        <boxGeometry args={[14.4, 1.05, 0.04]} />
        <meshPhysicalMaterial
          color="#BBD4E0"
          transparent
          opacity={0.26}
          roughness={0.04}
          metalness={0.1}
          reflectivity={0.9}
        />
      </mesh>

      {/* North Exterior Travertine Wall */}
      <mesh position={[0, 1.85, -4.8]} castShadow receiveShadow>
        <boxGeometry args={[14.6, 3.7, 0.28]} />
        <meshStandardMaterial map={travTex} color="#E6DED1" roughness={0.68} />
      </mesh>

      {/* East Exterior Wall (Bedroom & Bath Wing) */}
      <mesh position={[7.25, 1.85, -0.3]} castShadow receiveShadow>
        <boxGeometry args={[0.28, 3.7, 9.2]} />
        <meshStandardMaterial map={travTex} color="#E6DED1" roughness={0.68} />
      </mesh>

      {/* West Glass Curtain Wall with Architectural Bronze Mullions */}
      <mesh position={[-7.2, 1.85, -0.3]}>
        <boxGeometry args={[0.04, 3.6, 9.0]} />
        <meshPhysicalMaterial
          color="#B4CCD9"
          transparent
          opacity={0.2}
          roughness={0.05}
          reflectivity={0.9}
        />
      </mesh>
      {[-4.6, -2.3, 0, 2.3, 4.1].map((zPos) => (
        <mesh key={zPos} position={[-7.2, 1.85, zPos]} castShadow>
          <boxGeometry args={[0.09, 3.65, 0.08]} />
          <meshStandardMaterial color="#2C2722" metalness={0.75} roughness={0.35} />
        </mesh>
      ))}

      {/* South Sliding Glass Mullions Opening to Balcony */}
      {[-7.1, -3.6, 0, 3.6, 7.1].map((xPos) => (
        <mesh key={xPos} position={[xPos, 1.85, 4.35]} castShadow>
          <boxGeometry args={[0.08, 3.65, 0.1]} />
          <meshStandardMaterial color="#2C2722" metalness={0.75} roughness={0.35} />
        </mesh>
      ))}

      {/* Partial Architectural Ceiling Soffit with Recessed Cove Light */}
      <mesh position={[0, 3.65, -4.3]} receiveShadow>
        <boxGeometry args={[14.4, 0.12, 1.0]} />
        <meshStandardMaterial color="#EFE9DF" roughness={0.85} />
      </mesh>
      <mesh position={[0, 3.58, -3.82]}>
        <boxGeometry args={[13.6, 0.04, 0.06]} />
        <meshStandardMaterial color="#FFE5B8" emissive="#FFCC80" emissiveIntensity={warmGlow} />
      </mesh>

      {/* Interior Partition: Living / Bedroom Divider */}
      <mesh position={[2.2, 1.8, -1.6]} castShadow receiveShadow>
        <boxGeometry args={[0.22, 3.6, 6.2]} />
        <meshStandardMaterial map={travTex} color="#DDD4C5" roughness={0.62} />
      </mesh>

      {/* Interior Partition: Bedroom / Bath Divider */}
      <mesh position={[4.7, 1.65, 1.0]} castShadow receiveShadow>
        <boxGeometry args={[4.8, 3.3, 0.2]} />
        <meshStandardMaterial map={travTex} color="#DDD4C5" roughness={0.62} />
      </mesh>

      {/* --- ZONE 1: GREAT LIVING SALON --- */}
      <group position={[-0.6, 0, -1.2]}>
        {/* Monolithic Hearth + Fluted Oak Overmantel */}
        <mesh position={[-0.6, 0.52, -2.95]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 1.04, 0.84]} />
          <meshStandardMaterial map={travTex} color="#D4C9B8" roughness={0.55} />
        </mesh>
        <mesh position={[-0.6, 2.35, -3.32]} castShadow receiveShadow>
          <boxGeometry args={[3.1, 2.45, 0.14]} />
          <meshStandardMaterial map={oakTex} color="#7B5E42" roughness={0.52} />
        </mesh>
        {/* Linear Flame + Warm Hearth Light */}
        <mesh position={[-0.6, 1.08, -2.95]}>
          <boxGeometry args={[1.9, 0.09, 0.14]} />
          <meshStandardMaterial color="#FFD699" emissive="#FF9633" emissiveIntensity={2.4} />
        </mesh>
        <pointLight position={[-0.6, 1.45, -2.5]} intensity={warmGlow * 1.1} distance={6} color="#FFB870" />

        {/* Woven Bouclé Area Rug */}
        <mesh position={[0, 0.035, 0.5]} receiveShadow>
          <boxGeometry args={[4.6, 0.03, 3.6]} />
          <meshStandardMaterial map={rugTex} roughness={0.94} />
        </mesh>

        {/* Sculptural Bouclé Sofa + Cushions */}
        <mesh position={[0, 0.24, 1.35]} castShadow receiveShadow>
          <boxGeometry args={[3.3, 0.42, 1.08]} />
          <meshStandardMaterial color="#F5F1E8" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.58, 1.78]} castShadow>
          <boxGeometry args={[3.3, 0.46, 0.24]} />
          <meshStandardMaterial color="#F5F1E8" roughness={0.9} />
        </mesh>
        {[-1.05, 0, 1.05].map((cx) => (
          <mesh key={cx} position={[cx, 0.54, 1.52]} rotation={[-0.2, 0, 0]} castShadow>
            <boxGeometry args={[0.72, 0.36, 0.14]} />
            <meshStandardMaterial color={cx === 0 ? '#C7B8A1' : '#EFEAE0'} roughness={0.88} />
          </mesh>
        ))}

        {/* Accent Lounge Chair */}
        <group position={[-2.15, 0, 0.2]} rotation={[0, 0.55, 0]}>
          <mesh position={[0, 0.24, 0]} castShadow>
            <boxGeometry args={[0.85, 0.42, 0.85]} />
            <meshStandardMaterial color="#D8CFC1" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.55, -0.34]} castShadow>
            <boxGeometry args={[0.85, 0.45, 0.18]} />
            <meshStandardMaterial color="#D8CFC1" roughness={0.85} />
          </mesh>
        </group>

        {/* Travertine Coffee Table + Art Vessel */}
        <mesh position={[0, 0.22, -0.1]} castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.36, 0.92]} />
          <meshStandardMaterial map={travTex} color="#D8CEBE" roughness={0.48} />
        </mesh>
        <mesh position={[0.32, 0.48, -0.05]} castShadow>
          <cylinderGeometry args={[0.1, 0.14, 0.22, 20]} />
          <meshStandardMaterial color="#354A3B" roughness={0.4} />
        </mesh>
        <mesh position={[-0.28, 0.43, -0.14]} castShadow>
          <boxGeometry args={[0.42, 0.06, 0.32]} />
          <meshStandardMaterial color="#202722" roughness={0.6} />
        </mesh>

        {/* Minimalist Brass Floor Lamp */}
        <mesh position={[2.0, 0.95, 1.5]} castShadow>
          <cylinderGeometry args={[0.02, 0.025, 1.85, 12]} />
          <meshStandardMaterial color="#B89B6E" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[2.0, 1.85, 1.5]}>
          <cylinderGeometry args={[0.18, 0.24, 0.28, 20]} />
          <meshStandardMaterial color="#F7F1E3" emissive="#FFD599" emissiveIntensity={warmGlow * 0.6} roughness={0.8} />
        </mesh>
      </group>

      {/* --- ZONE 2: TRAVERTINE KITCHEN PAVILION --- */}
      <group position={[-4.8, 0, -1.5]}>
        {/* Back Smoked Oak Cabinetry + Integrated Dark Glass Appliance Niche */}
        <mesh position={[0, 1.38, -2.85]} castShadow receiveShadow>
          <boxGeometry args={[3.9, 2.76, 0.68]} />
          <meshStandardMaterial map={oakTex} color="#4A3A2E" roughness={0.48} />
        </mesh>
        <mesh position={[0, 1.35, -2.5]}>
          <boxGeometry args={[1.4, 1.55, 0.04]} />
          <meshPhysicalMaterial color="#181C1E" roughness={0.12} metalness={0.5} reflectivity={0.8} />
        </mesh>

        {/* Cantilevered Travertine Island + Waterfall Edge */}
        <mesh position={[0.2, 0.48, -0.4]} castShadow receiveShadow>
          <boxGeometry args={[3.3, 0.92, 1.18]} />
          <meshStandardMaterial map={travTex} color="#E2D9C9" roughness={0.42} />
        </mesh>
        {/* Brushed Bronze Faucet */}
        <mesh position={[-0.75, 1.08, -0.4]} castShadow>
          <cylinderGeometry args={[0.022, 0.028, 0.28, 12]} />
          <meshStandardMaterial color="#B89B6E" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* 3 Minimalist Bar Stools */}
        {[-0.65, 0.2, 1.05].map((sx) => (
          <group key={sx} position={[sx, 0, 0.55]}>
            <mesh position={[0, 0.62, 0]} castShadow>
              <cylinderGeometry args={[0.2, 0.18, 0.08, 20]} />
              <meshStandardMaterial color="#EAE3D6" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.31, 0]} castShadow>
              <cylinderGeometry args={[0.03, 0.16, 0.62, 12]} />
              <meshStandardMaterial color="#3A2F27" roughness={0.5} />
            </mesh>
          </group>
        ))}

        {/* Linear Brushed Bronze Pendant + Warm Task Light */}
        <mesh position={[0.2, 2.52, -0.4]}>
          <boxGeometry args={[2.5, 0.055, 0.07]} />
          <meshStandardMaterial color="#B89B6E" metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh position={[0.2, 2.49, -0.4]}>
          <boxGeometry args={[2.4, 0.02, 0.04]} />
          <meshStandardMaterial color="#FFF0D4" emissive="#FFD18C" emissiveIntensity={warmGlow * 1.2} />
        </mesh>
        <pointLight position={[0.2, 2.3, -0.4]} intensity={warmGlow * 0.9} distance={5} color="#FFD699" />
      </group>

      {/* --- ZONE 3: PRIMARY BEDROOM SUITE --- */}
      <group position={[4.7, 0, -2.1]}>
        {/* Fluted Walnut Headboard + Warm Cove */}
        <mesh position={[0, 1.05, -2.4]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 2.1, 0.16]} />
          <meshStandardMaterial map={oakTex} color="#5C4433" roughness={0.5} />
        </mesh>
        <mesh position={[0, 2.11, -2.36]}>
          <boxGeometry args={[3.4, 0.04, 0.06]} />
          <meshStandardMaterial color="#FFE2B0" emissive="#FFC978" emissiveIntensity={warmGlow} />
        </mesh>
        <pointLight position={[0, 2.0, -1.8]} intensity={warmGlow * 0.75} distance={5} color="#FFD494" />

        {/* Platform Bed + Layered Linen Bedding & Pillows */}
        <mesh position={[0, 0.2, -1.25]} castShadow receiveShadow>
          <boxGeometry args={[2.25, 0.36, 2.35]} />
          <meshStandardMaterial color="#4A3A2E" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.44, -1.25]} castShadow receiveShadow>
          <boxGeometry args={[2.05, 0.24, 2.18]} />
          <meshStandardMaterial color="#F3EFE6" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.48, -0.82]} castShadow>
          <boxGeometry args={[2.08, 0.2, 1.25]} />
          <meshStandardMaterial color="#DFD6C7" roughness={0.9} />
        </mesh>
        {[-0.5, 0.5].map((px) => (
          <mesh key={px} position={[px, 0.62, -2.02]} rotation={[0.25, 0, 0]} castShadow>
            <boxGeometry args={[0.78, 0.16, 0.45]} />
            <meshStandardMaterial color="#FAF7F0" roughness={0.9} />
          </mesh>
        ))}

        {/* Travertine Nightstands & Warm Glass Globes */}
        {[-1.45, 1.45].map((nx) => (
          <group key={nx} position={[nx, 0, -2.0]}>
            <mesh position={[0, 0.25, 0]} castShadow>
              <boxGeometry args={[0.52, 0.46, 0.46]} />
              <meshStandardMaterial map={travTex} color="#D8CEBE" roughness={0.55} />
            </mesh>
            <mesh position={[0, 0.58, 0]}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial color="#FFF1D6" emissive="#FFD48A" emissiveIntensity={warmGlow * 0.9} />
            </mesh>
          </group>
        ))}
      </group>

      {/* --- ZONE 4: THERMAL LIMESTONE BATH --- */}
      <group position={[4.7, 0, 2.6]}>
        {/* Sculpted Monolithic Oval Soaking Tub */}
        <mesh position={[0.45, 0.34, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
          <capsuleGeometry args={[0.48, 0.95, 12, 24]} />
          <meshStandardMaterial map={travTex} color="#DAD1C2" roughness={0.38} />
        </mesh>
        {/* Freestanding Bronze Bath Filler */}
        <mesh position={[1.45, 0.48, -0.35]} castShadow>
          <cylinderGeometry args={[0.025, 0.035, 0.96, 12]} />
          <meshStandardMaterial color="#B89B6E" metalness={0.9} roughness={0.22} />
        </mesh>

        {/* Dual Travertine Vanity + Backlit Architectural Mirror */}
        <mesh position={[-1.2, 0.44, -1.1]} castShadow receiveShadow>
          <boxGeometry args={[2.0, 0.84, 0.62]} />
          <meshStandardMaterial map={travTex} color="#E0D7C8" roughness={0.45} />
        </mesh>
        <mesh position={[-1.2, 1.55, -1.38]}>
          <boxGeometry args={[1.8, 1.1, 0.04]} />
          <meshPhysicalMaterial color="#D8E2E6" metalness={0.9} roughness={0.06} reflectivity={0.95} />
        </mesh>
        <pointLight position={[-1.2, 1.8, -0.8]} intensity={warmGlow * 0.6} distance={4} color="#FFF2DC" />
      </group>

      {/* --- ZONE 5: BALCONY OLIVE PLANTER & OUTDOOR LOUNGE --- */}
      <group position={[-3.4, 0, 6.1]}>
        <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 0.56, 1.2]} />
          <meshStandardMaterial map={travTex} color="#9A9E93" roughness={0.78} />
        </mesh>
        {/* Sculptural Olive Tree Trunk & Organic Canopy Clusters */}
        <mesh position={[0, 0.95, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.11, 0.85, 10]} />
          <meshStandardMaterial color="#5C4E3E" roughness={0.9} />
        </mesh>
        {[
          [0, 1.52, 0, 0.58],
          [-0.42, 1.38, 0.2, 0.42],
          [0.45, 1.42, -0.15, 0.45],
          [0.12, 1.65, 0.28, 0.38]
        ].map(([x, y, z, r], idx) => (
          <mesh key={idx} position={[x, y, z]} castShadow>
            <dodecahedronGeometry args={[r, 1]} />
            <meshStandardMaterial color={idx % 2 === 0 ? '#3E5644' : '#4C6452'} roughness={0.85} />
          </mesh>
        ))}

        {/* Two Teak & Bouclé Outdoor Lounge Chairs */}
        {[-2.2, -1.0].map((lx) => (
          <group key={lx} position={[lx, 0, -0.3]} rotation={[0, 0.25, 0]}>
            <mesh position={[0, 0.2, 0]} castShadow>
              <boxGeometry args={[0.8, 0.28, 0.95]} />
              <meshStandardMaterial color="#EAE3D6" roughness={0.88} />
            </mesh>
            <mesh position={[0, 0.42, -0.4]} rotation={[-0.3, 0, 0]} castShadow>
              <boxGeometry args={[0.8, 0.42, 0.16]} />
              <meshStandardMaterial color="#EAE3D6" roughness={0.88} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Room Labels */}
      {showLabels &&
        TOUR_ROOMS.filter((r) => r.id !== 'overview').map((room) => (
          <Html
            key={room.id}
            position={[room.target[0], 2.55, room.target[2]]}
            center
            distanceFactor={14}
          >
            <button
              type="button"
              onClick={() => onSelectRoom(room.id)}
              className="px-3 py-1.5 bg-obsidian/85 text-ivory border border-champagne/60 text-[11px] tracking-[0.14em] uppercase whitespace-nowrap cursor-pointer"
            >
              {room.shortLabel}
            </button>
          </Html>
        ))}

      {/* Interactive Hotspots */}
      {showHotspots &&
        TOUR_HOTSPOTS.map((hs) => {
          const active = activeHotspot?.id === hs.id;
          return (
            <Html key={hs.id} position={hs.position} center distanceFactor={12}>
              <button
                type="button"
                onClick={() => onSelectHotspot(active ? null : hs)}
                aria-label={hs.title}
                className={`w-[26px] h-[26px] rounded-full border-2 border-ivory flex items-center justify-center text-[13px] font-bold cursor-pointer shadow-[0_4px_14px_rgba(0,0,0,0.35)] ${
                  active ? 'bg-champagne text-obsidian' : 'bg-olive text-ivory'
                }`}
              >
                +
              </button>
            </Html>
          );
        })}
    </group>
  );
}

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

        <Suspense fallback={null}>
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
