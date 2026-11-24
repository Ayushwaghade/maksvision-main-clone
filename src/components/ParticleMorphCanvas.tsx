import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type ParticleShape = 'sphere' | 'cube' | 'code' | 'chart' | 'dna' | 'stars';

interface ParticleMorphCanvasProps {
  shape?: ParticleShape;
  className?: string;
  particleCount?: number;
  interactive?: boolean;
}

export const ParticleMorphCanvas: React.FC<ParticleMorphCanvasProps> = ({
  shape = 'sphere',
  className = 'w-full h-full',
  particleCount = 1800,
  interactive = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetPositionsRef = useRef<Float32Array | null>(null);
  const currentPositionsRef = useRef<Float32Array | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // Shape Coordinate Generators
  const generateCoordinates = (targetShape: ParticleShape, count: number): Float32Array => {
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      if (targetShape === 'sphere') {
        // Fibonacci Sphere with random depth variation
        const phi = Math.acos(1 - 2 * (i / count));
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const radius = 2.2 + (Math.random() - 0.5) * 0.4;
        positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i3 + 2] = radius * Math.cos(phi);
      } 
      else if (targetShape === 'cube') {
        // 3D Wireframe Cube
        const side = 3.2;
        const edge = i % 12;
        const t = (i / count) * 4 - 2;
        const spread = (Math.random() - 0.5) * 0.15;

        // Spread points along the 12 edges of a cube
        const half = side / 2;
        if (edge === 0) { positions[i3] = -half; positions[i3+1] = -half; positions[i3+2] = t * half; }
        else if (edge === 1) { positions[i3] = half; positions[i3+1] = -half; positions[i3+2] = t * half; }
        else if (edge === 2) { positions[i3] = -half; positions[i3+1] = half; positions[i3+2] = t * half; }
        else if (edge === 3) { positions[i3] = half; positions[i3+1] = half; positions[i3+2] = t * half; }
        else if (edge === 4) { positions[i3] = t * half; positions[i3+1] = -half; positions[i3+2] = -half; }
        else if (edge === 5) { positions[i3] = t * half; positions[i3+1] = half; positions[i3+2] = -half; }
        else if (edge === 6) { positions[i3] = t * half; positions[i3+1] = -half; positions[i3+2] = half; }
        else if (edge === 7) { positions[i3] = t * half; positions[i3+1] = half; positions[i3+2] = half; }
        else if (edge === 8) { positions[i3] = -half; positions[i3+1] = t * half; positions[i3+2] = -half; }
        else if (edge === 9) { positions[i3] = half; positions[i3+1] = t * half; positions[i3+2] = -half; }
        else if (edge === 10) { positions[i3] = -half; positions[i3+1] = t * half; positions[i3+2] = half; }
        else { positions[i3] = half; positions[i3+1] = t * half; positions[i3+2] = half; }

        positions[i3] += spread;
        positions[i3 + 1] += spread;
        positions[i3 + 2] += spread;
      }
      else if (targetShape === 'code') {
        // Code Brackets < / >
        const t = (i / count);
        const segment = i % 3;
        const spread = (Math.random() - 0.5) * 0.15;

        if (segment === 0) {
          // Left bracket `<`
          const progress = (i % (count / 3)) / (count / 3);
          const y = (progress - 0.5) * 3;
          const x = -1.8 + Math.abs(y) * 0.7;
          positions[i3] = x + spread;
          positions[i3 + 1] = y + spread;
          positions[i3 + 2] = (Math.random() - 0.5) * 0.5;
        } else if (segment === 1) {
          // Slash `/`
          const progress = (i % (count / 3)) / (count / 3);
          const y = (progress - 0.5) * 3.4;
          const x = y * 0.45;
          positions[i3] = x + spread;
          positions[i3 + 1] = y + spread;
          positions[i3 + 2] = (Math.random() - 0.5) * 0.5;
        } else {
          // Right bracket `>`
          const progress = (i % (count / 3)) / (count / 3);
          const y = (progress - 0.5) * 3;
          const x = 1.8 - Math.abs(y) * 0.7;
          positions[i3] = x + spread;
          positions[i3 + 1] = y + spread;
          positions[i3 + 2] = (Math.random() - 0.5) * 0.5;
        }
      }
      else if (targetShape === 'chart') {
        // 3D Rising Bar Chart Columns
        const numBars = 4;
        const barIndex = i % numBars;
        const barHeights = [1.2, 2.0, 2.8, 3.6];
        const barX = [-1.8, -0.6, 0.6, 1.8];
        const h = barHeights[barIndex];
        
        positions[i3] = barX[barIndex] + (Math.random() - 0.5) * 0.6;
        positions[i3 + 1] = -1.8 + Math.random() * h;
        positions[i3 + 2] = (Math.random() - 0.5) * 0.6;
      }
      else if (targetShape === 'dna') {
        // 3D Double Helix
        const t = (i / count) * Math.PI * 8;
        const strand = i % 2 === 0 ? 1 : -1;
        const radius = 1.4;
        const y = ((i / count) - 0.5) * 4.5;
        
        positions[i3] = Math.cos(t) * radius * strand + (Math.random() - 0.5) * 0.15;
        positions[i3 + 1] = y;
        positions[i3 + 2] = Math.sin(t) * radius * strand + (Math.random() - 0.5) * 0.15;
      }
      else {
        // Stars / Constellation
        const radius = Math.pow(Math.random(), 0.5) * 3.0;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;

        positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i3 + 2] = radius * Math.cos(phi);
      }
    }

    return positions;
  };

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 6.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Initial Coordinates
    const initialCoords = generateCoordinates(shape, particleCount);
    currentPositionsRef.current = new Float32Array(initialCoords);
    targetPositionsRef.current = initialCoords;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(currentPositionsRef.current, 3)
    );

    // Colors: Violet to Cyan gradient per particle
    const colors = new Float32Array(particleCount * 3);
    const colorViolet = new THREE.Color('#9333ea');
    const colorCyan = new THREE.Color('#38bdf8');
    const colorWhite = new THREE.Color('#ffffff');

    for (let i = 0; i < particleCount; i++) {
      const ratio = i / particleCount;
      const c = new THREE.Color();
      if (ratio < 0.6) {
        c.lerpColors(colorViolet, colorCyan, ratio / 0.6);
      } else {
        c.lerpColors(colorCyan, colorWhite, (ratio - 0.6) / 0.4);
      }
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle Texture creation
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, 'rgba(255,255,255,1)');
      gradient.addColorStop(0.3, 'rgba(192,132,252,0.8)');
      gradient.addColorStop(0.7, 'rgba(56,189,248,0.3)');
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 32, 32);
    }
    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      map: texture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Mouse Interaction
    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseRef.current.targetX = x * 0.4;
      mouseRef.current.targetY = y * 0.4;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation Loop
    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Mouse Parallax Lerp
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      particles.rotation.y = elapsedTime * 0.12 + mouseRef.current.x;
      particles.rotation.x = Math.sin(elapsedTime * 0.08) * 0.1 + mouseRef.current.y;

      // Morphing Lerp between current and target positions
      if (currentPositionsRef.current && targetPositionsRef.current) {
        const current = currentPositionsRef.current;
        const target = targetPositionsRef.current;
        const posAttr = geometry.attributes.position as THREE.BufferAttribute;

        let needsUpdate = false;
        for (let i = 0; i < current.length; i++) {
          const diff = target[i] - current[i];
          if (Math.abs(diff) > 0.001) {
            current[i] += diff * 0.07;
            needsUpdate = true;
          }
        }

        if (needsUpdate) {
          posAttr.needsUpdate = true;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [particleCount, interactive]);

  // Update target coordinates when shape prop changes
  useEffect(() => {
    targetPositionsRef.current = generateCoordinates(shape, particleCount);
  }, [shape, particleCount]);

  return <div ref={containerRef} className={`relative ${className}`} />;
};
