import { useMemo } from 'react';
import * as THREE from 'three';

export default function useArchitecturalTextures() {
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
