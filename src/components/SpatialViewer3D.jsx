import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Compass, Eye, RotateCw, Sun, ZoomIn } from 'lucide-react';
import { ROOM_PRESETS } from '../data/properties';

const LIGHTING_MOODS = {
  twilight: {
    label: 'Twilight',
    bg: 0x0b0d14,
    fog: 0x0b0d14,
    ambientColor: 0x4b587c,
    ambientIntensity: 0.75,
    keyColor: 0xffc68a,
    keyIntensity: 2.1,
    accentColor: 0xff9f5a,
    accentIntensity: 2.6
  },
  golden: {
    label: 'Golden Hour',
    bg: 0x1a130e,
    fog: 0x1a130e,
    ambientColor: 0x8a6d52,
    ambientIntensity: 0.9,
    keyColor: 0xffb366,
    keyIntensity: 2.8,
    accentColor: 0xffd29d,
    accentIntensity: 2.0
  },
  daylight: {
    label: 'Daylight',
    bg: 0x1c2128,
    fog: 0x1c2128,
    ambientColor: 0xcbd6e2,
    ambientIntensity: 1.25,
    keyColor: 0xfff8ee,
    keyIntensity: 2.5,
    accentColor: 0xd6b47e,
    accentIntensity: 1.2
  }
};

function buildRoomGroup(presetId, animRefs) {
  const group = new THREE.Group();

  const travertineMat = new THREE.MeshStandardMaterial({
    color: 0xd8cbb8,
    roughness: 0.68,
    metalness: 0.04
  });
  const darkStoneMat = new THREE.MeshStandardMaterial({
    color: 0x262320,
    roughness: 0.55,
    metalness: 0.12
  });
  const oakMat = new THREE.MeshStandardMaterial({
    color: 0x8c6442,
    roughness: 0.52,
    metalness: 0.05
  });
  const bronzeMat = new THREE.MeshStandardMaterial({
    color: 0xb68d54,
    roughness: 0.28,
    metalness: 0.85
  });
  const boucleMat = new THREE.MeshStandardMaterial({
    color: 0xf1ece3,
    roughness: 0.92,
    metalness: 0.0
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xaec6d9,
    transparent: true,
    opacity: 0.22,
    roughness: 0.08,
    metalness: 0.1,
    reflectivity: 0.9
  });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x193847,
    roughness: 0.08,
    metalness: 0.72
  });
  const warmGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffd599,
    emissive: 0xffa84c,
    emissiveIntensity: 2.2,
    roughness: 0.2
  });

  if (presetId === 'penthouse-salon') {
    // Oak Floor
    const floor = new THREE.Mesh(new THREE.BoxGeometry(12, 0.2, 10), oakMat);
    floor.position.set(0, -0.1, 0);
    floor.receiveShadow = true;
    group.add(floor);

    // Area Rug
    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.03, 5.0),
      new THREE.MeshStandardMaterial({ color: 0xc9c0b2, roughness: 0.95 })
    );
    rug.position.set(0.2, 0.015, 0.6);
    rug.receiveShadow = true;
    group.add(rug);

    // Monolithic Travertine Back Wall + Hearth
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(12, 5.6, 0.4), travertineMat);
    backWall.position.set(0, 2.8, -4.4);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    group.add(backWall);

    const hearthBlock = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.0, 0.9), travertineMat);
    hearthBlock.position.set(0, 0.5, -3.85);
    hearthBlock.castShadow = true;
    hearthBlock.receiveShadow = true;
    group.add(hearthBlock);

    const flame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 0.16), warmGlowMat);
    flame.position.set(0, 1.06, -3.75);
    group.add(flame);

    // Left Architectural Wall
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 5.6, 10), darkStoneMat);
    leftWall.position.set(-5.8, 2.8, 0);
    leftWall.receiveShadow = true;
    group.add(leftWall);

    // Ceiling Slab with Cove Recess
    const ceiling = new THREE.Mesh(new THREE.BoxGeometry(12, 0.25, 10), travertineMat);
    ceiling.position.set(0, 5.6, 0);
    group.add(ceiling);

    // Floor-to-ceiling Curtain Wall (Right side)
    const glassWall = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 5.4), glassMat);
    glassWall.rotation.y = -Math.PI / 2;
    glassWall.position.set(5.8, 2.7, 0);
    group.add(glassWall);

    for (let z = -4.5; z <= 4.5; z += 2.25) {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.1, 5.5, 0.12), darkStoneMat);
      mullion.position.set(5.8, 2.75, z);
      group.add(mullion);
    }

    // Sculptural L-Sofa
    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.45, 1.45), boucleMat);
    sofaBase.position.set(0.2, 0.26, 1.4);
    sofaBase.castShadow = true;
    group.add(sofaBase);

    const sofaChaise = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 2.6), boucleMat);
    sofaChaise.position.set(-1.15, 0.26, 0.1);
    sofaChaise.castShadow = true;
    group.add(sofaChaise);

    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.5, 0.32), boucleMat);
    sofaBack.position.set(0.2, 0.65, 2.0);
    sofaBack.castShadow = true;
    group.add(sofaBack);

    // Monolithic Travertine Coffee Table
    const table = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.32, 1.2), travertineMat);
    table.position.set(0.6, 0.18, -0.3);
    table.castShadow = true;
    group.add(table);

    // Bronze Floor Lamp
    const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 2.2, 16), bronzeMat);
    lampStem.position.set(-2.5, 1.1, 1.7);
    group.add(lampStem);

    const lampOrb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 24), warmGlowMat);
    lampOrb.position.set(-2.5, 2.25, 1.7);
    group.add(lampOrb);

    // Distant Skyline Silhouettes outside glass
    for (let i = 0; i < 8; i++) {
      const h = 3.5 + (i % 3) * 2.2;
      const tower = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, h, 1.2),
        new THREE.MeshStandardMaterial({ color: 0x161a24, roughness: 0.7 })
      );
      tower.position.set(9.5 + (i % 2) * 2.2, h / 2 - 1.5, -5.5 + i * 1.6);
      group.add(tower);
    }
  } else if (presetId === 'hotel-suite') {
    // Oak Floor
    const floor = new THREE.Mesh(new THREE.BoxGeometry(11, 0.2, 9.5), oakMat);
    floor.position.set(0, -0.1, 0);
    floor.receiveShadow = true;
    group.add(floor);

    // Back Wall
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(11, 4.2, 0.35), travertineMat);
    backWall.position.set(0, 2.1, -4.2);
    backWall.receiveShadow = true;
    group.add(backWall);

    // Fluted Oak Slats behind Bed
    for (let x = -3.4; x <= 3.4; x += 0.22) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.11, 3.6, 0.08), oakMat);
      slat.position.set(x, 1.9, -3.98);
      slat.castShadow = true;
      group.add(slat);
    }

    // Cove Light Strip
    const cove = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.06, 0.08), warmGlowMat);
    cove.position.set(0, 3.72, -3.96);
    group.add(cove);

    // Floating Platform Bed
    const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.28, 2.8), oakMat);
    bedFrame.position.set(0, 0.22, -2.2);
    bedFrame.castShadow = true;
    group.add(bedFrame);

    const mattress = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.32, 2.4), boucleMat);
    mattress.position.set(0, 0.52, -2.25);
    mattress.castShadow = true;
    group.add(mattress);

    const pillowL = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.16, 0.5), boucleMat);
    pillowL.position.set(-0.52, 0.74, -3.15);
    group.add(pillowL);

    const pillowR = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.16, 0.5), boucleMat);
    pillowR.position.set(0.52, 0.74, -3.15);
    group.add(pillowR);

    // Travertine Nightstands + Alabaster Pendants
    [-2.05, 2.05].forEach((nx) => {
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.48, 0.6), travertineMat);
      stand.position.set(nx, 0.24, -3.2);
      stand.castShadow = true;
      group.add(stand);

      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 2.1, 10), bronzeMat);
      cord.position.set(nx, 3.0, -3.2);
      group.add(cord);

      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 24), warmGlowMat);
      globe.position.set(nx, 1.85, -3.2);
      group.add(globe);
    });

    // Waterfront Terrace Outside Glass
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(9.0, 4.0), glassMat);
    glass.rotation.y = -Math.PI / 2;
    glass.position.set(5.2, 2.0, 0);
    group.add(glass);

    const water = new THREE.Mesh(new THREE.BoxGeometry(6, 0.1, 11), waterMat);
    water.position.set(8.6, -0.15, 0);
    group.add(water);
  } else if (presetId === 'infinity-terrace') {
    // Limestone Cantilevered Deck
    const deck = new THREE.Mesh(new THREE.BoxGeometry(13, 0.35, 10), travertineMat);
    deck.position.set(0, -0.18, 0);
    deck.receiveShadow = true;
    group.add(deck);

    // Zero-Edge Infinity Pool
    const pool = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.12, 6.2), waterMat);
    pool.position.set(2.4, 0.02, 1.2);
    group.add(pool);
    animRefs.waterMesh = pool;

    // Louvered Bronze Pergola
    const postCoords = [
      [-4.8, -3.6],
      [-0.4, -3.6],
      [-4.8, 2.0],
      [-0.4, 2.0]
    ];
    postCoords.forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.4, 0.18), darkStoneMat);
      post.position.set(px, 1.7, pz);
      post.castShadow = true;
      group.add(post);
    });

    for (let z = -3.6; z <= 2.0; z += 0.48) {
      const louver = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.08, 0.14), bronzeMat);
      louver.position.set(-2.6, 3.4, z);
      louver.castShadow = true;
      group.add(louver);
    }

    // Sunken Fire Lounge & Daybed
    const daybed = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.4, 2.2), boucleMat);
    daybed.position.set(-2.6, 0.22, -0.8);
    daybed.castShadow = true;
    group.add(daybed);

    const firePit = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.36, 28), darkStoneMat);
    firePit.position.set(-2.6, 0.18, 1.6);
    group.add(firePit);

    const fireCore = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.08, 24), warmGlowMat);
    fireCore.position.set(-2.6, 0.38, 1.6);
    group.add(fireCore);
  } else {
    // Sculpture Atrium
    const floor = new THREE.Mesh(new THREE.BoxGeometry(12, 0.2, 12), travertineMat);
    floor.position.set(0, -0.1, 0);
    floor.receiveShadow = true;
    group.add(floor);

    // Reflecting Water Border
    const pool = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.06, 5.6), waterMat);
    pool.position.set(0, 0.02, 0);
    group.add(pool);

    // Central Limestone Plinth
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.15, 1.5), travertineMat);
    plinth.position.set(0, 0.58, 0);
    plinth.castShadow = true;
    group.add(plinth);

    // Sculptural Bronze Torus Knot
    const sculpture = new THREE.Mesh(new THREE.TorusKnotGeometry(0.52, 0.15, 120, 20), bronzeMat);
    sculpture.position.set(0, 1.95, 0);
    sculpture.castShadow = true;
    group.add(sculpture);
    animRefs.sculptureMesh = sculpture;

    // Monolithic Colonnade
    const colPositions = [
      [-4.2, -4.2],
      [0, -4.2],
      [4.2, -4.2],
      [-4.2, 0],
      [4.2, 0],
      [-4.2, 4.2]
    ];
    colPositions.forEach(([cx, cz]) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.65, 5.2, 0.65), travertineMat);
      col.position.set(cx, 2.6, cz);
      col.castShadow = true;
      col.receiveShadow = true;
      group.add(col);
    });

    // Overhead Oculus Ring
    const oculus = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.22, 16, 48), darkStoneMat);
    oculus.rotation.x = Math.PI / 2;
    oculus.position.set(0, 5.2, 0);
    group.add(oculus);

    const oculusGlow = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.05, 12, 48), warmGlowMat);
    oculusGlow.rotation.x = Math.PI / 2;
    oculusGlow.position.set(0, 5.05, 0);
    group.add(oculusGlow);
  }

  return group;
}

export default function SpatialViewer3D({ activePresetId, onSelectPreset }) {
  const hostRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const roomGroupRef = useRef(null);
  const lightsRef = useRef({});
  const animRefs = useRef({ sculptureMesh: null, waterMesh: null });
  const targetCamRef = useRef(null);
  const hotspotElsRef = useRef({});

  const [mood, setMood] = useState('twilight');
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoomEnabled, setZoomEnabled] = useState(false);
  const [activeAngle, setActiveAngle] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(null);

  const preset = ROOM_PRESETS.find((r) => r.id === activePresetId) || ROOM_PRESETS[0];

  // Initialize Three.js scene once
  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(LIGHTING_MOODS.twilight.bg);
    scene.fog = new THREE.FogExp2(LIGHTING_MOODS.twilight.fog, 0.028);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(...preset.cameraPos);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.enableZoom = false;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minDistance = 3.2;
    controls.maxDistance = 16;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.55;
    controls.target.set(...preset.target);
    controlsRef.current = controls;

    // Lights
    const ambient = new THREE.AmbientLight(0x4b587c, 0.75);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffc68a, 2.1);
    keyLight.position.set(7, 10, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const accentLight = new THREE.PointLight(0xff9f5a, 2.6, 18);
    accentLight.position.set(0, 2.4, -2.5);
    scene.add(accentLight);

    lightsRef.current = { ambient, keyLight, accentLight };

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    const projVec = new THREE.Vector3();
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (animRefs.current.sculptureMesh) {
        animRefs.current.sculptureMesh.rotation.y = t * 0.35;
      }
      if (animRefs.current.waterMesh) {
        animRefs.current.waterMesh.position.y = 0.02 + Math.sin(t * 1.4) * 0.012;
      }

      if (targetCamRef.current) {
        camera.position.lerp(targetCamRef.current.pos, 0.07);
        controls.target.lerp(targetCamRef.current.target, 0.07);
        if (camera.position.distanceTo(targetCamRef.current.pos) < 0.06) {
          targetCamRef.current = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      // Update projected 2D positions for active hotspots
      const currentEls = hotspotElsRef.current;
      Object.keys(currentEls).forEach((id) => {
        const entry = currentEls[id];
        if (!entry || !entry.el) return;
        projVec.set(entry.pos[0], entry.pos[1], entry.pos[2]);
        projVec.project(camera);
        const visible = projVec.z < 1 && projVec.x >= -0.95 && projVec.x <= 0.95 && projVec.y >= -0.95 && projVec.y <= 0.95;
        entry.el.style.opacity = visible ? '1' : '0';
        entry.el.style.left = `${(projVec.x * 0.5 + 0.5) * 100}%`;
        entry.el.style.top = `${(-projVec.y * 0.5 + 0.5) * 100}%`;
      });
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Swap 3D room geometry when preset changes
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    if (roomGroupRef.current) {
      scene.remove(roomGroupRef.current);
    }
    animRefs.current = { sculptureMesh: null, waterMesh: null };
    hotspotElsRef.current = {};

    const nextGroup = buildRoomGroup(preset.id, animRefs.current);
    scene.add(nextGroup);
    roomGroupRef.current = nextGroup;

    targetCamRef.current = {
      pos: new THREE.Vector3(...preset.cameraPos),
      target: new THREE.Vector3(...preset.target)
    };
    setActiveAngle(0);
    setActiveHotspot(null);
  }, [preset]);

  // Update lighting mood
  useEffect(() => {
    const scene = sceneRef.current;
    const { ambient, keyLight, accentLight } = lightsRef.current;
    if (!scene || !ambient) return;

    const cfg = LIGHTING_MOODS[mood];
    scene.background = new THREE.Color(cfg.bg);
    scene.fog = new THREE.FogExp2(cfg.fog, 0.028);
    ambient.color.setHex(cfg.ambientColor);
    ambient.intensity = cfg.ambientIntensity;
    keyLight.color.setHex(cfg.keyColor);
    keyLight.intensity = cfg.keyIntensity;
    accentLight.color.setHex(cfg.accentColor);
    accentLight.intensity = cfg.accentIntensity;
  }, [mood]);

  // Sync OrbitControls toggles
  useEffect(() => {
    if (!controlsRef.current) return;
    controlsRef.current.autoRotate = autoRotate;
    controlsRef.current.enableZoom = zoomEnabled;
  }, [autoRotate, zoomEnabled]);

  const jumpToAngle = (idx) => {
    const angle = preset.angles[idx];
    if (!angle) return;
    setActiveAngle(idx);
    targetCamRef.current = {
      pos: new THREE.Vector3(...angle.pos),
      target: new THREE.Vector3(...angle.target)
    };
  };

  return (
    <section id="spatial-3d" className="spatial-section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">Interactive 3D Architecture</div>
            <h2 className="display-title section-title">
              Walk Inside Every <em>Room &amp; Suite</em>
            </h2>
          </div>
          <p className="section-desc">
            Drag to orbit 360°, switch between penthouse salons, boutique hotel suites, and
            cantilevered pool terraces, and shift architectural lighting from twilight to daylight.
          </p>
        </div>

        <div className="spatial-shell">
          <aside className="spatial-sidebar">
            <div>
              <div className="preset-list">
                {ROOM_PRESETS.map((room) => (
                  <button
                    key={room.id}
                    type="button"
                    className={`preset-btn ${room.id === preset.id ? 'is-active' : ''}`}
                    onClick={() => onSelectPreset(room.id)}
                  >
                    <div className="preset-tag">{room.tag}</div>
                    <div className="preset-name">{room.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="telemetry-label" style={{ marginBottom: 6 }}>
                Dimensions · {preset.dimensions}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.55rem',
                  marginBottom: 8
                }}
              >
                {preset.title}
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {preset.description}
              </p>
            </div>
          </aside>

          <div className="spatial-canvas-wrap">
            <div className="spatial-hud-top">
              <div className="hud-pill">
                <Compass size={14} color="#d6b47e" />
                <span>Drag to Orbit 360°</span>
              </div>

              <div className="hud-controls-group">
                {Object.entries(LIGHTING_MOODS).map(([key, cfg]) => (
                  <button
                    key={key}
                    type="button"
                    className={`hud-chip ${mood === key ? 'is-active' : ''}`}
                    onClick={() => setMood(key)}
                  >
                    <Sun size={12} style={{ display: 'inline', marginRight: 6 }} />
                    {cfg.label}
                  </button>
                ))}
              </div>
            </div>

            <div ref={hostRef} className="spatial-canvas-host" />

            {/* Projected 3D Hotspots */}
            {preset.hotspots.map((hs) => (
              <div
                key={hs.id}
                ref={(el) => {
                  if (el) hotspotElsRef.current[hs.id] = { el, pos: hs.position };
                }}
                className={`hotspot-pin ${activeHotspot === hs.id ? 'is-active' : ''}`}
              >
                <button
                  type="button"
                  className="hotspot-dot"
                  aria-label={hs.title}
                  onClick={() => setActiveHotspot(activeHotspot === hs.id ? null : hs.id)}
                />
                {activeHotspot === hs.id && (
                  <div className="hotspot-card">
                    <h4>{hs.title}</h4>
                    <p>{hs.detail}</p>
                  </div>
                )}
              </div>
            ))}

            <div className="spatial-hud-bottom">
              <div className="hud-controls-group">
                {preset.angles.map((angle, idx) => (
                  <button
                    key={angle.name}
                    type="button"
                    className={`hud-chip ${activeAngle === idx ? 'is-active' : ''}`}
                    onClick={() => jumpToAngle(idx)}
                  >
                    <Eye size={12} style={{ display: 'inline', marginRight: 5 }} />
                    {angle.name}
                  </button>
                ))}
              </div>

              <div className="hud-controls-group">
                <button
                  type="button"
                  className={`hud-chip ${autoRotate ? 'is-active' : ''}`}
                  onClick={() => setAutoRotate((v) => !v)}
                >
                  <RotateCw size={12} style={{ display: 'inline', marginRight: 5 }} />
                  Auto-Orbit
                </button>
                <button
                  type="button"
                  className={`hud-chip ${zoomEnabled ? 'is-active' : ''}`}
                  onClick={() => setZoomEnabled((v) => !v)}
                >
                  <ZoomIn size={12} style={{ display: 'inline', marginRight: 5 }} />
                  {zoomEnabled ? 'Scroll Zoom On' : 'Scroll Zoom Off'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
