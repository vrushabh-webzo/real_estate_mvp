import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function CameraRig({ activeRoom, controlsRef, transitionTrigger }) {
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
