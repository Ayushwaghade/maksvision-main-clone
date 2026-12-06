import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type DomeShape = 'sphere' | 'cube' | 'code' | 'chart' | 'medical' | 'ai' | 'iot';

interface Background3DDomeProps {
  activeShape?: DomeShape;
  className?: string;
}

// ---------------------------------------------------------------------------
// Deterministic low-discrepancy sampling
//
// Flat Math.random() scatter is the #1 cause of "noisy" particle shapes:
// it clumps in some spots and leaves visible gaps in others. A Halton
// sequence spreads N points almost perfectly evenly across [0,1), so every
// shape below reads as a clean, uniformly-filled surface instead of static.
// ---------------------------------------------------------------------------
const halton = (index: number, base: number): number => {
  let result = 0;
  let f = 1 / base;
  let i = index;
  while (i > 0) {
    result += f * (i % base);
    i = Math.floor(i / base);
    f /= base;
  }
  return result;
};

const h2 = (i: number): [number, number] => [halton(i + 1, 2), halton(i + 1, 3)];

export const Background3DDome: React.FC<Background3DDomeProps> = ({
  activeShape = 'sphere',
  className = 'fixed inset-0 w-full h-full pointer-events-none z-10 overflow-hidden',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const baseCoordsRef = useRef<Float32Array | null>(null);
  const targetCoordsRef = useRef<Float32Array | null>(null);
  const velocityRef = useRef<Float32Array | null>(null);
  const repelRef = useRef<Float32Array | null>(null);
  const repelVelRef = useRef<Float32Array | null>(null);
  const sizeSeedRef = useRef<Float32Array | null>(null);
  const glowRef = useRef<Float32Array | null>(null);
  const activeShapeRef = useRef<DomeShape>(activeShape);
  activeShapeRef.current = activeShape;

  const shapeRotationRef = useRef({
    currentY: 0,
    shapeAge: 0,
  });

  const sceneStateRef = useRef({
    targetPos: new THREE.Vector3(0, 0, 0),
    targetScale: 0.95,
    currentPos: new THREE.Vector3(0, 0, 0),
    currentScale: 0.95,
    mouse: { x: 0, y: 0, targetX: 0, targetY: 0 },
  });

  // Evenly-sampled clouds read as solid at far lower counts than noisy ones.
  const particleCount = 6200;

  // -------------------------------------------------------------------
  // Shape generators. Every shape samples its *actual surface* (or curve)
  // with uniform-area coverage via Halton pairs, then every generator
  // receives points in the SAME traversal order so morphing between
  // shapes carries each particle smoothly from old point i to new point i
  // instead of jumping between unrelated indices.
  // -------------------------------------------------------------------
  const generateCoordinates = (shape: DomeShape, count: number): Float32Array => {
    const positions = new Float32Array(count * 3);

    if (shape === 'sphere') {
      // Pure volumetric globe — NO rings, NO great circles, NO curves of
      // any kind. Just a thick, uniformly-filled spherical shell blended
      // smoothly into a softer inner volume. Every particle's neighbors in
      // index are scattered in space (via Halton jitter on which "layer"
      // each particle lands in), so nothing lines up into a visible seam.
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const [u, v] = h2(i);
        const theta = u * Math.PI * 2;
        const phi = Math.acos(2 * v - 1); // uniform-on-sphere direction

        // Radius comes from its own independent low-discrepancy draw so it
        // is uncorrelated with (theta, phi) — this is what keeps the fill
        // a cloud rather than a set of thin concentric shells/rings.
        const rDraw = halton(i + 1, 7);
        // Bias toward the outer radius (more particles near the surface,
        // tapering inward) for a glowing "globe" silhouette with real
        // volumetric thickness rather than a hairline shell.
        const radius = 0.40 + 1.48 * Math.pow(rDraw, 0.42);

        positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = radius * Math.cos(phi);
        positions[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      }
    } else if (shape === 'cube') {
      // Solid-looking cube built entirely from uniformly-filled FACES and
      // a soft interior volume — no edges, no wireframe lines. Each face
      // is a filled 2D patch (area-uniform), so it reads as a block made
      // of particles, not a frame.
      const side = 2.2;
      const faces: Array<(u: number, v: number) => [number, number, number]> = [
        (u, v) => [u, v, side / 2], (u, v) => [u, v, -side / 2],
        (u, v) => [side / 2, u, v], (u, v) => [-side / 2, u, v],
        (u, v) => [u, side / 2, v], (u, v) => [u, -side / 2, v],
      ];

      const faceN = Math.floor(count * 0.6);
      const innerN = count - faceN;

      for (let i = 0; i < faceN; i++) {
        const i3 = i * 3;
        const [hu, hv] = h2(i);
        // Scramble which face a given index lands on using a different
        // Halton base, so adjacent indices scatter across different faces
        // instead of sweeping across one face in a visible raster order.
        const faceIdx = Math.floor(halton(i + 1, 13) * 6) % 6;
        const u = (hu - 0.5) * side;
        const v = (hv - 0.5) * side;
        const [x, y, z] = faces[faceIdx](u, v);
        positions[i3] = x; positions[i3 + 1] = y; positions[i3 + 2] = z;
      }

      // Soft filled interior (volumetric, not a wire) for depth.
      for (let i = 0; i < innerN; i++) {
        const i3 = (faceN + i) * 3;
        const [hu, hv] = h2(i + faceN);
        const hw = halton(i + 1, 17);
        positions[i3] = (hu - 0.5) * side * 0.82;
        positions[i3 + 1] = (hv - 0.5) * side * 0.82;
        positions[i3 + 2] = (hw - 0.5) * side * 0.82;
      }
    } else if (shape === 'code') {
      // Filled "</>" glyph — each stroke is a flat ribbon with real 2D
      // area (width + extrusion depth), not a thin parametric curve, so
      // it reads as a solid glowing glyph rather than a wire outline.
      const perSegment = Math.floor(count / 3);
      const depth = 0.85;
      const strokeWidth = 0.34;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const segment = Math.floor(i / perSegment) % 3;
        const [ht, hz] = h2(i);
        const t = ht;
        const z = (hz - 0.5) * depth;
        const w = (halton(i + 1, 11) - 0.5) * strokeWidth;

        if (segment === 0) {
          const y = (t - 0.5) * 2.6;
          const x = -1.5 + Math.abs(y) * 0.78;
          positions[i3] = x + w; positions[i3 + 1] = y; positions[i3 + 2] = z;
        } else if (segment === 1) {
          const y = (t - 0.5) * 2.8;
          positions[i3] = y * 0.46 + w; positions[i3 + 1] = y; positions[i3 + 2] = z;
        } else {
          const y = (t - 0.5) * 2.6;
          const x = 1.5 - Math.abs(y) * 0.78;
          positions[i3] = x + w; positions[i3 + 1] = y; positions[i3 + 2] = z;
        }
      }
    } else if (shape === 'chart') {
      // Iconic 3D Growth Trend & Ascending Metric Chart:
      // 1. Horizontal X-axis grounding baseline
      // 2. 4 solid volumetric ascending bars with front/back/lateral faces and top caps
      // 3. Dynamic upward-sweeping exponential trendline floating in front (z = 0.26)
      // 4. Prominent 3D notched chevron arrowhead pointing up-right into the future
      const barHeights = [0.65, 1.25, 1.85, 2.45];
      const barX = [-1.25, -0.42, 0.42, 1.25];
      const barWidth = 0.48;
      const barDepth = 0.40;
      const yBase = -1.50;

      const baseLineTotal = Math.floor(count * 0.06);
      const barTotal = Math.floor(count * 0.44);
      const curveTotal = Math.floor(count * 0.32);
      const arrowTotal = count - baseLineTotal - barTotal - curveTotal;

      // 1. Grounding X-Axis Baseline
      for (let i = 0; i < baseLineTotal; i++) {
        const i3 = i * 3;
        const [u, v] = h2(i);
        positions[i3] = (u - 0.5) * 3.1 - 0.05;
        positions[i3 + 1] = yBase + (v - 0.5) * 0.08 - 0.04;
        positions[i3 + 2] = (halton(i + 1, 5) - 0.5) * 0.25;
      }

      // 2. Four Ascending Volumetric Architectural Bars
      for (let i = 0; i < barTotal; i++) {
        const i3 = (baseLineTotal + i) * 3;
        const barIdx = Math.floor(halton(i + 1, 13) * 4) % 4;
        const hgt = barHeights[barIdx];
        const bx = barX[barIdx] - 0.05;
        const [u, v] = h2(i);
        const isFace = halton(i + 1, 7) < 0.74;

        if (isFace) {
          const face = Math.floor(halton(i + 1, 11) * 5) % 5;
          if (face === 0) {
            // Front face
            positions[i3] = bx + (u - 0.5) * barWidth;
            positions[i3 + 1] = yBase + v * hgt;
            positions[i3 + 2] = barDepth / 2;
          } else if (face === 1) {
            // Back face
            positions[i3] = bx + (u - 0.5) * barWidth;
            positions[i3 + 1] = yBase + v * hgt;
            positions[i3 + 2] = -barDepth / 2;
          } else if (face === 2) {
            // Left lateral face
            positions[i3] = bx - barWidth / 2;
            positions[i3 + 1] = yBase + v * hgt;
            positions[i3 + 2] = (u - 0.5) * barDepth;
          } else if (face === 3) {
            // Right lateral face
            positions[i3] = bx + barWidth / 2;
            positions[i3 + 1] = yBase + v * hgt;
            positions[i3 + 2] = (u - 0.5) * barDepth;
          } else {
            // Top cap
            positions[i3] = bx + (u - 0.5) * barWidth;
            positions[i3 + 1] = yBase + hgt;
            positions[i3 + 2] = (v - 0.5) * barDepth;
          }
        } else {
          // Soft volumetric interior core
          positions[i3] = bx + (u - 0.5) * barWidth * 0.8;
          positions[i3 + 1] = yBase + v * hgt;
          positions[i3 + 2] = (halton(i + 1, 17) - 0.5) * barDepth * 0.8;
        }
      }

      // 3. Dynamic Upward Exponential Growth Curve
      const curveOffset = baseLineTotal + barTotal;
      for (let i = 0; i < curveTotal; i++) {
        const i3 = (curveOffset + i) * 3;
        const [t, hu] = h2(i);
        const cx = -1.60 + t * 2.85;
        const cy = -1.15 + 1.10 * t + 1.25 * (t * t);

        const tx = 2.85;
        const ty = 1.10 + 2.5 * t;
        const tlen = Math.sqrt(tx * tx + ty * ty);
        const nx = -ty / tlen;
        const ny = tx / tlen;

        const angle = hu * Math.PI * 2;
        const r = Math.sqrt(halton(i + 1, 19)) * 0.12;
        positions[i3] = cx + nx * Math.cos(angle) * r;
        positions[i3 + 1] = cy + ny * Math.cos(angle) * r;
        positions[i3 + 2] = 0.26 + Math.sin(angle) * r;
      }

      // 4. Bold 3D Notched Chevron Arrowhead at the Summit
      const arrowOffset = curveOffset + curveTotal;
      const P0_x = -1.60 + 2.85;       // 1.25
      const P0_y = -1.15 + 1.10 + 1.25; // 1.20
      const P0_z = 0.26;

      const tx = 2.85;
      const ty = 1.10 + 2.5; // 3.60
      const tlen = Math.sqrt(tx * tx + ty * ty);
      const ux = tx / tlen;
      const uy = ty / tlen;
      const nx = -uy;
      const ny = ux;

      const arrowLen = 0.75;
      const baseW = 0.56;
      const baseD = 0.28;

      for (let i = 0; i < arrowTotal; i++) {
        const i3 = (arrowOffset + i) * 3;
        const [u, v] = h2(i);
        // Area-uniform triangle parameter: s in [0, 1] from base to tip
        const s = 1.0 - Math.sqrt(Math.max(0.0, 1.0 - u));
        const localW = baseW * (1.0 - s);
        const localD = baseD * (1.0 - s);
        const w = (v - 0.5) * localW;
        const d = (halton(i + 1, 23) - 0.5) * localD;

        // Chevron barb pull-back near outer corners
        const barbPull = (1.0 - s) * (Math.abs(w) / (baseW * 0.5)) * 0.18;
        const along = s * arrowLen - barbPull;

        positions[i3] = P0_x + ux * along + nx * w;
        positions[i3 + 1] = P0_y + uy * along + ny * w;
        positions[i3 + 2] = P0_z + d;
      }
    } else if (shape === 'medical') {
      // True DNA double helix.
      //
      // Build two helical backbone curves 180° apart around a shared
      // central axis (the Y axis), each one a real TUBE (area-uniform
      // disc cross-section around the local curve, oriented using the
      // helix's own Frenet-ish frame so the tube doesn't look flattened
      // at any rotation). Base-pair rungs are short filled cylinders
      // placed at evenly-spaced rungs along the axis, each one actually
      // spanning from backbone 1 to backbone 2 (not just a vague disc).
      const turns = 0.9;
      const helixRadius = 0.5;
      const span = 3.5;
      const tubeRadius = 0.085;
      const rungCount = 14;
      const rungTubeRadius = 0.05;

      // Split the budget: most particles form the two backbone tubes,
      // the rest form the connecting rungs.
      const backboneFrac = 0.62;
      const backboneTotal = Math.floor(count * backboneFrac);
      const rungTotal = count - backboneTotal;
      const perStrand = Math.floor(backboneTotal / 2);

      // Helix centerline + local tangent/normal, parameterized by t in [0,1]
      // along the full span. angleOffset distinguishes the two strands
      // (0 and PI => opposite sides of the same double helix).
      const angleAt = (t: number) => t * Math.PI * 2 * turns;
      const centerAt = (t: number, angleOffset: number): [number, number, number] => {
        const a = angleAt(t) + angleOffset;
        const y = (t - 0.5) * span;
        return [Math.cos(a) * helixRadius, y, Math.sin(a) * helixRadius];
      };
      // Analytic tangent of the helix centerline (d/dt of centerAt).
      const tangentAt = (t: number, angleOffset: number): [number, number, number] => {
        const a = angleAt(t) + angleOffset;
        const dadt = Math.PI * 2 * turns;
        const dx = -Math.sin(a) * helixRadius * dadt;
        const dy = span;
        const dz = Math.cos(a) * helixRadius * dadt;
        const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
        return [dx / len, dy / len, dz / len];
      };

      for (let strand = 0; strand < 2; strand++) {
        const angleOffset = strand === 0 ? 0 : Math.PI;
        for (let i = 0; i < perStrand; i++) {
          const globalI = strand * perStrand + i;
          const i3 = globalI * 3;
          const [hu, hv] = h2(i);
          const t = hu; // position along the strand, 0..1 (uniform via Halton)
          const [cx, cy, cz] = centerAt(t, angleOffset);
          const [tx, ty, tz] = tangentAt(t, angleOffset);

          // Build an orthonormal frame (tangent, n1, n2) to place a
          // uniform disc cross-section around the centerline — this is
          // what makes it a real 3D tube rather than a flat ribbon.
          const upHint: [number, number, number] = Math.abs(ty) > 0.9 ? [1, 0, 0] : [0, 1, 0];
          let n1x = ty * upHint[2] - tz * upHint[1];
          let n1y = tz * upHint[0] - tx * upHint[2];
          let n1z = tx * upHint[1] - ty * upHint[0];
          const n1len = Math.sqrt(n1x * n1x + n1y * n1y + n1z * n1z) || 1;
          n1x /= n1len; n1y /= n1len; n1z /= n1len;
          const n2x = ty * n1z - tz * n1y;
          const n2y = tz * n1x - tx * n1z;
          const n2z = tx * n1y - ty * n1x;

          const crossAngle = hv * Math.PI * 2;
          const crossR = Math.sqrt(halton(i + 1, 17)) * tubeRadius;
          const ox = Math.cos(crossAngle) * crossR;
          const oy = Math.sin(crossAngle) * crossR;

          positions[i3] = cx + n1x * ox + n2x * oy;
          positions[i3 + 1] = cy + n1y * ox + n2y * oy;
          positions[i3 + 2] = cz + n1z * ox + n2z * oy;
        }
      }

      // Base-pair rungs: evenly spaced along the axis, each a short tube
      // running straight from strand A's point to strand B's point at
      // that same t, so the rungs visibly bridge the two backbones.
      const perRung = Math.max(1, Math.floor(rungTotal / rungCount));
      for (let r = 0; r < rungCount; r++) {
        const t = (r + 0.5) / rungCount;
        const a = centerAt(t, 0);
        const b = centerAt(t, Math.PI);
        const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
        const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
        const ux = dx / len, uy = dy / len, uz = dz / len;
        // Perpendicular basis around the rung's own axis for a round tube.
        const upHint: [number, number, number] = Math.abs(uy) > 0.9 ? [1, 0, 0] : [0, 1, 0];
        let p1x = uy * upHint[2] - uz * upHint[1];
        let p1y = uz * upHint[0] - ux * upHint[2];
        let p1z = ux * upHint[1] - uy * upHint[0];
        const p1len = Math.sqrt(p1x * p1x + p1y * p1y + p1z * p1z) || 1;
        p1x /= p1len; p1y /= p1len; p1z /= p1len;
        const p2x = uy * p1z - uz * p1y;
        const p2y = uz * p1x - ux * p1z;
        const p2z = ux * p1y - uy * p1x;

        for (let i = 0; i < perRung; i++) {
          const globalI = backboneTotal + r * perRung + i;
          if (globalI >= count) break;
          const i3 = globalI * 3;
          const [hu, hv] = h2(i + r * 97);
          const along = hu * len;
          const angle = hv * Math.PI * 2;
          const rr = Math.sqrt(halton(i + 1, 19)) * rungTubeRadius;
          const ox = Math.cos(angle) * rr;
          const oy = Math.sin(angle) * rr;
          positions[i3] = a[0] + ux * along + p1x * ox + p2x * oy;
          positions[i3 + 1] = a[1] + uy * along + p1y * ox + p2y * oy;
          positions[i3 + 2] = a[2] + uz * along + p1z * ox + p2z * oy;
        }
      }
    } else if (shape === 'ai') {
      // 3D Deep Neural Network (Multi-Layer Perceptron Graph):
      // A classic, authentic deep learning network with 5 vertical layers of glowing
      // neuron nodes interconnected by volumetric synaptic axon filaments.
      // - Layer 0 (Input Layer): 4 neurons at X = -1.50
      // - Layer 1 (Hidden Layer 1): 6 neurons at X = -0.75
      // - Layer 2 (Deep Core Layer): 6 neurons at X = 0.00
      // - Layer 3 (Hidden Layer 3): 6 neurons at X = +0.75
      // - Layer 4 (Output Layer): 4 neurons at X = +1.50
      // Total: 26 spherical neuron cell bodies, 120 inter-layer synaptic connection beams.
      const layerSizes = [4, 6, 6, 6, 4];
      const layerX = [-1.50, -0.75, 0.00, 0.75, 1.50];

      // Generate 3D coordinates for all 26 neurons
      const neurons: [number, number, number][] = [];
      const layerNodeIndices: number[][] = [];

      let currNodeIdx = 0;
      for (let l = 0; l < layerSizes.length; l++) {
        const size = layerSizes[l];
        const lx = layerX[l];
        const indices: number[] = [];
        for (let n = 0; n < size; n++) {
          const spacing = size === 6 ? 0.52 : 0.72;
          const y = (n - (size - 1) / 2.0) * spacing;
          // Subtle 3D parallax depth so layers separate cleanly when rotating
          const z = Math.sin(l * 1.3 + n * 1.7) * 0.28;
          neurons.push([lx, y, z]);
          indices.push(currNodeIdx);
          currNodeIdx++;
        }
        layerNodeIndices.push(indices);
      }

      // Build all synaptic connections bridging adjacent layers (24 + 36 + 36 + 24 = 120 links)
      const links: [number, number][] = [];
      for (let l = 0; l < layerSizes.length - 1; l++) {
        const fromNodes = layerNodeIndices[l];
        const toNodes = layerNodeIndices[l + 1];
        for (let fn = 0; fn < fromNodes.length; fn++) {
          for (let tn = 0; tn < toNodes.length; tn++) {
            links.push([fromNodes[fn], toNodes[tn]]);
          }
        }
      }

      const totalNeurons = neurons.length; // 26
      const totalLinks = links.length;     // 120

      // Budget: 40% of particles for the 26 glowing spherical neuron bodies,
      // 60% for the 120 inter-layer synaptic connection filaments.
      const nodeTotal = Math.floor(count * 0.40);
      const synapseTotal = count - nodeTotal;

      // 1. Spherical Neuron Bodies (40% particles)
      const perNeuron = Math.floor(nodeTotal / totalNeurons);
      for (let n = 0; n < totalNeurons; n++) {
        const [nx, ny, nz] = neurons[n];
        for (let i = 0; i < perNeuron; i++) {
          const globalI = n * perNeuron + i;
          if (globalI >= nodeTotal) break;
          const i3 = globalI * 3;
          const [hu, hv] = h2(i + n * 101);
          const theta = hu * Math.PI * 2;
          const phi = Math.acos(2 * hv - 1);
          // Volume-uniform sphere fill, radius 0.11
          const r = Math.cbrt(halton(i + 1, 7)) * 0.11;
          positions[i3] = nx + r * Math.sin(phi) * Math.cos(theta);
          positions[i3 + 1] = ny + r * Math.cos(phi);
          positions[i3 + 2] = nz + r * Math.sin(phi) * Math.sin(theta);
        }
      }

      // 2. Synaptic Connection Filaments (60% particles)
      const perLink = Math.floor(synapseTotal / totalLinks);
      for (let l = 0; l < totalLinks; l++) {
        const [aIdx, bIdx] = links[l];
        const [ax, ay, az] = neurons[aIdx];
        const [bx, by, bz] = neurons[bIdx];

        const dx = bx - ax;
        const dy = by - ay;
        const dz = bz - az;
        const lenLink = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
        const ux = dx / lenLink;
        const uy = dy / lenLink;
        const uz = dz / lenLink;

        // Normal frame perpendicular to the synaptic link
        const upHint: [number, number, number] = Math.abs(uz) < 0.9 ? [0, 0, 1] : [0, 1, 0];
        let p1x = uy * upHint[2] - uz * upHint[1];
        let p1y = uz * upHint[0] - ux * upHint[2];
        let p1z = ux * upHint[1] - uy * upHint[0];
        const p1len = Math.sqrt(p1x * p1x + p1y * p1y + p1z * p1z) || 1;
        p1x /= p1len; p1y /= p1len; p1z /= p1len;

        const p2x = uy * p1z - uz * p1y;
        const p2y = uz * p1x - ux * p1z;
        const p2z = ux * p1y - uy * p1x;

        for (let i = 0; i < perLink; i++) {
          const globalI = nodeTotal + l * perLink + i;
          if (globalI >= count) break;
          const i3 = globalI * 3;
          const [hu, hv] = h2(i + l * 83);
          const along = hu * lenLink;
          const angle = hv * Math.PI * 2;
          const rWire = Math.sqrt(halton(i + 1, 13)) * 0.024;
          const ox = Math.cos(angle) * rWire;
          const oy = Math.sin(angle) * rWire;

          positions[i3] = ax + ux * along + p1x * ox + p2x * oy;
          positions[i3 + 1] = ay + uy * along + p1y * ox + p2y * oy;
          positions[i3 + 2] = az + uz * along + p1z * ox + p2z * oy;
        }
      }
    } else {
      // 3D Gyroscopic IoT Constellation & Telemetry Matrix:
      // A high-tech, futuristic representation of IoT & Cloud Systems:
      // 1. Central Smart Silicon Microcontroller Chip with 8 radiating bus pins
      // 2. Three grand interlocking gyroscopic orbital telemetry rings (inclined at 0, +55, -55 deg)
      // 3. Six glowing satellite sensor nodes orbiting on the rings
      // 4. Concentric spherical RF wireless telemetry ripple shell (MQTT broadcast)
      // 5. Six high-throughput laser telemetry data beams bridging processor to sensors
      const chipTotal = Math.floor(count * 0.20);
      const ringsTotal = Math.floor(count * 0.38);
      const satsTotal = Math.floor(count * 0.14);
      const rippleTotal = Math.floor(count * 0.12);
      const beamsTotal = count - chipTotal - ringsTotal - satsTotal - rippleTotal;

      // 1. Central Silicon Processor Chip (die + 8 contact pins)
      const chipBody = Math.floor(chipTotal * 0.70);
      const pinTotal = chipTotal - chipBody;
      for (let i = 0; i < chipBody; i++) {
        const i3 = i * 3;
        const [hu, hv] = h2(i);
        const isSurface = halton(i + 1, 5) < 0.65;
        if (isSurface) {
          const face = Math.floor(halton(i + 1, 7) * 6) % 6;
          const u = (hu - 0.5) * 0.72;
          const v = (hv - 0.5) * 0.72;
          const w = 0.18;
          if (face === 0) { positions[i3] = u; positions[i3 + 1] = v; positions[i3 + 2] = w; }
          else if (face === 1) { positions[i3] = u; positions[i3 + 1] = v; positions[i3 + 2] = -w; }
          else if (face === 2) { positions[i3] = u; positions[i3 + 1] = 0.36; positions[i3 + 2] = (v / 0.72) * 0.18; }
          else if (face === 3) { positions[i3] = u; positions[i3 + 1] = -0.36; positions[i3 + 2] = (v / 0.72) * 0.18; }
          else if (face === 4) { positions[i3] = 0.36; positions[i3 + 1] = u; positions[i3 + 2] = (v / 0.72) * 0.18; }
          else { positions[i3] = -0.36; positions[i3 + 1] = u; positions[i3 + 2] = (v / 0.72) * 0.18; }
        } else {
          positions[i3] = (hu - 0.5) * 0.65;
          positions[i3 + 1] = (hv - 0.5) * 0.65;
          positions[i3 + 2] = (halton(i + 1, 11) - 0.5) * 0.28;
        }
      }

      // 8 Radiating Contact Pins
      for (let i = 0; i < pinTotal; i++) {
        const i3 = (chipBody + i) * 3;
        const pinIdx = Math.floor(halton(i + 1, 13) * 8) % 8;
        const ang = pinIdx * (Math.PI / 4.0);
        const [hu, hv] = h2(i + 333);
        const dist = 0.36 + hu * 0.22;
        positions[i3] = Math.cos(ang) * dist - Math.sin(ang) * (hv - 0.5) * 0.05;
        positions[i3 + 1] = Math.sin(ang) * dist + Math.cos(ang) * (hv - 0.5) * 0.05;
        positions[i3 + 2] = (halton(i + 1, 17) - 0.5) * 0.08;
      }

      // 2. Three Interlocking Gyroscopic Orbital Rings
      const rad55 = (55.0 * Math.PI) / 180.0;
      const ringNormals: [number, number, number][] = [
        [0.0, 1.0, 0.0],
        [Math.sin(rad55), Math.cos(rad55), 0.0],
        [-Math.sin(rad55), Math.cos(rad55), 0.0],
      ];
      const ringRadius = 1.70;
      const tubeR = 0.040;
      const perRing = Math.floor(ringsTotal / ringNormals.length);
      const satellites: [number, number, number][] = [];

      for (let rIdx = 0; rIdx < ringNormals.length; rIdx++) {
        const norm = ringNormals[rIdx];
        const nlen = Math.sqrt(norm[0] * norm[0] + norm[1] * norm[1] + norm[2] * norm[2]) || 1;
        const nx = norm[0] / nlen, ny = norm[1] / nlen, nz = norm[2] / nlen;

        const upHint: [number, number, number] = Math.abs(nz) < 0.9 ? [0, 0, 1] : [1, 0, 0];
        let ux = ny * upHint[2] - nz * upHint[1];
        let uy = nz * upHint[0] - nx * upHint[2];
        let uz = nx * upHint[1] - ny * upHint[0];
        const ulen = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1;
        ux /= ulen; uy /= ulen; uz /= ulen;

        const vx = ny * uz - nz * uy;
        const vy = nz * ux - nx * uz;
        const vz = nx * uy - ny * ux;

        // 2 satellites per ring at opposite angles
        const satAngles = [rIdx * 0.50 + 0.2, rIdx * 0.50 + 0.2 + Math.PI];
        for (let s = 0; s < satAngles.length; s++) {
          const sa = satAngles[s];
          satellites.push([
            (ux * Math.cos(sa) + vx * Math.sin(sa)) * ringRadius,
            (uy * Math.cos(sa) + vy * Math.sin(sa)) * ringRadius,
            (uz * Math.cos(sa) + vz * Math.sin(sa)) * ringRadius,
          ]);
        }

        for (let i = 0; i < perRing; i++) {
          const globalI = chipTotal + rIdx * perRing + i;
          if (globalI >= chipTotal + ringsTotal) break;
          const i3 = globalI * 3;
          const [hu, hv] = h2(i + rIdx * 1117);
          const theta = hu * Math.PI * 2;
          const ringPx = (ux * Math.cos(theta) + vx * Math.sin(theta)) * ringRadius;
          const ringPy = (uy * Math.cos(theta) + vy * Math.sin(theta)) * ringRadius;
          const ringPz = (uz * Math.cos(theta) + vz * Math.sin(theta)) * ringRadius;

          const angle = hv * Math.PI * 2;
          const rTube = Math.sqrt(halton(i + 1, 19)) * tubeR;
          const tx = -ux * Math.sin(theta) + vx * Math.cos(theta);
          const ty = -uy * Math.sin(theta) + vy * Math.cos(theta);
          const tz = -uz * Math.sin(theta) + vz * Math.cos(theta);

          const tn2x = ty * nz - tz * ny;
          const tn2y = tz * nx - tx * nz;
          const tn2z = tx * ny - ty * nx;

          const offX = nx * Math.cos(angle) * rTube + tn2x * Math.sin(angle) * rTube;
          const offY = ny * Math.cos(angle) * rTube + tn2y * Math.sin(angle) * rTube;
          const offZ = nz * Math.cos(angle) * rTube + tn2z * Math.sin(angle) * rTube;

          positions[i3] = ringPx + offX;
          positions[i3 + 1] = ringPy + offY;
          positions[i3 + 2] = ringPz + offZ;
        }
      }

      // 3. Six Satellite Sensor Nodes (smart edge devices)
      const satCount = satellites.length;
      const perSat = Math.floor(satsTotal / satCount);
      for (let sIdx = 0; sIdx < satCount; sIdx++) {
        const [sx, sy, sz] = satellites[sIdx];
        for (let i = 0; i < perSat; i++) {
          const globalI = chipTotal + ringsTotal + sIdx * perSat + i;
          if (globalI >= chipTotal + ringsTotal + satsTotal) break;
          const i3 = globalI * 3;
          const [hu, hv] = h2(i + sIdx * 577);
          const theta = hu * Math.PI * 2;
          const phi = Math.acos(2 * hv - 1);
          const r = 0.13 * Math.cbrt(halton(i + 1, 23));
          positions[i3] = sx + r * Math.sin(phi) * Math.cos(theta);
          positions[i3 + 1] = sy + r * Math.cos(phi);
          positions[i3 + 2] = sz + r * Math.sin(phi) * Math.sin(theta);
        }
      }

      // 4. Concentric Spherical RF Wireless Telemetry Ripple Shell (MQTT broadcast at R = 0.95)
      const rippleR = 0.95;
      for (let i = 0; i < rippleTotal; i++) {
        const globalI = chipTotal + ringsTotal + satsTotal + i;
        const i3 = globalI * 3;
        const [hu, hv] = h2(i + 991);
        const theta = hu * Math.PI * 2;
        const phi = Math.acos(2 * hv - 1);
        const r = rippleR + (halton(i + 1, 29) - 0.5) * 0.06;
        positions[i3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = r * Math.cos(phi);
        positions[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      }

      // 5. Telemetry Laser Beams bridging processor to each sensor node
      const perBeam = Math.floor(beamsTotal / satCount);
      for (let sIdx = 0; sIdx < satCount; sIdx++) {
        const [sx, sy, sz] = satellites[sIdx];
        const lenB = Math.sqrt(sx * sx + sy * sy + sz * sz) || 1;
        const uDirX = sx / lenB, uDirY = sy / lenB, uDirZ = sz / lenB;

        const upHint: [number, number, number] = Math.abs(uDirY) < 0.9 ? [0, 1, 0] : [1, 0, 0];
        let p1x = uDirY * upHint[2] - uDirZ * upHint[1];
        let p1y = uDirZ * upHint[0] - uDirX * upHint[2];
        let p1z = uDirX * upHint[1] - uDirY * upHint[0];
        const p1len = Math.sqrt(p1x * p1x + p1y * p1y + p1z * p1z) || 1;
        p1x /= p1len; p1y /= p1len; p1z /= p1len;

        const p2x = uDirY * p1z - uDirZ * p1y;
        const p2y = uDirZ * p1x - uDirX * p1z;
        const p2z = uDirX * p1y - uDirY * p1x;

        for (let i = 0; i < perBeam; i++) {
          const globalI = chipTotal + ringsTotal + satsTotal + rippleTotal + sIdx * perBeam + i;
          if (globalI >= count) break;
          const i3 = globalI * 3;
          const [hu, hv] = h2(i + sIdx * 787);
          const along = 0.48 + hu * (lenB - 0.48 - 0.13);
          const angle = hv * Math.PI * 2;
          const rw = Math.sqrt(halton(i + 1, 31)) * 0.022;
          const ox = Math.cos(angle) * rw;
          const oy = Math.sin(angle) * rw;

          positions[i3] = uDirX * along + p1x * ox + p2x * oy;
          positions[i3 + 1] = uDirY * along + p1y * ox + p2y * oy;
          positions[i3 + 2] = uDirZ * along + p1z * ox + p2z * oy;
        }
      }
    }

    return positions;
  };

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    const scene = new THREE.Scene();
    const isDesktop = () => window.innerWidth >= 1024;
    const isTablet = () => window.innerWidth >= 768 && window.innerWidth < 1024;

    const getResponsiveCameraZ = () => {
      if (isDesktop()) return 7.0;
      const aspect = window.innerHeight > 0 ? window.innerWidth / window.innerHeight : 0.6;
      return isTablet()
        ? Math.max(7.4, 7.0 / Math.max(aspect, 0.72))
        : Math.max(8.4, 7.2 / Math.max(aspect, 0.56));
    };

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = getResponsiveCameraZ();

    // Initialize centered mobile/tablet scale before first frame renders
    if (!isDesktop()) {
      const initScale = isTablet() ? 0.8 : 0.68;
      sceneStateRef.current.targetScale = initScale;
      sceneStateRef.current.currentScale = initScale;
    }

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const initialCoords = generateCoordinates('sphere', particleCount);
    baseCoordsRef.current = new Float32Array(initialCoords);
    targetCoordsRef.current = new Float32Array(initialCoords);
    velocityRef.current = new Float32Array(particleCount * 3);
    repelRef.current = new Float32Array(particleCount * 3);
    repelVelRef.current = new Float32Array(particleCount * 3);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(initialCoords), 3)
    );

    // Per-particle size variance, resting stardust tint (pleasantly subdued so
    // interactive purple particles pop with maximum brilliance), and sparkle attributes.
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const sizeSeed = new Float32Array(particleCount);
    const sparklePhases = new Float32Array(particleCount);
    const glowArray = new Float32Array(particleCount);
    glowRef.current = glowArray;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const [hu, hv] = h2(i);
      // Subdued resting stardust brightness (~0.52 to 0.68) so resting particles
      // stay elegant and quiet while interactive purple flares with blazing contrast.
      const lum = 0.52 + hv * 0.16;
      const coolTint = hu * 0.05;
      colors[i3] = Math.max(0, lum - coolTint * 0.35);
      colors[i3 + 1] = Math.max(0, lum - coolTint * 0.15);
      colors[i3 + 2] = lum;
      sizeSeed[i] = 0.56 + hu * 0.40; // Increased particle size
      sizes[i] = sizeSeed[i];
      sparklePhases[i] = halton(i + 1, 11);
    }
    sizeSeedRef.current = sizeSeed;
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aGlow', new THREE.BufferAttribute(glowArray, 1));
    geometry.setAttribute('aSparklePhase', new THREE.BufferAttribute(sparklePhases, 1));

    // Soft radial sprite with a smooth Gaussian-like falloff — no hard
    // disc edge, which is what makes point clouds look "plastic".
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      gradient.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
      gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.95)');
      gradient.addColorStop(0.45, 'rgba(240, 248, 255, 0.5)');
      gradient.addColorStop(0.72, 'rgba(220, 235, 255, 0.14)');
      gradient.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 128, 128);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.generateMipmaps = false;
    texture.minFilter = THREE.LinearFilter;

    // Custom shader material: lets size vary per-particle (aSize attribute)
    // while still using THREE's size-attenuation-by-distance for depth cues.
    // Handles GPU-accelerated bright sparkling purple glow on cursor interaction.
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: texture },
        uBaseSize: { value: 0.072 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        uTime: { value: 0 },
      },
      vertexShader: `
        attribute float aSize;
        attribute float aGlow;
        attribute float aSparklePhase;
        uniform float uBaseSize;
        uniform float uPixelRatio;
        uniform float uTime;
        varying vec3 vColor;
        varying float vGlow;
        void main() {
          // Shimmering sparkle twinkle
          float s1 = sin(uTime * 24.0 + aSparklePhase * 6.28318);
          float s2 = cos(uTime * 15.0 + aSparklePhase * 17.531);
          float sparkle = 0.82 + 0.45 * (s1 * 0.6 + s2 * 0.4);

          // Sparkling purple palette: electric violet core + diamond lilac highlights
          vec3 neonPurple = vec3(0.84, 0.18, 1.0);
          vec3 diamondLilac = vec3(1.0, 0.62, 1.0);
          float shimmerMix = clamp(s1 * 0.5 + 0.5, 0.0, 1.0);
          vec3 sparkColor = mix(neonPurple, diamondLilac, shimmerMix) * (sparkle * 1.45);

          // Blend resting stardust into bright sparkling purple
          vColor = mix(color, sparkColor, aGlow);
          vGlow = aGlow;

          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float dist = -mvPosition.z;

          // Flare particle size up to +60% when glowing for a vibrant ember look
          float sizeBoost = 1.0 + aGlow * 0.6 * (0.8 + 0.4 * sparkle);
          gl_PointSize = uBaseSize * aSize * sizeBoost * uPixelRatio * (300.0 / max(dist, 0.001));
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        varying vec3 vColor;
        varying float vGlow;
        void main() {
          vec4 tex = texture2D(uTexture, gl_PointCoord);
          gl_FragColor = vec4(vColor * tex.rgb, tex.a);
        }
      `,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particleMesh = new THREE.Points(geometry, material);
    scene.add(particleMesh);

    const raycaster = new THREE.Raycaster();
    const mouseNDC = new THREE.Vector2(-999, -999);
    let isMouseActive = false;

    const handleMouseMove = (e: MouseEvent) => {
      mouseNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
      isMouseActive = true;
      sceneStateRef.current.mouse.targetX = mouseNDC.x * 0.3;
      sceneStateRef.current.mouse.targetY = mouseNDC.y * 0.3;
    };
    const handleMouseLeave = () => { isMouseActive = false; };
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        mouseNDC.x = (touch.clientX / window.innerWidth) * 2 - 1;
        mouseNDC.y = -(touch.clientY / window.innerHeight) * 2 + 1;
        isMouseActive = true;
      }
    };
    const handleTouchEnd = () => { isMouseActive = false; };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? scrollY / totalHeight : 0;
      const currentShape = activeShapeRef.current;

      if (!isDesktop()) {
        // Mobile & Tablet (< 1024px): keep 3D geometry centered horizontally so shapes
        // never clip off portrait edges, gently floating & blending behind content
        const baseScale = isTablet() ? 0.8 : 0.68;
        if (currentShape !== 'sphere') {
          sceneStateRef.current.targetPos.set(0, 0.15, 0);
          sceneStateRef.current.targetScale = isTablet() ? 0.76 : 0.64;
        } else if (progress < 0.16) {
          const t = progress / 0.16;
          sceneStateRef.current.targetPos.set(0, THREE.MathUtils.lerp(0.18, 0.05, t), 0);
          sceneStateRef.current.targetScale = THREE.MathUtils.lerp(baseScale, baseScale + 0.04, t);
        } else if (progress < 0.62) {
          sceneStateRef.current.targetPos.set(0, 0.08, 0);
          sceneStateRef.current.targetScale = isTablet() ? 0.76 : 0.64;
        } else if (progress < 0.85) {
          const t = (progress - 0.62) / 0.23;
          sceneStateRef.current.targetPos.set(0, THREE.MathUtils.lerp(0.08, -0.85, t), 0.2);
          sceneStateRef.current.targetScale = THREE.MathUtils.lerp(isTablet() ? 0.76 : 0.64, isTablet() ? 0.95 : 0.8, t);
        } else {
          sceneStateRef.current.targetPos.set(0, -1.45, 0.35);
          sceneStateRef.current.targetScale = isTablet() ? 1.05 : 0.88;
        }
        return;
      }

      if (currentShape !== 'sphere') {
        // When on our services, place the cube/shape shifted to the left and centered in the sticky column
        sceneStateRef.current.targetPos.set(-2.55, 0.25, 0);
        sceneStateRef.current.targetScale = 0.88;
      } else if (progress < 0.16) {
        const t = progress / 0.16;
        sceneStateRef.current.targetPos.set(THREE.MathUtils.lerp(0, -0.6, t), 0, 0);
        sceneStateRef.current.targetScale = THREE.MathUtils.lerp(0.95, 0.98, t);
      } else if (progress < 0.55) {
        sceneStateRef.current.targetPos.set(-2.55, 0.25, 0);
        sceneStateRef.current.targetScale = 0.88;
      } else if (progress < 0.75) {
        const t = (progress - 0.55) / 0.2;
        sceneStateRef.current.targetPos.set(
          THREE.MathUtils.lerp(-2.55, 1.5, t),
          THREE.MathUtils.lerp(0.25, -0.25, t),
          0
        );
        sceneStateRef.current.targetScale = THREE.MathUtils.lerp(0.88, 0.82, t);
      } else if (progress < 0.88) {
        const t = (progress - 0.75) / 0.13;
        sceneStateRef.current.targetPos.set(
          THREE.MathUtils.lerp(1.5, 0, t),
          THREE.MathUtils.lerp(-0.25, -2.7, t),
          1.0
        );
        sceneStateRef.current.targetScale = THREE.MathUtils.lerp(0.82, 1.85, t);
      } else {
        sceneStateRef.current.targetPos.set(0, -3.5, 1.0);
        sceneStateRef.current.targetScale = 1.8;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.position.z = getResponsiveCameraZ();
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      material.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
      handleScroll();
    };
    window.addEventListener('resize', handleResize);

    let animationId: number;
    const clock = new THREE.Clock();

    // Critically-damped spring constants for morph + repulsion motion.
    // Framerate-independent via exponential decay on deltaTime, which a
    // fixed-fraction lerp (the old `+= delta * 0.07`) is not: at low FPS a
    // flat lerp overshoots and looks jittery; this stays smooth.
    const springResponse = (current: number, target: number, vel: number, dt: number, stiffness: number, damping: number) => {
      const force = (target - current) * stiffness - vel * damping;
      const newVel = vel + force * dt;
      const newPos = current + newVel * dt;
      return [newPos, newVel];
    };

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 1 / 30);
      const elapsedTime = clock.getElapsedTime();
      const state = sceneStateRef.current;

      state.mouse.x += (state.mouse.targetX - state.mouse.x) * 0.06;
      state.mouse.y += (state.mouse.targetY - state.mouse.y) * 0.06;

      state.currentPos.lerp(state.targetPos, 0.06);
      state.currentScale += (state.targetScale - state.currentScale) * 0.06;

      particleMesh.position.x = state.currentPos.x + state.mouse.x * 0.35;
      particleMesh.position.y = state.currentPos.y + state.mouse.y * 0.35;
      particleMesh.position.z = state.currentPos.z;
      particleMesh.scale.setScalar(state.currentScale);

      const shapeRot = shapeRotationRef.current;
      shapeRot.shapeAge += dt;
      // Target rotation for this shape begins at 0 and slowly advances:
      const targetRotY = shapeRot.shapeAge * 0.16;
      // Smoothly blend current rotation toward target (eases to 0 on shape shift, then continues rotating):
      shapeRot.currentY += (targetRotY - shapeRot.currentY) * Math.min(1.0, dt * 6.5);

      particleMesh.rotation.x = 0.38 + Math.sin(shapeRot.shapeAge * 0.08) * 0.06 + state.mouse.y * 0.18;
      particleMesh.rotation.y = shapeRot.currentY + state.mouse.x * 0.25;
      particleMesh.rotation.z = -0.15;

      particleMesh.updateMatrixWorld();

      let localCursor: THREE.Vector3 | null = null;
      if (isMouseActive) {
        raycaster.setFromCamera(mouseNDC, camera);
        const planeNormal = camera.getWorldDirection(new THREE.Vector3()).negate();
        const plane = new THREE.Plane();
        plane.setFromNormalAndCoplanarPoint(planeNormal, particleMesh.position);
        const worldIntersect = new THREE.Vector3();
        if (raycaster.ray.intersectPlane(plane, worldIntersect)) {
          localCursor = worldIntersect.clone();
          particleMesh.worldToLocal(localCursor);
        }
      }

      if (
        baseCoordsRef.current &&
        targetCoordsRef.current &&
        velocityRef.current &&
        repelRef.current &&
        repelVelRef.current
      ) {
        const base = baseCoordsRef.current;
        const target = targetCoordsRef.current;
        const vel = velocityRef.current;
        const repel = repelRef.current;
        const repelVel = repelVelRef.current;
        const posAttr = geometry.attributes.position as THREE.BufferAttribute;
        const positions = posAttr.array as Float32Array;

        const repelRadius = 1.45;
        const repelRadiusSq = repelRadius * repelRadius;
        const maxPush = 1.0;
        const glow = glowRef.current;

        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;

          // Morph: critically-damped spring toward target shape (silky smooth
          // ease, zero vibration/overshoot, framerate-independent).
          for (let k = 0; k < 3; k++) {
            const idx = i3 + k;
            const [p, v] = springResponse(base[idx], target[idx], vel[idx], dt, 32, 11.5);
            base[idx] = p;
            vel[idx] = v;
          }

          // Cursor repulsion target & sparkling purple glow target
          let pushX = 0, pushY = 0, pushZ = 0;
          let targetGlow = 0.0;
          if (localCursor) {
            const dx = base[i3] - localCursor.x;
            const dy = base[i3 + 1] - localCursor.y;
            const dz = (base[i3 + 2] - localCursor.z) * 0.55;
            const distSq = dx * dx + dy * dy + dz * dz;
            if (distSq < repelRadiusSq) {
              const dist = Math.sqrt(distSq);
              const factor = Math.max(0, 1 - dist / repelRadius);
              targetGlow = Math.pow(factor, 0.7); // broad, responsive glow falloff
              const pushForce = factor * factor * maxPush;
              if (dist > 0.0001) {
                pushX = (dx / dist) * pushForce;
                pushY = (dy / dist) * pushForce;
                pushZ = (dz / dist) * pushForce + factor * 0.35;
              } else {
                pushX = pushForce; pushZ = pushForce;
              }
            }
          }

          // Smooth attack and lingering decay for the sparkling purple glow
          if (glow) {
            if (targetGlow > glow[i]) {
              glow[i] += (targetGlow - glow[i]) * Math.min(1.0, dt * 22.0); // fast attack
            } else {
              glow[i] += (0.0 - glow[i]) * Math.min(1.0, dt * 2.8); // lingering sparkling purple wake
              if (glow[i] < 0.001) glow[i] = 0.0;
            }
          }

          const pushed = pushX !== 0 || pushY !== 0 || pushZ !== 0;
          const stiffness = pushed ? 90 : 55;
          const damping = pushed ? 16 : 14;

          const [rx, rvx] = springResponse(repel[i3], pushX, repelVel[i3], dt, stiffness, damping);
          const [ry, rvy] = springResponse(repel[i3 + 1], pushY, repelVel[i3 + 1], dt, stiffness, damping);
          const [rz, rvz] = springResponse(repel[i3 + 2], pushZ, repelVel[i3 + 2], dt, stiffness, damping);
          repel[i3] = rx; repelVel[i3] = rvx;
          repel[i3 + 1] = ry; repelVel[i3 + 1] = rvy;
          repel[i3 + 2] = rz; repelVel[i3 + 2] = rvz;

          positions[i3] = base[i3] + repel[i3];
          positions[i3 + 1] = base[i3 + 1] + repel[i3 + 1];
          positions[i3 + 2] = base[i3 + 2] + repel[i3 + 2];
        }

        posAttr.needsUpdate = true;
        if (glow) {
          (geometry.attributes.aGlow as THREE.BufferAttribute).needsUpdate = true;
        }
      }

      const baseDotSize = window.innerWidth < 768 ? 0.095 : window.innerWidth < 1024 ? 0.105 : 0.12;
      material.uniforms.uBaseSize.value = baseDotSize + Math.sin(elapsedTime * 2.2) * 0.005;
      material.uniforms.uTime.value = elapsedTime;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    targetCoordsRef.current = generateCoordinates(activeShape, particleCount);
    // Reset shape age and clear velocities so shape morphs in smooth and clean from rotation zero
    shapeRotationRef.current.shapeAge = 0;
    if (velocityRef.current) {
      velocityRef.current.fill(0);
    }
    if (activeShape !== 'sphere') {
      if (window.innerWidth >= 1024) {
        sceneStateRef.current.targetPos.set(-2.55, 0.25, 0);
        sceneStateRef.current.targetScale = 0.88;
      } else {
        sceneStateRef.current.targetPos.set(0, 0.15, 0);
        sceneStateRef.current.targetScale = window.innerWidth >= 768 ? 0.76 : 0.64;
      }
    }
  }, [activeShape]);

  return (
    <div
      ref={containerRef}
      className={`${className} opacity-80 md:opacity-90 lg:opacity-100`}
      aria-hidden="true"
    />
  );
};

export default Background3DDome;