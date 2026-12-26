"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./DottedLogo.module.css";

const GRID = 240; // source resolution; ~30k body points after the alpha cut
const DUST = 8000; // particles that peel off the silhouette and drift away
const EYES = [
  [-0.298, 0.11],
  [0.089, 0.115],
] as const; // iris centres in logo space (x, y in -1..1), measured from logo.png
const IRIS = 0.06; // iris radius in logo space
const LOOK = 0.027; // max iris travel inside the eye
const SCLERA: [number, number, number] = [0.95, 0.86, 0.72];
const CAM_Z = 4.9;

const vertex = /* glsl */ `
  uniform vec2 uPointer;
  uniform float uPx;
  uniform float uTime;
  uniform vec2 uLook;
  uniform float uDust;
  attribute vec3 aColor;
  attribute vec4 aDust; // x: 0 body, 1 dust, 2 iris; y: seed (dust) or iris weight; zw: drift direction
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float seed = aDust.y;
    bool dust = aDust.x > 0.5 && aDust.x < 1.5;
    bool iris = aDust.x > 1.5;
    // the source image is cropped flat at the bottom, so let the body dissolve there
    float alpha = dust ? 1.0 : smoothstep(-0.98, -0.5, position.y);
    float size = uPx;

    if (dust) {
      float ph = fract(uTime * (0.035 + seed * 0.07) + seed * 7.31);
      float dist = ph * (0.18 + seed * 0.7) * mix(0.08, 1.0, uDust);
      p.xy += aDust.zw * dist + vec2(sin(uTime * 0.6 + seed * 40.0), cos(uTime * 0.5 + seed * 31.0)) * 0.018 * ph;
      p.z += (seed - 0.5) * 0.5 * ph;
      alpha = pow(1.0 - ph, 1.3) * smoothstep(0.0, 0.06, ph);
      size = uPx * (0.55 + seed * 0.9);
    }
    if (iris) size = uPx * 1.25;

    if (iris) {
      // rim particles travel less, so the iris squashes softly against the lids
      p.xy += uLook * smoothstep(0.0, 0.4, seed);
      p.z += 0.03;
    }

    float d = distance(p.xy, uPointer);
    float push = smoothstep(0.4, 0.0, d);
    vec2 dir = normalize(p.xy - uPointer + 1e-4);
    p.xy += dir * push * (dust ? 0.3 : 0.0);
    p.z += dust ? push * 0.22 : 0.0;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = size * (${CAM_Z.toFixed(1)} / -mv.z);

    vColor = aColor;
    // fade before the canvas edge so drifting dust never shows a hard crop
    if (dust) alpha *= uDust;
    vAlpha = alpha * smoothstep(1.28, 0.95, abs(p.x)) * smoothstep(1.28, 0.95, abs(p.y));
  }
`;

const fragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    gl_FragColor = vec4(vColor, smoothstep(0.5, 0.28, r) * vAlpha);
  }
`;

function build(img: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = GRID;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, GRID, GRID);
  const { data } = ctx.getImageData(0, 0, GRID, GRID);

  const solid = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < GRID && y < GRID && data[(y * GRID + x) * 4 + 3] > 140;

  const pos: number[] = [];
  const col: number[] = [];
  const dustInfo: number[] = [];
  const sclera: number[] = [];
  const iris: number[] = [];
  const irisCol: number[] = [];
  const irisW: number[] = [];
  const edge: number[] = []; // flat [x,y,r,g,b,nx,ny] for pixels near the silhouette
  const inner: number[] = [];
  const step = 2 / GRID;
  const colorAt = (i: number): [number, number, number] => {
    const r = data[i] / 255;
    const g = data[i + 1] / 255;
    const b = data[i + 2] / 255;
    const max = Math.max(r, g, b);
    const sat = max ? (max - Math.min(r, g, b)) / max : 0;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    // Line-art: mid-dark navy, so stripes and outlines separate from white fur but stay visible on the panel.
    if (max < 0.15) return [0.2, 0.23, 0.38];
    const gain = (k: number): [number, number, number] => {
      const s2 = Math.min(k, 1 / max);
      return [Math.min(r * s2, 1), Math.min(g * s2, 1), Math.min(b * s2, 1)];
    };
    // Hood and jacket: burgundy to a vivid red, shading kept.
    if (r > g * 1.6 && r > b * 1.4 && sat > 0.45) {
      const [rr, gg, bb] = gain(2.1);
      return [rr, gg * 0.85, bb * 0.85];
    }
    // Skin and fur: warm white.
    if (lum > 0.6 && sat < 0.5) {
      const [rr, gg, bb] = gain(1.4);
      return [rr + (1 - rr) * 0.6, gg + (0.96 - gg) * 0.6, bb + (0.9 - bb) * 0.6];
    }
    return gain(1.45);
  };

  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      if (!solid(x, y)) continue;
      const i = (y * GRID + x) * 4;
      const [r, g, b] = colorAt(i);
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const nx = (x / (GRID - 1)) * 2 - 1;
      const ny = 1 - (y / (GRID - 1)) * 2;
      // Dome plus luminance relief gives the cloud real depth when it tilts.
      const z = Math.max(0, 1 - (nx * nx + ny * ny) * 0.8) * 0.45 + (lum - 0.4) * 0.22;
      const jx = (Math.random() - 0.5) * step * 0.9;
      const jy = (Math.random() - 0.5) * step * 0.9;
      const eyeDist = Math.min(...EYES.map(([ex, ey]) => Math.hypot(nx - ex, ny - ey)));
      if (eyeDist < IRIS) {
        // moving iris particle, plus a fixed sclera particle underneath so no hole opens
        sclera.push(nx + jx, ny + jy, z - 0.01);
        iris.push(nx + jx, ny + jy, z);
        // dark line-art inside the iris becomes a true pupil colour so it reads against the sclera
        if ((0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255 < 0.3) irisCol.push(0.03, 0.04, 0.08);
        else irisCol.push(r, g, b);
        irisW.push(1 - eyeDist / IRIS);
        continue;
      }
      pos.push(nx + jx, ny + jy, z);
      col.push(r, g, b);
      dustInfo.push(0, 0, 0, 0);

      const near = !solid(x - 4, y) || !solid(x + 4, y) || !solid(x, y - 4) || !solid(x, y + 4);
      (near ? edge : inner).push(nx, ny, z, r, g, b);
    }
  }

  // Dust is born on the silhouette and favours the right and top, like a figure
  // dissolving into the page.
  const pick = (pool: number[]) => {
    const n = pool.length / 6;
    return (Math.floor(Math.random() * n)) * 6;
  };
  for (let k = 0; k < DUST; k++) {
    let o: number;
    let pool: number[];
    do {
      pool = Math.random() < 0.78 && edge.length ? edge : inner;
      o = pick(pool);
    } while (Math.random() > Math.min(1, (pool[o] + 1.4) / 2.2));
    const [nx, ny, z, r, g, b] = pool.slice(o, o + 6);
    const seed = Math.random();
    const len = Math.hypot(nx, ny) || 1;
    const a = Math.atan2(ny, nx) + (Math.random() - 0.5) * 1.1;
    pos.push(nx, ny, z);
    if (seed > 0.93) col.push(1, 0.69, 0.22); // amber accent specks
    else col.push(r, g, b);
    dustInfo.push(1, seed, Math.cos(a) * (0.7 + 0.3 * (nx / len)) + 0.35, Math.sin(a) + 0.15);
  }

  // Eye layers go last so they paint over the fur: sclera first, moving iris on top.
  for (let k = 0; k < sclera.length; k += 3) {
    pos.push(sclera[k], sclera[k + 1], sclera[k + 2]);
    col.push(...SCLERA);
    dustInfo.push(0, 0, 0, 0);
  }
  for (let k = 0; k < irisW.length; k++) {
    pos.push(iris[k * 3], iris[k * 3 + 1], iris[k * 3 + 2]);
    col.push(irisCol[k * 3], irisCol[k * 3 + 1], irisCol[k * 3 + 2]);
    dustInfo.push(2, irisW[k], 0, 0);
  }

  return {
    pos: new Float32Array(pos),
    col: new Float32Array(col),
    dust: new Float32Array(dustInfo),
  };
}

export default function DottedLogo() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    delete el.dataset.failed;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      el.dataset.failed = "true";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    camera.position.z = CAM_Z;
    const group = new THREE.Group();
    scene.add(group);

    const uniforms = {
      uPointer: { value: new THREE.Vector2(9, 9) },
      uPx: { value: 1 },
      uTime: { value: 0 },
      uLook: { value: new THREE.Vector2() },
      uDust: { value: 0 },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
    });
    let points: THREE.Points | null = null;
    let disposed = false;

    const img = new Image();
    img.onload = () => {
      if (disposed) return;
      const { pos, col, dust } = build(img);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
      geo.setAttribute("aDust", new THREE.BufferAttribute(dust, 4));
      points = new THREE.Points(geo, material);
      points.frustumCulled = false;
      group.add(points);
      el.dataset.ready = "true";
      draw();
    };
    img.onerror = () => {
      if (!disposed) el.dataset.failed = "true";
    };
    img.src = "/logo.png";

    // The light theme's dark panel reads cleaner without drifting dust; dark theme keeps it.
    const root = document.documentElement;
    // dustTarget flips with the theme; the frame loop eases uDust toward it so dust
    // billows out of the silhouette on dark and collapses back into it on light.
    let dustTarget = root.classList.contains("dark") ? 1 : 0;
    let dustRaw = reduced ? dustTarget : 0;
    uniforms.uDust.value = dustRaw;
    const syncTheme = () => {
      dustTarget = root.classList.contains("dark") ? 1 : 0;
      if (reduced) {
        dustRaw = dustTarget;
        uniforms.uDust.value = dustRaw;
        if (points) draw();
      }
    };
    const mo = new MutationObserver(syncTheme);
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });

    let hasPointer = false;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * CAM_Z;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
      // aim from the midpoint between the eyes, not the canvas centre
      const ax = nx - (EYES[0][0] + EYES[1][0]) / 2 / tan;
      const ay = ny - (EYES[0][1] + EYES[1][1]) / 2 / tan;
      // direction only: the eyes aim at the cursor and stop at the lid, wherever it is
      const len = Math.hypot(ax, ay) || 1;
      const k = Math.min(1, len * 1.4) / len;
      target.x = ax * k;
      target.y = ay * k;
      hasPointer = true;
      uniforms.uPointer.value.set(nx * tan, ny * tan);
    };
    const onLeave = () => {
      hasPointer = false;
      uniforms.uPointer.value.set(9, 9);
    };

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const pxPerUnit = h / (2 * tan);
      uniforms.uPx.value = (2 / GRID) * pxPerUnit * renderer.getPixelRatio() * 0.95;
      draw();
    };

    let raf = 0;
    let visible = true;
    const t0 = performance.now();
    let last = t0;
    function draw() {
      renderer.render(scene, camera);
    }
    function frame() {
      raf = 0;
      if (!visible || disposed) return;
      const now = performance.now();
      const t = (now - t0) / 1000;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const dir = Math.sign(dustTarget - dustRaw);
      dustRaw = dir > 0 ? Math.min(dustTarget, dustRaw + dt / 1.6) : Math.max(dustTarget, dustRaw - dt / 1.1);
      uniforms.uDust.value = dustRaw * dustRaw * (3 - 2 * dustRaw); // smoothstep ease
      uniforms.uTime.value = t;
      // no cursor yet (touch, or before the first move): the eyes wander slowly on their own
      const gx = hasPointer ? target.x : Math.sin(t * 0.7) * 0.55;
      const gy = hasPointer ? target.y : Math.sin(t * 0.45 + 1) * 0.3;
      current.x += (gx - current.x) * 0.12;
      current.y += (gy - current.y) * 0.12;
      uniforms.uLook.value.set(current.x * LOOK, current.y * LOOK);
      draw();
      raf = requestAnimationFrame(frame);
    }
    const start = () => {
      if (!raf && !reduced) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(el);
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    if (!reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      start();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      io.disconnect();
      mo.disconnect();
      ro.disconnect();
      points?.geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={host}
      className={styles.host}
      role="img"
      aria-label="Particle portrait of the Priyanshu tiger mascot in a hoodie and round glasses, dissolving into dust"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" className={styles.fallback} />
    </div>
  );
}
