import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Particle404CanvasProps {
  className?: string;
}

/**
 * Interactive 3D Three.js particle field that springs from a dispersed nebula
 * into a volumetric "404" glyph sculpture with mouse parallax & repulsion.
 */
export const Particle404Canvas: React.FC<Particle404CanvasProps> = ({
  className = 'w-full h-full',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const getAspect = () =>
      container.clientHeight > 0 ? container.clientWidth / container.clientHeight : 1.6;

    const camera = new THREE.PerspectiveCamera(45, getAspect(), 0.1, 100);
    const updateCameraDistance = () => {
      const aspect = getAspect();
      camera.aspect = aspect;
      // Pull camera back on narrow screens so all three digits remain fully framed
      camera.position.z = Math.max(7.0, 5.4 / Math.max(aspect, 0.52));
      camera.updateProjectionMatrix();
    };
    updateCameraDistance();

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Sample volumetric glyph coordinates for "404" from a crisp 2D canvas mask
    const sampleGlyphPositions = (): {
      targets: Float32Array;
      starts: Float32Array;
      glyphCount: number;
      totalCount: number;
    } => {
      const sampleCanvas = document.createElement('canvas');
      sampleCanvas.width = 640;
      sampleCanvas.height = 240;
      const sctx = sampleCanvas.getContext('2d');

      const candidates: Array<{ x: number; y: number }> = [];
      if (sctx) {
        sctx.clearRect(0, 0, sampleCanvas.width, sampleCanvas.height);
        sctx.fillStyle = '#ffffff';
        sctx.textAlign = 'center';
        sctx.textBaseline = 'middle';
        sctx.font = '900 185px "Plus Jakarta Sans", Inter, system-ui, sans-serif';
        sctx.fillText('404', sampleCanvas.width / 2, sampleCanvas.height / 2 + 6);

        const imgData = sctx.getImageData(0, 0, sampleCanvas.width, sampleCanvas.height).data;
        const step = 3;
        for (let py = 0; py < sampleCanvas.height; py += step) {
          for (let px = 0; px < sampleCanvas.width; px += step) {
            const alpha = imgData[(py * sampleCanvas.width + px) * 4 + 3];
            if (alpha > 120) {
              candidates.push({
                x: ((px - sampleCanvas.width / 2) / sampleCanvas.width) * 8.4,
                y: -((py - sampleCanvas.height / 2) / sampleCanvas.height) * 3.15,
              });
            }
          }
        }
      }

      // Shuffle and cap glyph particles for balanced density & 60fps performance
      for (let i = candidates.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
      }

      const maxGlyph = 3400;
      const selected = candidates.slice(0, maxGlyph);
      const ambientCount = 450;
      const glyphCount = selected.length;
      const totalCount = glyphCount + ambientCount;

      const targets = new Float32Array(totalCount * 3);
      const starts = new Float32Array(totalCount * 3);

      for (let i = 0; i < glyphCount; i++) {
        const i3 = i * 3;
        targets[i3] = selected[i].x + (Math.random() - 0.5) * 0.04;
        targets[i3 + 1] = selected[i].y + (Math.random() - 0.5) * 0.04;
        targets[i3 + 2] = (Math.random() - 0.5) * 0.65;

        // Dispersed initial positions so "404" assembles cleanly on mount
        const theta = Math.random() * Math.PI * 2;
        const r = 3.5 + Math.random() * 5.0;
        starts[i3] = Math.cos(theta) * r;
        starts[i3 + 1] = Math.sin(theta) * r * 0.6;
        starts[i3 + 2] = (Math.random() - 0.5) * 6.0;
      }

      // Ambient drifting star particles in deep background/foreground
      for (let i = glyphCount; i < totalCount; i++) {
        const i3 = i * 3;
        const x = (Math.random() - 0.5) * 14.0;
        const y = (Math.random() - 0.5) * 7.5;
        const z = (Math.random() - 0.5) * 5.0 - 1.2;
        targets[i3] = x;
        targets[i3 + 1] = y;
        targets[i3 + 2] = z;
        starts[i3] = x * 1.2;
        starts[i3 + 1] = y * 1.2;
        starts[i3 + 2] = z;
      }

      return { targets, starts, glyphCount, totalCount };
    };

    const { targets, starts, glyphCount, totalCount } = sampleGlyphPositions();
    const positions = new Float32Array(starts);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Violet -> Indigo -> Cyan -> White vertex color gradient matching MaksVision theme
    const colors = new Float32Array(totalCount * 3);
    const cViolet = new THREE.Color('#9333EA');
    const cPurple = new THREE.Color('#A855F7');
    const cCyan = new THREE.Color('#38BDF8');
    const cWhite = new THREE.Color('#FFFFFF');

    for (let i = 0; i < totalCount; i++) {
      const c = new THREE.Color();
      if (i >= glyphCount) {
        c.lerpColors(cViolet, cCyan, Math.random()).multiplyScalar(0.55);
      } else {
        // Horizontal gradient across the "404" width
        const normX = Math.min(Math.max((targets[i * 3] + 4.2) / 8.4, 0), 1);
        if (normX < 0.45) {
          c.lerpColors(cViolet, cPurple, normX / 0.45);
        } else if (normX < 0.8) {
          c.lerpColors(cPurple, cCyan, (normX - 0.45) / 0.35);
        } else {
          c.lerpColors(cCyan, cWhite, (normX - 0.8) / 0.2);
        }
      }
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Soft radial glow sprite texture
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 32;
    spriteCanvas.height = 32;
    const gctx = spriteCanvas.getContext('2d');
    if (gctx) {
      const grad = gctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.35, 'rgba(192,132,252,0.85)');
      grad.addColorStop(0.7, 'rgba(56,189,248,0.28)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      gctx.fillStyle = grad;
      gctx.fillRect(0, 0, 32, 32);
    }
    const spriteTexture = new THREE.CanvasTexture(spriteCanvas);

    const material = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      map: spriteTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const mouse = { x: 0, y: 0, worldX: 999, worldY: 999, active: false };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouse.x = nx * 0.22;
      mouse.y = ny * 0.16;

      // Project pointer onto z=0 plane for local repulsion effect
      const vec = new THREE.Vector3(nx, ny, 0.5).unproject(camera);
      const dir = vec.sub(camera.position).normalize();
      const dist = -camera.position.z / dir.z;
      const worldPos = camera.position.clone().add(dir.multiplyScalar(dist));
      mouse.worldX = worldPos.x;
      mouse.worldY = worldPos.y;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = 0;
      mouse.y = 0;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    container.addEventListener('mouseleave', handleMouseLeave);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      updateCameraDistance();
      renderer.setSize(container.clientWidth, container.clientHeight);
    });
    resizeObserver.observe(container);

    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gentle 3D breathing rotation + mouse parallax
      points.rotation.y += (Math.sin(t * 0.45) * 0.12 + mouse.x - points.rotation.y) * 0.05;
      points.rotation.x += (Math.cos(t * 0.35) * 0.06 + mouse.y - points.rotation.x) * 0.05;

      const posAttr = geometry.attributes.position as THREE.BufferAttribute;

      for (let i = 0; i < totalCount; i++) {
        const i3 = i * 3;
        let tx = targets[i3];
        let ty = targets[i3 + 1];
        let tz = targets[i3 + 2];

        if (i < glyphCount) {
          // Subtle wave shimmer through Z-axis
          tz += Math.sin(t * 1.4 + tx * 0.8) * 0.06;

          // Local cursor repulsion force field
          if (mouse.active) {
            const dx = positions[i3] - mouse.worldX;
            const dy = positions[i3 + 1] - mouse.worldY;
            const distSq = dx * dx + dy * dy;
            const radius = 1.15;
            if (distSq < radius * radius && distSq > 0.0001) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / radius) * 0.65;
              tx += (dx / dist) * force;
              ty += (dy / dist) * force;
              tz += force * 0.8;
            }
          }

          positions[i3] += (tx - positions[i3]) * 0.085;
          positions[i3 + 1] += (ty - positions[i3 + 1]) * 0.085;
          positions[i3 + 2] += (tz - positions[i3 + 2]) * 0.085;
        } else {
          // Slow ambient drift for background constellation particles
          positions[i3] = tx + Math.sin(t * 0.25 + i) * 0.18;
          positions[i3 + 1] = ty + Math.cos(t * 0.2 + i * 0.5) * 0.18;
          positions[i3 + 2] = tz;
        }
      }

      posAttr.needsUpdate = true;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      spriteTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className={`relative ${className}`} />;
};

export default Particle404Canvas;
