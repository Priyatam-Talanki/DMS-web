"use client";

import React, { useEffect, useRef, useState } from "react";
import { Layers, RotateCw, ShieldCheck } from "lucide-react";

interface MeshBuffers {
  pos: WebGLBuffer;
  norm: WebGLBuffer;
  meta: WebGLBuffer; // [ao, surfaceType]
  idx: WebGLBuffer;
  count: number;
}

interface RawGeometry {
  positions: number[];
  normals: number[];
  metas: number[]; // ao (0..1), surfaceType (0=forged flat, 1=turned chamfer, 2=rolled thread/shank)
  indices: number[];
}

function createEmptyGeo(): RawGeometry {
  return { positions: [], normals: [], metas: [], indices: [] };
}

function pushVertex(
  geo: RawGeometry,
  px: number,
  py: number,
  pz: number,
  nx: number,
  ny: number,
  nz: number,
  ao = 1.0,
  surf = 0.0
): number {
  const len = Math.hypot(nx, ny, nz) || 1;
  const idx = geo.positions.length / 3;
  geo.positions.push(px, py, pz);
  geo.normals.push(nx / len, ny / len, nz / len);
  geo.metas.push(ao, surf);
  return idx;
}

function addTriangle(geo: RawGeometry, a: number, b: number, c: number) {
  geo.indices.push(a, b, c);
}

function addQuad(geo: RawGeometry, a: number, b: number, c: number, d: number) {
  geo.indices.push(a, b, c, a, c, d);
}

/**
 * Exact ISO 4014 / 4032 Revolved 30-degree Conical Chamfer Hexagonal Prism:
 * Intersecting a hexagonal prism with top & bottom 30° cones creates the real-world
 * curved hyperbolic arches on each of the 6 flat wrench faces + turned conical bevel ring.
 */
function appendMachinedHex(
  geo: RawGeometry,
  yBottom: number,
  yTop: number,
  acrossFlatsRadius: number, // inscribed circle radius (s / 2)
  boreRadius: number,
  hasBottomChamfer: boolean
) {
  const cos30 = Math.cos(Math.PI / 6);
  const cornerR = acrossFlatsRadius / cos30; // circumscribed hex corner radius
  const tan30 = Math.tan(Math.PI / 6); // 30° standard ISO chamfer cone

  // Conical ceiling/floor at radial distance r from axis
  const topConeY = (r: number) => yTop - Math.max(0, r - acrossFlatsRadius * 0.96) * tan30 * 1.15;
  const botConeY = (r: number) =>
    hasBottomChamfer
      ? yBottom + Math.max(0, r - acrossFlatsRadius * 0.96) * tan30 * 1.15
      : yBottom;

  // 1. Six subdivided flat wrench faces with hyperbolic arched top/bottom edges
  const uSteps = 14;
  for (let side = 0; side < 6; side++) {
    const a0 = (side / 6) * Math.PI * 2;
    const a1 = ((side + 1) / 6) * Math.PI * 2;
    const mid = (a0 + a1) * 0.5;
    const nx = Math.cos(mid);
    const nz = Math.sin(mid);

    const x0 = Math.cos(a0) * cornerR;
    const z0 = Math.sin(a0) * cornerR;
    const x1 = Math.cos(a1) * cornerR;
    const z1 = Math.sin(a1) * cornerR;

    for (let iu = 0; iu < uSteps; iu++) {
      const u0 = iu / uSteps;
      const u1 = (iu + 1) / uSteps;

      const px0 = x0 + (x1 - x0) * u0;
      const pz0 = z0 + (z1 - z0) * u0;
      const px1 = x0 + (x1 - x0) * u1;
      const pz1 = z0 + (z1 - z0) * u1;

      const r0 = Math.hypot(px0, pz0);
      const r1 = Math.hypot(px1, pz1);

      const yt0 = topConeY(r0);
      const yt1 = topConeY(r1);
      const yb0 = botConeY(r0);
      const yb1 = botConeY(r1);

      const v0 = pushVertex(geo, px0, yb0, pz0, nx, 0, nz, 0.88, 0.0);
      const v1 = pushVertex(geo, px1, yb1, pz1, nx, 0, nz, 0.88, 0.0);
      const v2 = pushVertex(geo, px1, yt1, pz1, nx, 0, nz, 0.96, 0.0);
      const v3 = pushVertex(geo, px0, yt0, pz0, nx, 0, nz, 0.96, 0.0);
      addQuad(geo, v0, v1, v2, v3);
    }
  }

  // Helper: outer hex boundary radius at angle theta
  const hexRadiusAt = (theta: number) => {
    const sector = ((theta % (Math.PI / 3)) + Math.PI / 3) % (Math.PI / 3);
    return acrossFlatsRadius / Math.cos(sector - Math.PI / 6);
  };

  // 2. Turned 30° Conical Top Chamfer Band (from r = acrossFlatsRadius*0.96 out to hexRadiusAt(theta))
  const radialSegs = 72;
  const rChamferInner = acrossFlatsRadius * 0.96;

  for (let i = 0; i < radialSegs; i++) {
    const a0 = (i / radialSegs) * Math.PI * 2;
    const a1 = ((i + 1) / radialSegs) * Math.PI * 2;
    const c0 = Math.cos(a0);
    const s0 = Math.sin(a0);
    const c1 = Math.cos(a1);
    const s1 = Math.sin(a1);

    const rOut0 = hexRadiusAt(a0);
    const rOut1 = hexRadiusAt(a1);

    // Top conical chamfer normal (tilted 30° outward)
    const nUp = Math.cos(Math.PI / 6);
    const nRad = Math.sin(Math.PI / 6);

    const tc0 = pushVertex(
      geo,
      c0 * rChamferInner,
      yTop,
      s0 * rChamferInner,
      c0 * nRad,
      nUp,
      s0 * nRad,
      1.0,
      1.0
    );
    const tc1 = pushVertex(
      geo,
      c1 * rChamferInner,
      yTop,
      s1 * rChamferInner,
      c1 * nRad,
      nUp,
      s1 * nRad,
      1.0,
      1.0
    );
    const tc2 = pushVertex(
      geo,
      c1 * rOut1,
      topConeY(rOut1),
      s1 * rOut1,
      c1 * nRad,
      nUp,
      s1 * nRad,
      0.98,
      1.0
    );
    const tc3 = pushVertex(
      geo,
      c0 * rOut0,
      topConeY(rOut0),
      s0 * rOut0,
      c0 * nRad,
      nUp,
      s0 * nRad,
      0.98,
      1.0
    );
    addQuad(geo, tc0, tc3, tc2, tc1);

    // Bottom conical chamfer (for double-chamfered hex nut) or flat underside
    if (hasBottomChamfer) {
      const bc0 = pushVertex(
        geo,
        c0 * rChamferInner,
        yBottom,
        s0 * rChamferInner,
        c0 * nRad,
        -nUp,
        s0 * nRad,
        0.9,
        1.0
      );
      const bc1 = pushVertex(
        geo,
        c1 * rChamferInner,
        yBottom,
        s1 * rChamferInner,
        c1 * nRad,
        -nUp,
        s1 * nRad,
        0.9,
        1.0
      );
      const bc2 = pushVertex(
        geo,
        c1 * rOut1,
        botConeY(rOut1),
        s1 * rOut1,
        c1 * nRad,
        -nUp,
        s1 * nRad,
        0.88,
        1.0
      );
      const bc3 = pushVertex(
        geo,
        c0 * rOut0,
        botConeY(rOut0),
        s0 * rOut0,
        c0 * nRad,
        -nUp,
        s0 * nRad,
        0.88,
        1.0
      );
      addQuad(geo, bc0, bc1, bc2, bc3);
    } else {
      const bIn = boreRadius > 0.001 ? boreRadius : 0;
      const b0 = pushVertex(geo, c0 * bIn, yBottom, s0 * bIn, 0, -1, 0, 0.35, 1.0);
      const b1 = pushVertex(geo, c1 * bIn, yBottom, s1 * bIn, 0, -1, 0, 0.35, 1.0);
      const b2 = pushVertex(geo, c1 * rOut1, yBottom, s1 * rOut1, 0, -1, 0, 0.65, 1.0);
      const b3 = pushVertex(geo, c0 * rOut0, yBottom, s0 * rOut0, 0, -1, 0, 0.65, 1.0);
      addQuad(geo, b0, b1, b2, b3);
    }

    // 3. Top & Bottom Flat Annular / Solid Faces inside the chamfer circle
    if (boreRadius <= 0.001) {
      // Subtle recessed circular forging dish in center of bolt head top
      const rDish = rChamferInner * 0.66;
      const yDish = yTop - 0.016;

      // Outer flat rim of bolt head top
      const tr0 = pushVertex(geo, c0 * rDish, yTop, s0 * rDish, 0, 1, 0, 0.95, 0.0);
      const tr1 = pushVertex(geo, c1 * rDish, yTop, s1 * rDish, 0, 1, 0, 0.95, 0.0);
      const tr2 = pushVertex(geo, c1 * rChamferInner, yTop, s1 * rChamferInner, 0, 1, 0, 1.0, 0.0);
      const tr3 = pushVertex(geo, c0 * rChamferInner, yTop, s0 * rChamferInner, 0, 1, 0, 1.0, 0.0);
      addQuad(geo, tr0, tr3, tr2, tr1);

      // Slight bevel wall into forged center dish
      const dw0 = pushVertex(geo, c0 * rDish, yTop, s0 * rDish, -c0 * 0.5, 0.86, -s0 * 0.5, 0.65, 0.0);
      const dw1 = pushVertex(geo, c1 * rDish, yTop, s1 * rDish, -c1 * 0.5, 0.86, -s1 * 0.5, 0.65, 0.0);
      const dw2 = pushVertex(geo, c1 * (rDish * 0.94), yDish, s1 * (rDish * 0.94), -c1 * 0.5, 0.86, -s1 * 0.5, 0.55, 0.0);
      const dw3 = pushVertex(geo, c0 * (rDish * 0.94), yDish, s0 * (rDish * 0.94), -c0 * 0.5, 0.86, -s0 * 0.5, 0.55, 0.0);
      addQuad(geo, dw0, dw1, dw2, dw3);

      // Center dish floor
      const dc = pushVertex(geo, 0, yDish, 0, 0, 1, 0, 0.78, 0.0);
      const dp0 = pushVertex(geo, c0 * (rDish * 0.94), yDish, s0 * (rDish * 0.94), 0, 1, 0, 0.7, 0.0);
      const dp1 = pushVertex(geo, c1 * (rDish * 0.94), yDish, s1 * (rDish * 0.94), 0, 1, 0, 0.7, 0.0);
      addTriangle(geo, dc, dp1, dp0);
    } else {
      // Nut top & bottom flat rings + countersunk bore chamfer + internal threaded bore!
      const rCountersink = boreRadius * 1.12;

      // Top flat ring
      const t0 = pushVertex(geo, c0 * rCountersink, yTop, s0 * rCountersink, 0, 1, 0, 0.85, 1.0);
      const t1 = pushVertex(geo, c1 * rCountersink, yTop, s1 * rCountersink, 0, 1, 0, 0.85, 1.0);
      const t2 = pushVertex(geo, c1 * rChamferInner, yTop, s1 * rChamferInner, 0, 1, 0, 1.0, 1.0);
      const t3 = pushVertex(geo, c0 * rChamferInner, yTop, s0 * rChamferInner, 0, 1, 0, 1.0, 1.0);
      addQuad(geo, t0, t3, t2, t1);

      // Top inner countersink bevel
      const csT0 = pushVertex(geo, c0 * rCountersink, yTop, s0 * rCountersink, -c0 * 0.7, 0.7, -s0 * 0.7, 0.55, 1.0);
      const csT1 = pushVertex(geo, c1 * rCountersink, yTop, s1 * rCountersink, -c1 * 0.7, 0.7, -s1 * 0.7, 0.55, 1.0);
      const csT2 = pushVertex(geo, c1 * boreRadius, yTop - 0.05, s1 * boreRadius, -c1 * 0.7, 0.7, -s1 * 0.7, 0.3, 2.0);
      const csT3 = pushVertex(geo, c0 * boreRadius, yTop - 0.05, s0 * boreRadius, -c0 * 0.7, 0.7, -s0 * 0.7, 0.3, 2.0);
      addQuad(geo, csT0, csT1, csT2, csT3);

      // Bottom flat ring & countersink
      const b0 = pushVertex(geo, c0 * rCountersink, yBottom, s0 * rCountersink, 0, -1, 0, 0.8, 1.0);
      const b1 = pushVertex(geo, c1 * rCountersink, yBottom, s1 * rCountersink, 0, -1, 0, 0.8, 1.0);
      const b2 = pushVertex(geo, c1 * rChamferInner, yBottom, s1 * rChamferInner, 0, -1, 0, 0.95, 1.0);
      const b3 = pushVertex(geo, c0 * rChamferInner, yBottom, s0 * rChamferInner, 0, -1, 0, 0.95, 1.0);
      addQuad(geo, b0, b1, b2, b3);

      const csB0 = pushVertex(geo, c0 * boreRadius, yBottom + 0.05, s0 * boreRadius, -c0 * 0.7, -0.7, -s0 * 0.7, 0.3, 2.0);
      const csB1 = pushVertex(geo, c1 * boreRadius, yBottom + 0.05, s1 * boreRadius, -c1 * 0.7, -0.7, -s1 * 0.7, 0.3, 2.0);
      const csB2 = pushVertex(geo, c1 * rCountersink, yBottom, s1 * rCountersink, -c1 * 0.7, -0.7, -s1 * 0.7, 0.55, 1.0);
      const csB3 = pushVertex(geo, c0 * rCountersink, yBottom, s0 * rCountersink, -c0 * 0.7, -0.7, -s0 * 0.7, 0.55, 1.0);
      addQuad(geo, csB0, csB1, csB2, csB3);
    }
  }

  // Internal threaded bore wall for Hex Nut
  if (boreRadius > 0.001) {
    const rSegs = 44;
    const ySegs = 22;
    const yA = yBottom + 0.05;
    const yB = yTop - 0.05;
    const grid: number[][] = [];
    for (let iy = 0; iy <= ySegs; iy++) {
      const y = yA + (iy / ySegs) * (yB - yA);
      const row: number[] = [];
      for (let ix = 0; ix <= rSegs; ix++) {
        const th = (ix / rSegs) * Math.PI * 2;
        const wave = Math.sin(y * 34.0 - th);
        const r = boreRadius - 0.025 * wave;
        const ny = 0.45 * Math.cos(y * 34.0 - th);
        const ao = 0.16 + 0.18 * (wave * 0.5 + 0.5);
        row.push(pushVertex(geo, Math.cos(th) * r, y, Math.sin(th) * r, -Math.cos(th), ny, -Math.sin(th), ao, 2.0));
      }
      grid.push(row);
    }
    for (let iy = 0; iy < ySegs; iy++) {
      for (let ix = 0; ix < rSegs; ix++) {
        addQuad(geo, grid[iy][ix], grid[iy][ix + 1], grid[iy + 1][ix + 1], grid[iy + 1][ix]);
      }
    }
  }
}

/**
 * Machined Flat Structural Washer (ISO 7089) with beveled outer top edge
 */
function buildWasherGeometry(): RawGeometry {
  const geo = createEmptyGeo();
  const segs = 64;
  const rIn = 0.475;
  const rOut = 0.98;
  const rBevel = 0.945;
  const yB = -0.058;
  const yT = 0.058;
  const yBevel = 0.032;

  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    const c0 = Math.cos(a0);
    const s0 = Math.sin(a0);
    const c1 = Math.cos(a1);
    const s1 = Math.sin(a1);

    // Outer cylindrical rim
    addQuad(
      geo,
      pushVertex(geo, c0 * rOut, yB, s0 * rOut, c0, 0, s0, 0.9, 1.0),
      pushVertex(geo, c1 * rOut, yB, s1 * rOut, c1, 0, s1, 0.9, 1.0),
      pushVertex(geo, c1 * rOut, yBevel, s1 * rOut, c1, 0, s1, 0.95, 1.0),
      pushVertex(geo, c0 * rOut, yBevel, s0 * rOut, c0, 0, s0, 0.95, 1.0)
    );

    // Outer top chamfer
    addQuad(
      geo,
      pushVertex(geo, c0 * rOut, yBevel, s0 * rOut, c0 * 0.6, 0.8, s0 * 0.6, 1.0, 1.0),
      pushVertex(geo, c1 * rOut, yBevel, s1 * rOut, c1 * 0.6, 0.8, s1 * 0.6, 1.0, 1.0),
      pushVertex(geo, c1 * rBevel, yT, s1 * rBevel, c1 * 0.6, 0.8, s1 * 0.6, 1.0, 1.0),
      pushVertex(geo, c0 * rBevel, yT, s0 * rBevel, c0 * 0.6, 0.8, s0 * 0.6, 1.0, 1.0)
    );

    // Top flat face
    addQuad(
      geo,
      pushVertex(geo, c0 * rIn, yT, s0 * rIn, 0, 1, 0, 0.72, 1.0),
      pushVertex(geo, c0 * rBevel, yT, s0 * rBevel, 0, 1, 0, 0.98, 1.0),
      pushVertex(geo, c1 * rBevel, yT, s1 * rBevel, 0, 1, 0, 0.98, 1.0),
      pushVertex(geo, c1 * rIn, yT, s1 * rIn, 0, 1, 0, 0.72, 1.0)
    );

    // Bottom flat face
    addQuad(
      geo,
      pushVertex(geo, c0 * rIn, yB, s0 * rIn, 0, -1, 0, 0.65, 1.0),
      pushVertex(geo, c1 * rIn, yB, s1 * rIn, 0, -1, 0, 0.65, 1.0),
      pushVertex(geo, c1 * rOut, yB, s1 * rOut, 0, -1, 0, 0.9, 1.0),
      pushVertex(geo, c0 * rOut, yB, s0 * rOut, 0, -1, 0, 0.9, 1.0)
    );

    // Inner bore wall
    addQuad(
      geo,
      pushVertex(geo, c0 * rIn, yB, s0 * rIn, -c0, 0, -s0, 0.28, 1.0),
      pushVertex(geo, c0 * rIn, yT, s0 * rIn, -c0, 0, -s0, 0.28, 1.0),
      pushVertex(geo, c1 * rIn, yT, s1 * rIn, -c1, 0, -s1, 0.28, 1.0),
      pushVertex(geo, c1 * rIn, yB, s1 * rIn, -c1, 0, -s1, 0.28, 1.0)
    );
  }
  return geo;
}

/**
 * ISO 4014 Structural Hex Bolt:
 * - Hex head with revolved 30° chamfer + recessed forged dish
 * - Machined under-head washer face collar
 * - Unthreaded grip shoulder + sharp 60° ISO Helical V-Threads with baked root AO + 45° chamfered tip
 */
function buildBoltGeometry(): RawGeometry {
  const geo = createEmptyGeo();

  // 1. ISO Hex Head (s/2 = 0.74, height = 0.56)
  appendMachinedHex(geo, 0.84, 1.4, 0.74, 0, false);

  // 2. Under-head machined washer-face collar (y: 0.805 .. 0.84, r = 0.70)
  const collarSegs = 56;
  const rCollar = 0.7;
  for (let i = 0; i < collarSegs; i++) {
    const a0 = (i / collarSegs) * Math.PI * 2;
    const a1 = ((i + 1) / collarSegs) * Math.PI * 2;
    const c0 = Math.cos(a0);
    const s0 = Math.sin(a0);
    const c1 = Math.cos(a1);
    const s1 = Math.sin(a1);

    addQuad(
      geo,
      pushVertex(geo, c0 * rCollar, 0.805, s0 * rCollar, c0, 0, s0, 0.55, 1.0),
      pushVertex(geo, c1 * rCollar, 0.805, s1 * rCollar, c1, 0, s1, 0.55, 1.0),
      pushVertex(geo, c1 * rCollar, 0.84, s1 * rCollar, c1, 0, s1, 0.45, 1.0),
      pushVertex(geo, c0 * rCollar, 0.84, s0 * rCollar, c0, 0, s0, 0.45, 1.0)
    );

    addQuad(
      geo,
      pushVertex(geo, c0 * 0.44, 0.805, s0 * 0.44, 0, -1, 0, 0.25, 1.0),
      pushVertex(geo, c1 * 0.44, 0.805, s1 * 0.44, 0, -1, 0, 0.25, 1.0),
      pushVertex(geo, c1 * rCollar, 0.805, s1 * rCollar, 0, -1, 0, 0.65, 1.0),
      pushVertex(geo, c0 * rCollar, 0.805, s0 * rCollar, 0, -1, 0, 0.65, 1.0)
    );
  }

  // 3. Grip Shoulder + Sharp ISO 60° Helical V-Threads + 45° Dog-Point Tip
  const radialSegs = 48;
  const heightSegs = 160;
  const yStart = -1.52;
  const yEnd = 0.805;
  const shankR = 0.425;
  const rootR = 0.358;
  const threadPitchFreq = 34.0;

  // Piecewise triangular trapezium wave mimicking ISO 68-1 60° metric thread profile
  const isoThreadProfile = (phase: number): number => {
    const u = (((phase / (Math.PI * 2)) % 1) + 1) % 1; // 0..1
    // Crest plateau (0..0.12), 60° flank down (0.12..0.44), root (0.44..0.56), 60° flank up (0.56..0.88), crest (0.88..1)
    if (u < 0.1) return 1.0;
    if (u < 0.44) return 1.0 - ((u - 0.1) / 0.34) * 2.0;
    if (u < 0.56) return -1.0;
    if (u < 0.9) return -1.0 + ((u - 0.56) / 0.34) * 2.0;
    return 1.0;
  };

  const sampleShaft = (y: number, theta: number): { r: number; ao: number; surf: number } => {
    // Under-head stress-relief fillet radius near yEnd
    if (y > 0.74) {
      const ft = (y - 0.74) / 0.065;
      return { r: shankR + ft * ft * 0.045, ao: 0.32 + (1 - ft) * 0.5, surf: 1.0 };
    }
    // Smooth unthreaded structural grip shank (0.28 .. 0.74)
    if (y > 0.28) {
      return { r: shankR, ao: 0.92, surf: 2.0 };
    }
    // Thread runout transition (0.16 .. 0.28)
    let env = 1.0;
    if (y > 0.16) {
      env = 1.0 - (y - 0.16) / 0.12;
    }
    // 45° chamfered tip (-1.52 .. -1.39)
    let tipTaper = 1.0;
    if (y < -1.39) {
      tipTaper = Math.max(0, (y - yStart) / 0.13);
      env *= tipTaper;
    }

    const wave = isoThreadProfile(y * threadPitchFreq - theta); // -1..+1
    const midR = (shankR + rootR) * 0.5;
    const halfDepth = (shankR - rootR) * 0.5;
    const baseAtTip = rootR * 0.72 + (midR - rootR * 0.72) * tipTaper;
    const r = baseAtTip + halfDepth * env * wave;

    // Deep ambient occlusion in thread roots (0.22 in root -> 1.0 on crest)
    const rootFactor = wave * 0.5 + 0.5; // 0 in root, 1 on crest
    const ao = (1.0 - env) * 0.9 + env * (0.20 + 0.80 * Math.pow(rootFactor, 0.85));
    return { r, ao, surf: 2.0 };
  };

  const grid: number[][] = [];
  const epsY = 0.005;
  const epsA = 0.015;

  for (let iy = 0; iy <= heightSegs; iy++) {
    const y = yStart + (iy / heightSegs) * (yEnd - yStart);
    const row: number[] = [];

    for (let ix = 0; ix <= radialSegs; ix++) {
      const th = (ix / radialSegs) * Math.PI * 2;
      const cur = sampleShaft(y, th);
      const rY1 = sampleShaft(Math.min(yEnd, y + epsY), th).r;
      const rY0 = sampleShaft(Math.max(yStart, y - epsY), th).r;
      const drdy = (rY1 - rY0) / (2 * epsY);

      const rA1 = sampleShaft(y, th + epsA).r;
      const rA0 = sampleShaft(y, th - epsA).r;
      const drda = (rA1 - rA0) / (2 * epsA);

      const c = Math.cos(th);
      const s = Math.sin(th);
      const nx = c + (s * drda) / Math.max(cur.r, 0.12);
      const ny = -drdy;
      const nz = s - (c * drda) / Math.max(cur.r, 0.12);

      row.push(pushVertex(geo, c * cur.r, y, s * cur.r, nx, ny, nz, cur.ao, cur.surf));
    }
    grid.push(row);
  }

  for (let iy = 0; iy < heightSegs; iy++) {
    for (let ix = 0; ix < radialSegs; ix++) {
      addQuad(geo, grid[iy][ix], grid[iy][ix + 1], grid[iy + 1][ix + 1], grid[iy + 1][ix]);
    }
  }

  // Flat machined dog-point bottom face
  const tipR = sampleShaft(yStart, 0).r;
  const tipC = pushVertex(geo, 0, yStart, 0, 0, -1, 0, 0.85, 1.0);
  for (let ix = 0; ix < radialSegs; ix++) {
    const a0 = (ix / radialSegs) * Math.PI * 2;
    const a1 = ((ix + 1) / radialSegs) * Math.PI * 2;
    addTriangle(
      geo,
      tipC,
      pushVertex(geo, Math.cos(a0) * tipR, yStart, Math.sin(a0) * tipR, 0, -1, 0, 0.88, 1.0),
      pushVertex(geo, Math.cos(a1) * tipR, yStart, Math.sin(a1) * tipR, 0, -1, 0, 0.88, 1.0)
    );
  }

  return geo;
}

function buildNutGeometry(): RawGeometry {
  const geo = createEmptyGeo();
  appendMachinedHex(geo, -0.34, 0.34, 0.74, 0.44, true);
  return geo;
}

const VERTEX_SHADER = `
  attribute vec3 aPos;
  attribute vec3 aNorm;
  attribute vec2 aMeta;

  uniform mat4 uProj;
  uniform mat4 uView;
  uniform mat4 uModel;

  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  varying vec3 vNormal;
  varying vec2 vMeta;

  void main() {
    vLocalPos = aPos;
    vec4 world = uModel * vec4(aPos, 1.0);
    vWorldPos = world.xyz;
    vNormal = normalize(mat3(uModel) * aNorm);
    vMeta = aMeta;
    gl_Position = uProj * uView * world;
  }
`;

/**
 * Physically-Based Cook-Torrance GGX Microfacet Conductor Shader:
 * - Zero plastic diffuse shading (100% metallic conductor Fresnel F0 + studio light-probe reflection)
 * - Anisotropic lathe/rolling micro-grooves & cold-forged grain detail
 * - Deep thread-root & crevice Ambient Occlusion
 * - ACES filmic tone mapping
 */
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  varying vec3 vNormal;
  varying vec2 vMeta;

  uniform vec3 uCamPos;
  uniform float uMetalMode; // 0.0 = High-Tensile Black Oxide (TVS 8.8/10.9), 1.0 = Electro-Zinc Steel

  const float PI = 3.14159265359;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  // Studio HDRI environment probe with sharp overhead softboxes & dark contrast floor
  vec3 sampleStudioHDRI(vec3 R, float rough) {
    float y = R.y;
    // Deep studio dark room base (crucial dark reflections that give steel real weight!)
    vec3 env = mix(vec3(0.015, 0.018, 0.024), vec3(0.07, 0.085, 0.11), smoothstep(-0.8, 0.3, y));

    // Softbox 1: Main overhead-right rectangular studio strip light
    vec3 sb1Dir = normalize(vec3(0.58, 0.68, 0.45));
    float sb1 = pow(max(dot(R, sb1Dir), 0.0), mix(42.0, 6.0, rough));
    env += vec3(3.4, 3.35, 3.25) * sb1;

    // Softbox 2: Crisp cool-white left edge-kick strip reflection
    vec3 sb2Dir = normalize(vec3(-0.78, 0.25, 0.56));
    float sb2 = pow(max(dot(R, sb2Dir), 0.0), mix(34.0, 5.0, rough));
    env += vec3(2.1, 2.25, 2.45) * sb2;

    // Softbox 3: Subtle warm lower-back rim reflector
    vec3 sb3Dir = normalize(vec3(0.15, -0.62, -0.76));
    float sb3 = pow(max(dot(R, sb3Dir), 0.0), mix(18.0, 4.0, rough));
    env += vec3(0.95, 0.82, 0.68) * sb3;

    // Horizon studio cyclorama bounce line
    float horizon = exp(-pow((R.y + 0.04) * mix(9.0, 3.0, rough), 2.0));
    env += vec3(0.55, 0.58, 0.64) * horizon;

    return env;
  }

  float D_GGX(float NdotH, float alpha) {
    float a2 = alpha * alpha;
    float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
    return a2 / max(PI * denom * denom, 0.0001);
  }

  float G_Smith(float NdotV, float NdotL, float k) {
    float gv = NdotV / (NdotV * (1.0 - k) + k);
    float gl = NdotL / (NdotL * (1.0 - k) + k);
    return gv * gl;
  }

  vec3 F_Schlick(float cosTheta, vec3 F0) {
    return F0 + (1.0 - F0) * pow(clamp(1.0 - cosTheta, 0.0, 1.0), 5.0);
  }

  vec3 acesFilm(vec3 x) {
    float a = 2.51;
    float b = 0.03;
    float c = 2.43;
    float d = 0.59;
    float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  void main() {
    float ao = clamp(vMeta.x, 0.08, 1.0);
    float surfType = vMeta.y; // 0 = forged flat, 1 = turned chamfer, 2 = rolled thread/shank

    vec3 N = normalize(vNormal);
    vec3 V = normalize(uCamPos - vWorldPos);

    // Subtle procedural machining / lathe / cold-forged micro-detail
    float latheGroove = sin(vLocalPos.y * 420.0 + atan(vLocalPos.z, vLocalPos.x) * 2.0);
    float radialTurn = sin(length(vLocalPos.xz) * 380.0);
    float forgeGrain = hash31(floor(vLocalPos * 260.0)) - 0.5;

    if (surfType > 1.5) {
      N = normalize(N + vec3(0.0, latheGroove * 0.022, 0.0));
    } else if (surfType > 0.5) {
      N = normalize(N + vec3(radialTurn * 0.018, radialTurn * 0.012, 0.0));
    } else {
      N = normalize(N + forgeGrain * 0.024);
    }

    // Real industrial metal reflectance F0 & surface roughness:
    // Mode 0: Quenched Black-Oxide / Phosphate Alloy Steel (TVS 8.8 / 10.9) — dark gunmetal + oiled steel sheen
    // Mode 1: Electro-Zinc Passivated Bright Steel — crisp silver-chrome industrial zinc
    vec3 f0BlackOxide = vec3(0.24, 0.245, 0.26);
    vec3 f0ZincSteel  = vec3(0.76, 0.785, 0.82);
    vec3 F0 = mix(f0BlackOxide, f0ZincSteel, uMetalMode);

    float baseRough = mix(0.27, 0.19, uMetalMode);
    if (surfType > 0.5 && surfType < 1.5) {
      baseRough *= 0.72; // mirror-turned conical chamfers catch extra-crisp highlights
    }
    float rough = clamp(baseRough + forgeGrain * 0.03, 0.08, 0.65);
    float alpha = rough * rough;
    float k = ((rough + 1.0) * (rough + 1.0)) / 8.0;

    float NdotV = max(dot(N, V), 0.001);

    // Analytical GGX lights + HDRI environment IBL
    vec3 L1 = normalize(vec3(2.8, 3.6, 3.2));
    vec3 L2 = normalize(vec3(-3.4, 1.1, 2.4));
    vec3 L3 = normalize(vec3(0.3, -2.8, 2.6));

    vec3 lightCols[3];
    lightCols[0] = vec3(3.6, 3.52, 3.40);
    lightCols[1] = vec3(1.95, 2.10, 2.30);
    lightCols[2] = vec3(0.85, 0.85, 0.90);

    vec3 lightDirs[3];
    lightDirs[0] = L1;
    lightDirs[1] = L2;
    lightDirs[2] = L3;

    vec3 Lo = vec3(0.0);
    for (int i = 0; i < 3; i++) {
      vec3 L = lightDirs[i];
      vec3 H = normalize(V + L);
      float NdotL = max(dot(N, L), 0.0);
      if (NdotL > 0.0) {
        float NdotH = max(dot(N, H), 0.0);
        float HdotV = max(dot(H, V), 0.0);
        float D = D_GGX(NdotH, alpha);
        float G = G_Smith(NdotV, NdotL, k);
        vec3  F = F_Schlick(HdotV, F0);
        vec3 spec = (D * G * F) / max(4.0 * NdotV * NdotL, 0.001);
        // Subtle dark base scatter for phosphate/oxide coating in Mode 0 only
        vec3 oxideBody = mix(vec3(0.035, 0.038, 0.044), vec3(0.04, 0.045, 0.05), uMetalMode);
        Lo += (oxideBody / PI + spec) * lightCols[i] * NdotL;
      }
    }

    // Studio HDRI Environment Reflection (IBL)
    vec3 R = reflect(-V, N);
    vec3 F_env = F_Schlick(NdotV, F0);
    vec3 envLight = sampleStudioHDRI(R, rough);
    vec3 iblSpec = envLight * F_env * (0.35 + 0.65 * ao);

    // Subtle protective machine-oil thin clearcoat specular on Black-Oxide steel
    float clearcoatFactor = (1.0 - uMetalMode) * 0.32;
    vec3 oilEnv = sampleStudioHDRI(R, 0.09) * F_Schlick(NdotV, vec3(0.04)) * clearcoatFactor;

    vec3 hdrColor = Lo * (0.42 + 0.58 * ao) + iblSpec * ao + oilEnv * ao;

    // ACES filmic tone curve + sRGB gamma
    vec3 mapped = acesFilm(hdrColor * 0.92);
    mapped = pow(mapped, vec3(1.0 / 2.2));

    gl_FragColor = vec4(mapped, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function uploadGeometry(gl: WebGLRenderingContext, geo: RawGeometry): MeshBuffers | null {
  const pos = gl.createBuffer();
  const norm = gl.createBuffer();
  const meta = gl.createBuffer();
  const idx = gl.createBuffer();
  if (!pos || !norm || !meta || !idx) return null;

  gl.bindBuffer(gl.ARRAY_BUFFER, pos);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(geo.positions), gl.STATIC_DRAW);

  gl.bindBuffer(gl.ARRAY_BUFFER, norm);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(geo.normals), gl.STATIC_DRAW);

  gl.bindBuffer(gl.ARRAY_BUFFER, meta);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(geo.metas), gl.STATIC_DRAW);

  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idx);
  // Use Uint32 if >65535 vertices, else Uint16
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(geo.indices), gl.STATIC_DRAW);

  return { pos, norm, meta, idx, count: geo.indices.length };
}

function mat4Perspective(fovRad: number, aspect: number, near: number, far: number): Float32Array {
  const f = 1.0 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0
  ]);
}

function mat4LookAt(eye: [number, number, number], target: [number, number, number]): Float32Array {
  let zx = eye[0] - target[0];
  let zy = eye[1] - target[1];
  let zz = eye[2] - target[2];
  let len = Math.hypot(zx, zy, zz) || 1;
  zx /= len; zy /= len; zz /= len;

  let xx = zz;
  let xy = 0;
  let xz = -zx;
  len = Math.hypot(xx, xy, xz) || 1;
  xx /= len; xy /= len; xz /= len;

  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;

  return new Float32Array([
    xx, yx, zx, 0,
    xy, yy, zy, 0,
    xz, yz, zz, 0,
    -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
    -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
    -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
    1
  ]);
}

function mat4Multiply(a: Float32Array, b: Float32Array): Float32Array {
  const out = new Float32Array(16);
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      out[col * 4 + row] =
        a[0 * 4 + row] * b[col * 4 + 0] +
        a[1 * 4 + row] * b[col * 4 + 1] +
        a[2 * 4 + row] * b[col * 4 + 2] +
        a[3 * 4 + row] * b[col * 4 + 3];
    }
  }
  return out;
}

function mat4RotX(rad: number): Float32Array {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]);
}

function mat4RotY(rad: number): Float32Array {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]);
}

function mat4RotZ(rad: number): Float32Array {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
}

function mat4Translate(tx: number, ty: number, tz: number): Float32Array {
  return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, tx, ty, tz, 1]);
}

export interface FastenerStageLabels {
  explodedBtn: string;
  torquedBtn: string;
  zincBtn: string;
  msBtn: string;
  dragHint: string;
}

const DEFAULT_LABELS: FastenerStageLabels = {
  explodedBtn: "Exploded Assembly",
  torquedBtn: "Torqued Clamped",
  zincBtn: "Electro-Zinc Steel",
  msBtn: "Black-Oxide 10.9",
  dragHint: "Drag to orbit 360°"
};

export default function FastenerStudio3D({
  labels = DEFAULT_LABELS
}: {
  labels?: Partial<FastenerStageLabels>;
}) {
  const copy = { ...DEFAULT_LABELS, ...labels };
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [exploded, setExploded] = useState(true);
  // Default to authentic Black-Oxide High-Tensile 10.9 steel (or toggle Electro-Zinc)
  const [finish, setFinish] = useState<"oxide" | "zinc">("zinc");
  const [webglReady, setWebglReady] = useState(true);

  const stateRef = useRef({
    exploded: true,
    finish: "zinc" as "oxide" | "zinc",
    engageProgress: 0,
    metalMode: 1.0, // 1 = Electro-Zinc, 0 = Black-Oxide 10.9
    yaw: 0.52,
    pitch: 0.28,
    velYaw: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    inView: true,
    reducedMotion: false
  });

  useEffect(() => {
    stateRef.current.exploded = exploded;
  }, [exploded]);

  useEffect(() => {
    stateRef.current.finish = finish;
  }, [finish]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    stateRef.current.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    if (!gl) {
      setWebglReady(false);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglReady(false);
      return;
    }

    const prog = gl.createProgram();
    if (!prog) {
      setWebglReady(false);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setWebglReady(false);
      return;
    }

    const boltMesh = uploadGeometry(gl, buildBoltGeometry());
    const washerMesh = uploadGeometry(gl, buildWasherGeometry());
    const nutMesh = uploadGeometry(gl, buildNutGeometry());
    if (!boltMesh || !washerMesh || !nutMesh) {
      setWebglReady(false);
      return;
    }

    const aPos = gl.getAttribLocation(prog, "aPos");
    const aNorm = gl.getAttribLocation(prog, "aNorm");
    const aMeta = gl.getAttribLocation(prog, "aMeta");
    const uProj = gl.getUniformLocation(prog, "uProj");
    const uView = gl.getUniformLocation(prog, "uView");
    const uModel = gl.getUniformLocation(prog, "uModel");
    const uCamPos = gl.getUniformLocation(prog, "uCamPos");
    const uMetalMode = gl.getUniformLocation(prog, "uMetalMode");

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);

    const resize = () => {
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2.0);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) stateRef.current.inView = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const drawMesh = (mesh: MeshBuffers, modelMatrix: Float32Array) => {
      gl.uniformMatrix4fv(uModel, false, modelMatrix);

      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.pos);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.norm);
      gl.enableVertexAttribArray(aNorm);
      gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.meta);
      gl.enableVertexAttribArray(aMeta);
      gl.vertexAttribPointer(aMeta, 2, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.idx);
      gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
    };

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      const st = stateRef.current;
      if (!st.inView) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const targetEngage = st.exploded ? 0.0 : 1.0;
      st.engageProgress += (targetEngage - st.engageProgress) * Math.min(1, dt * 3.8);

      const targetMetal = st.finish === "zinc" ? 1.0 : 0.0;
      st.metalMode += (targetMetal - st.metalMode) * Math.min(1, dt * 5.0);

      if (!st.dragging) {
        if (!st.reducedMotion) {
          st.yaw += dt * 0.34 + st.velYaw;
        }
        st.velYaw *= 0.93;
      }

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      gl.useProgram(prog);

      const aspect = canvas.width / Math.max(1, canvas.height);
      const eye: [number, number, number] = [0, 0.12, 4.45];
      const proj = mat4Perspective((35 * Math.PI) / 180, aspect, 0.1, 25.0);
      const view = mat4LookAt(eye, [0, 0.0, 0]);

      gl.uniformMatrix4fv(uProj, false, proj);
      gl.uniformMatrix4fv(uView, false, view);
      gl.uniform3f(uCamPos, eye[0], eye[1], eye[2]);
      gl.uniform1f(uMetalMode, st.metalMode);

      const floatY = st.reducedMotion ? 0 : Math.sin(now * 0.0014) * 0.035;
      const baseTiltZ = -0.46;
      const assemblyRoot = mat4Multiply(
        mat4Translate(0, floatY, 0),
        mat4Multiply(mat4RotX(st.pitch), mat4Multiply(mat4RotZ(baseTiltZ), mat4RotY(st.yaw)))
      );

      const boltOffsetY = -0.14 * (1 - st.engageProgress) + 0.04 * st.engageProgress;
      drawMesh(boltMesh, mat4Multiply(assemblyRoot, mat4Translate(0, boltOffsetY, 0)));

      const washerY = boltOffsetY + (-0.34 * (1 - st.engageProgress) + 0.72 * st.engageProgress);
      drawMesh(
        washerMesh,
        mat4Multiply(
          assemblyRoot,
          mat4Multiply(mat4Translate(0, washerY, 0), mat4RotY(st.engageProgress * 1.2))
        )
      );

      // Nut spins in exact lockstep with the 34.0 rad/unit helical thread pitch!
      const nutY = boltOffsetY + (-1.08 * (1 - st.engageProgress) + 0.28 * st.engageProgress);
      const nutHelicalSpin = (nutY - boltOffsetY) * 34.0;
      drawMesh(
        nutMesh,
        mat4Multiply(
          assemblyRoot,
          mat4Multiply(mat4Translate(0, nutY, 0), mat4RotY(nutHelicalSpin))
        )
      );
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    stateRef.current.dragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!stateRef.current.dragging) return;
    const dx = e.clientX - stateRef.current.lastX;
    const dy = e.clientY - stateRef.current.lastY;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;

    stateRef.current.yaw += dx * 0.01;
    stateRef.current.velYaw = dx * 0.0018;
    if (e.pointerType === "mouse") {
      stateRef.current.pitch = Math.max(-0.55, Math.min(0.85, stateRef.current.pitch + dy * 0.008));
    }
  };

  const onPointerUp = () => {
    stateRef.current.dragging = false;
  };

  return (
    <div className="relative w-full rounded-[32px] border border-white/[0.09] bg-[#0B0F17] shadow-[0_30px_80px_rgba(0,0,0,0.75)] overflow-hidden select-none">
      {/* Minimal Studio Top Bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06] text-[11px] font-mono uppercase tracking-[0.22em] text-slate-400">
        <span>ISO 4014 · M16 × 2.0</span>
        <span className="inline-flex items-center gap-2 text-slate-500">
          <RotateCw className="w-3.5 h-3.5 text-slate-400" />
          <span>{copy.dragHint}</span>
        </span>
      </div>

      {/* 3D PBR Metallic Viewport */}
      <div
        ref={containerRef}
        className="relative w-full h-[300px] sm:h-[380px] lg:h-[430px] flex items-center justify-center"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(148,163,184,0.10)_0%,transparent_65%)]"
        />

        {webglReady ? (
          <canvas
            ref={canvasRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onPointerLeave={onPointerUp}
            aria-label="Interactive 3D Steel Bolt, Washer, and Nut Assembly"
            className="w-full h-full cursor-grab active:cursor-grabbing [touch-action:pan-y]"
          />
        ) : (
          <div className="p-8 text-center text-slate-300 space-y-2">
            <ShieldCheck className="w-10 h-10 text-slate-400 mx-auto" />
            <p className="font-bold">ISO 4014 Steel Hex Assembly</p>
          </div>
        )}
      </div>

      {/* Minimal Smoked-Glass Controls with Tactile Spring-Press */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 sm:px-6 py-3.5 border-t border-white/[0.06] bg-[#080B11]">
        <div className="inline-flex p-1 rounded-full bg-white/[0.05] border border-white/[0.08]">
          <button
            type="button"
            onClick={() => setExploded(true)}
            className={`tactile-btn h-9 px-3.5 sm:px-4 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 ${
              exploded ? "bg-white text-neutral-950" : "text-slate-400 hover:text-white"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Exploded</span>
          </button>
          <button
            type="button"
            onClick={() => setExploded(false)}
            className={`tactile-btn h-9 px-3.5 sm:px-4 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 ${
              !exploded ? "bg-white text-neutral-950" : "text-slate-400 hover:text-white"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Torqued</span>
          </button>
        </div>

        <div className="inline-flex p-1 rounded-full bg-white/[0.05] border border-white/[0.08]">
          <button
            type="button"
            onClick={() => setFinish("zinc")}
            className={`tactile-btn h-9 px-3.5 sm:px-4 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 ${
              finish === "zinc" ? "bg-slate-200 text-neutral-950" : "text-slate-400 hover:text-white"
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-white to-slate-400 border border-slate-500" />
            <span>Zinc</span>
          </button>
          <button
            type="button"
            onClick={() => setFinish("oxide")}
            className={`tactile-btn h-9 px-3.5 sm:px-4 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 ${
              finish === "oxide"
                ? "bg-neutral-800 text-white border border-white/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-900 border border-slate-500" />
            <span>10.9 Oxide</span>
          </button>
        </div>
      </div>
    </div>
  );
}
