// Interactive 3D viewers for card Markdown (`::3d brain …`, `::3d revolution …`)
// and the full-screen brain atlas. Loaded lazily: three.js is only fetched when a
// card actually contains a 3D block.
//
// The brain is schematic: built from deformed primitives so it works offline with
// no mesh download. Positions and relations between structures are faithful;
// shapes are simplified. Axes: x = right, y = up, z = anterior.

import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { BRAIN_STRUCTURES, BRAIN_VIEWS, brainStructure, type BrainStructure } from "../core/brain-atlas.js";
import { compile, type Fn } from "../core/expr.js";
import { escapeHtml as esc } from "./markdown.js";

interface Viewer {
  dispose(): void;
}
const live = new Set<Viewer>();

/** Mount every unmounted `.viewer3d` placeholder under root. */
export function mountViewers(root: ParentNode): void {
  for (const el of root.querySelectorAll<HTMLElement>(".viewer3d:not([data-mounted])")) {
    el.dataset.mounted = "1";
    let params: Record<string, string> = {};
    try {
      params = JSON.parse(el.dataset.params ?? "{}");
    } catch {
      /* ignore */
    }
    try {
      const v =
        el.dataset.model === "brain"
          ? brainViewer(el, params, el.dataset.mode === "atlas")
          : el.dataset.model === "revolution"
            ? revolutionViewer(el, params)
            : null;
      if (v) live.add(v);
    } catch (err) {
      el.innerHTML = `<div class="viewer3d-placeholder">3D view unavailable: ${esc(String((err as Error).message ?? err))}</div>`;
    }
  }
}

/** Tear down all viewers (called before the app re-renders the page). */
export function disposeViewers(): void {
  for (const v of live) v.dispose();
  live.clear();
}

// ---------------------------------------------------------------- shared stage

interface Stage {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  controls: OrbitControls;
  canvasWrap: HTMLElement;
  onFrame: Set<(t: number) => void>;
  dispose(): void;
}

function makeStage(host: HTMLElement, heightFrac: number, maxH: number): Stage {
  const canvasWrap = document.createElement("div");
  canvasWrap.className = "viewer3d-canvas";
  host.innerHTML = "";
  host.appendChild(canvasWrap);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.localClippingEnabled = true;
  canvasWrap.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 100);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x404858, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(0.4, 1, 1.2);
  camera.add(key);
  scene.add(camera);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.enablePan = false;

  const size = () => {
    const w = Math.max(200, canvasWrap.clientWidth);
    const h = Math.round(Math.min(maxH, w * heightFrac));
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = `${h}px`;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  size();
  const ro = new ResizeObserver(size);
  ro.observe(canvasWrap);

  let visible = true;
  const io = new IntersectionObserver((es) => (visible = es.some((e) => e.isIntersecting)));
  io.observe(canvasWrap);

  const onFrame = new Set<(t: number) => void>();
  let raf = 0;
  const loop = (t: number) => {
    raf = requestAnimationFrame(loop);
    if (!visible || document.hidden) return;
    controls.update();
    for (const f of onFrame) f(t);
    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(loop);

  return {
    scene,
    camera,
    renderer,
    controls,
    canvasWrap,
    onFrame,
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      controls.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        for (const mat of mats) mat.dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

function webglOk(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Tube whose radius varies along the curve (TubeGeometry is constant-radius). */
function taperedTube(curve: THREE.Curve<THREE.Vector3>, radius: (t: number) => number, seg = 64, radial = 16, flatten = 1) {
  const frames = curve.computeFrenetFrames(seg, false);
  const pos: number[] = [];
  const idx: number[] = [];
  const p = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    curve.getPointAt(t, p);
    const r = radius(t);
    const N = frames.normals[i], B = frames.binormals[i];
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      v.copy(N).multiplyScalar(Math.cos(a) * r).addScaledVector(B, Math.sin(a) * r * flatten);
      pos.push(p.x + v.x, p.y + v.y, p.z + v.z);
    }
  }
  for (let i = 0; i < seg; i++)
    for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j, b = a + radial + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Flat midline (x = 0) ribbon following a curve in the y–z plane: the cut face of a sagittal section. */
function sagittalSheet(c: THREE.Curve<THREE.Vector3>, radius: (t: number) => number, n = 80) {
  const up: THREE.Vector2[] = [], down: THREE.Vector2[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, p = c.getPointAt(t), T = c.getTangentAt(t);
    const nz = -T.y, ny = T.z, len = Math.hypot(nz, ny) || 1, r = radius(t);
    up.push(new THREE.Vector2(p.z + (nz / len) * r, p.y + (ny / len) * r));
    down.push(new THREE.Vector2(p.z - (nz / len) * r, p.y - (ny / len) * r));
  }
  return new THREE.ShapeGeometry(new THREE.Shape([...up, ...down.reverse()])).rotateY(-Math.PI / 2);
}

const curve = (pts: [number, number, number][]) => new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)));

// ---------------------------------------------------------------- brain

type Lobe = "frontal-lobe" | "parietal-lobe" | "temporal-lobe" | "occipital-lobe";
const LOBES: Lobe[] = ["frontal-lobe", "parietal-lobe", "temporal-lobe", "occipital-lobe"];
const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/** Lobe and sulcal depth (0 = gyrus crown, 1 = in a major fissure) for a unit-sphere direction. */
function classify(u: number, v: number, w: number): { lobe: Lobe; fissure: number } {
  // u: lateral(+)/medial(−), v: up, w: anterior. Boundaries follow Gray's fig. 728.
  const central = 0.12 - 0.24 * v; // central sulcus runs down and forward
  const sylvian = -0.18 - 0.32 * (w - 0.45); // lateral fissure rises toward the back
  const po = -0.7 + 0.12 * v; // parieto-occipital line
  let lobe: Lobe;
  if (w < po) lobe = "occipital-lobe";
  else if (v < sylvian && w < 0.58 && (u > -0.35 || v < -0.55)) lobe = "temporal-lobe";
  else if (w > central) lobe = "frontal-lobe";
  else lobe = "parietal-lobe";
  const dC = v > sylvian - 0.02 && u > -0.6 ? Math.abs(w - central) : 1;
  const dS = w < 0.62 && w > -0.62 && u > -0.2 ? Math.abs(v - sylvian) : 1;
  const fissure = Math.max(1 - smooth(0, 0.035, dC), 1 - smooth(0, 0.05, dS));
  return { lobe, fissure };
}

function hemisphereGeometry(side: 1 | -1) {
  const g = new THREE.SphereGeometry(1, 160, 112);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const lobeIdx = new Uint8Array(pos.count);
  const fold = new Float32Array(pos.count);
  const fiss = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    // Sphere's own axes: x → our lateral (u), y → up (v), z → anterior (w)
    const u = pos.getX(i), v = pos.getY(i), w = pos.getZ(i);
    const { lobe, fissure } = classify(u, v, w);
    lobeIdx[i] = LOBES.indexOf(lobe);
    // Gyral folding: a few interfering sine fields give sulcus-like grooves.
    const f =
      Math.sin(9 * w + 2.2 * Math.sin(7 * v)) * Math.sin(10 * v + 1.8 * Math.sin(6 * w + 3 * u)) +
      0.5 * Math.sin(17 * (w + 0.3 * v) + 2 * Math.sin(11 * u));
    const crown = 0.5 + 0.5 * Math.tanh(1.6 * f);
    fold[i] = crown;
    fiss[i] = fissure;
    const r = 1 + 0.022 * (crown - 0.5) - 0.05 * fissure;

    let x = u * r, y = v * r, z = w * r;
    x *= x > 0 ? 0.6 : 0.24; // lateral convexity vs flat medial wall
    x *= 1 - 0.18 * z * z; // narrower at the poles
    y *= y > 0 ? 0.66 : 0.42; // domed top, flatter base
    z *= 1.05;
    // Temporal lobe hangs below the frontal lobe; the temporal pole sits under it.
    const tmp = smooth(0.1, -0.35, v) * smooth(-0.35, 0.1, u) * Math.exp(-((w + 0.02) ** 2) / 0.22);
    y -= 0.17 * tmp;
    x += 0.05 * tmp;
    // Orbital surface of frontal lobe tilts up.
    y += 0.08 * smooth(0.35, 0.9, w) * smooth(0, -0.6, v);
    pos.setXYZ(i, side * x + side * 0.255, y + 0.17, z);
  }
  if (side < 0) {
    // mirroring flips triangle winding
    const ix = g.index!;
    for (let i = 0; i < ix.count; i += 3) {
      const a = ix.getX(i + 1);
      ix.setX(i + 1, ix.getX(i + 2));
      ix.setX(i + 2, a);
    }
  }
  g.computeVertexNormals();
  g.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(pos.count * 3), 3));
  return { g, lobeIdx, fold, fiss };
}

function cerebellumGeometry() {
  const g = new THREE.SphereGeometry(1, 128, 96);
  const pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i), v = pos.getY(i), w = pos.getZ(i);
    const folia = 0.025 * Math.sin(42 * v + 6 * w);
    const vermis = -0.14 * Math.exp(-(u * u) / 0.012) * smooth(0.2, -0.6, w);
    const r = 1 + folia + vermis;
    pos.setXYZ(i, u * r * 0.5, v * r * 0.26 - 0.5, w * r * 0.32 - 0.64);
  }
  g.computeVertexNormals();
  return g;
}

interface BrainModel {
  group: THREE.Group;
  parts: Map<string, THREE.Mesh[]>;
  hemis: THREE.Mesh[];
  pickId(hit: THREE.Intersection): string | null;
  paint(opts: { highlight: Set<string>; lobeColors: boolean; xray: boolean; hideRight: boolean }): void;
}

function buildBrain(): BrainModel {
  const group = new THREE.Group();
  const parts = new Map<string, THREE.Mesh[]>();
  const add = (id: string, geo: THREE.BufferGeometry, pos?: [number, number, number]) => {
    const s = brainStructure(id)!;
    const mat = new THREE.MeshStandardMaterial({ color: s.color, roughness: 0.6, metalness: 0.0, side: THREE.DoubleSide });
    const m = new THREE.Mesh(geo, mat);
    if (pos) m.position.set(...pos);
    m.userData.id = id;
    group.add(m);
    (parts.get(id) ?? parts.set(id, []).get(id)!).push(m);
    return m;
  };
  const ellipsoid = (rx: number, ry: number, rz: number) => new THREE.SphereGeometry(1, 40, 28).scale(rx, ry, rz);
  const between = (id: string, a: [number, number, number], b: [number, number, number], r0: number, r1: number) =>
    add(id, taperedTube(curve([a, b]), (t) => r0 + (r1 - r0) * t, 12, 24));

  // Cerebral hemispheres (lobes painted per-vertex)
  const hemiData = ([-1, 1] as const).map((side) => {
    const d = hemisphereGeometry(side);
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide });
    const m = new THREE.Mesh(d.g, mat);
    m.userData.hemi = side;
    group.add(m);
    return { ...d, mesh: m };
  });

  // Brainstem, cerebellum, cord
  add("cerebellum", cerebellumGeometry());
  between("midbrain", [0, -0.08, -0.1], [0, -0.33, -0.16], 0.16, 0.15);
  add("pons", ellipsoid(0.23, 0.15, 0.17), [0, -0.44, -0.12]);
  between("medulla", [0, -0.52, -0.2], [0, -0.86, -0.29], 0.13, 0.09);
  between("spinal-cord", [0, -0.86, -0.29], [0, -1.32, -0.37], 0.09, 0.08);
  add("fourth-ventricle", new THREE.OctahedronGeometry(0.07).scale(0.9, 1.3, 0.6), [0, -0.5, -0.33]);

  // Diencephalon & midline
  const cc = curve([[0, -0.02, 0.36], [0, 0.11, 0.47], [0, 0.26, 0.3], [0, 0.31, 0.0], [0, 0.27, -0.28], [0, 0.17, -0.42], [0, 0.07, -0.38]]);
  const ccR = (t: number) => 0.035 + 0.025 * Math.sin(Math.PI * t) + (t > 0.85 ? 0.02 : 0);
  add("corpus-callosum", taperedTube(cc, ccR, 80, 20).scale(4.2, 1, 1));
  add("corpus-callosum", sagittalSheet(cc, ccR)); // solid cut face for the medial view
  for (const s of [-1, 1]) {
    add("thalamus", ellipsoid(0.07, 0.08, 0.15), [s * 0.072, 0.02, -0.1]);
    add("mammillary-bodies", new THREE.SphereGeometry(0.022, 16, 12), [s * 0.025, -0.15, 0.0]);
    add("substantia-nigra", ellipsoid(0.07, 0.018, 0.035).rotateZ(s * 0.5), [s * 0.065, -0.2, -0.06]);
  }
  add("third-ventricle", ellipsoid(0.01, 0.075, 0.13), [0, -0.01, -0.05]);
  add("hypothalamus", ellipsoid(0.065, 0.045, 0.08), [0, -0.1, 0.07]);
  add("pituitary", ellipsoid(0.045, 0.035, 0.04), [0, -0.27, 0.12]);
  between("pituitary", [0, -0.12, 0.09], [0, -0.25, 0.115], 0.014, 0.01);
  add("pineal", ellipsoid(0.022, 0.02, 0.032), [0, -0.03, -0.3]);

  // Visual pathway: nerves → chiasm → tracts to the LGN
  add("optic-chiasm", ellipsoid(0.06, 0.016, 0.03), [0, -0.17, 0.19]);
  for (const s of [-1, 1]) {
    add("optic-chiasm", taperedTube(curve([[s * 0.03, -0.17, 0.2], [s * 0.1, -0.16, 0.36], [s * 0.17, -0.14, 0.56]]), () => 0.018, 24, 10));
    add("optic-chiasm", taperedTube(curve([[s * 0.03, -0.17, 0.17], [s * 0.13, -0.16, 0.06], [s * 0.17, -0.1, -0.08]]), () => 0.016, 24, 10));
  }

  // Paired telencephalic structures
  for (const s of [-1, 1]) {
    const X = (x: number) => s * x;
    // Lateral ventricle: frontal horn → body → atrium → inferior (temporal) horn; plus occipital horn
    const lv = curve([[X(0.09), 0.06, 0.38], [X(0.1), 0.17, 0.2], [X(0.11), 0.2, -0.05], [X(0.17), 0.13, -0.3], [X(0.26), -0.04, -0.27], [X(0.3), -0.17, -0.1], [X(0.3), -0.21, 0.07]]);
    add("lateral-ventricles", taperedTube(lv, (t) => (t < 0.15 ? 0.05 : 0.035) + (t > 0.45 && t < 0.6 ? 0.015 : 0), 90, 16, 0.55));
    add("lateral-ventricles", taperedTube(curve([[X(0.17), 0.13, -0.3], [X(0.15), 0.1, -0.45], [X(0.12), 0.08, -0.58]]), (t) => 0.035 * (1 - 0.7 * t), 24, 12, 0.6));
    // Caudate: big head in front, tail follows the ventricle into the temporal lobe
    const cd = curve([[X(0.15), 0.06, 0.35], [X(0.155), 0.18, 0.16], [X(0.165), 0.22, -0.08], [X(0.23), 0.15, -0.3], [X(0.32), -0.03, -0.28], [X(0.35), -0.15, -0.1], [X(0.34), -0.18, 0.04]]);
    add("caudate", taperedTube(cd, (t) => 0.075 * Math.pow(1 - t, 1.6) + 0.012, 90, 18));
    // Lentiform nucleus: putamen (lateral) and globus pallidus (medial)
    add("putamen", ellipsoid(0.05, 0.12, 0.19), [X(0.27), 0.03, 0.06]);
    add("globus-pallidus", ellipsoid(0.035, 0.085, 0.11), [X(0.2), 0.0, 0.03]);
    // Hippocampus in the floor of the inferior horn, curving up into the fornix
    const hc = curve([[X(0.29), -0.25, 0.06], [X(0.29), -0.21, -0.1], [X(0.24), -0.1, -0.27], [X(0.17), 0.01, -0.32]]);
    add("hippocampus", taperedTube(hc, (t) => 0.045 * (1 - 0.6 * t), 60, 16));
    add("amygdala", ellipsoid(0.05, 0.045, 0.05), [X(0.27), -0.24, 0.15]);
    const fx = curve([[X(0.17), 0.01, -0.32], [X(0.07), 0.17, -0.22], [X(0.03), 0.19, -0.02], [X(0.03), 0.1, 0.09], [X(0.025), -0.13, 0.01]]);
    add("fornix", taperedTube(fx, () => 0.016, 60, 10));
  }

  const hemis = hemiData.map((h) => h.mesh);
  const midsagittal = [new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0.0005)]; // keep x < 0
  const tmp = new THREE.Color();
  const grey = new THREE.Color("#d9b8b0");
  const sulcus = new THREE.Color("#6e4c4a");
  const lobeColor = LOBES.map((l) => new THREE.Color(brainStructure(l)!.color));

  return {
    group,
    parts,
    hemis,
    pickId(hit) {
      const id = hit.object.userData.id as string | undefined;
      if (id) return id;
      const h = hemiData.find((d) => d.mesh === hit.object);
      if (!h || !hit.face) return null;
      return LOBES[h.lobeIdx[hit.face.a]];
    },
    paint({ highlight, lobeColors, xray, hideRight }) {
      const any = highlight.size > 0;
      for (const h of hemiData) {
        const col = h.g.attributes.color as THREE.BufferAttribute;
        for (let i = 0; i < col.count; i++) {
          const lobe = LOBES[h.lobeIdx[i]];
          const on = highlight.has(lobe);
          tmp.copy(lobeColors || on ? lobeColor[h.lobeIdx[i]] : grey);
          if (lobeColors && !on) tmp.lerp(grey, 0.35);
          if (any && !on) tmp.lerp(grey, 0.75);
          tmp.multiplyScalar(0.72 + 0.28 * h.fold[i]);
          tmp.lerp(sulcus, 0.85 * h.fiss[i]);
          col.setXYZ(i, tmp.r, tmp.g, tmp.b);
        }
        col.needsUpdate = true;
        const mat = h.mesh.material as THREE.MeshStandardMaterial;
        mat.transparent = xray;
        mat.opacity = xray ? 0.14 : 1;
        mat.depthWrite = !xray;
        h.mesh.visible = !(hideRight && h.mesh.userData.hemi === 1);
        mat.clippingPlanes = hideRight ? midsagittal : [];
        h.mesh.renderOrder = xray ? 2 : 0;
      }
      for (const [id, meshes] of parts) {
        const s = brainStructure(id)!;
        const on = highlight.has(id);
        const outer = ["cerebellum", "midbrain", "pons", "medulla", "spinal-cord"].includes(id);
        for (const m of meshes) {
          const mat = m.material as THREE.MeshStandardMaterial;
          mat.color.set(s.color);
          if (any && !on) mat.color.lerp(grey, 0.7);
          mat.emissive.set(on ? s.color : "#000000");
          mat.emissiveIntensity = on ? 0.45 : 0;
          const fade = xray && outer && !on;
          mat.transparent = fade;
          mat.opacity = fade ? 0.3 : 1;
          mat.depthWrite = !fade;
          mat.clippingPlanes = hideRight ? midsagittal : [];
        }
      }
    },
  };
}

function brainViewer(host: HTMLElement, params: Record<string, string>, atlas: boolean): Viewer {
  if (!webglOk()) {
    host.innerHTML = `<div class="viewer3d-placeholder">This device can't show 3D (WebGL is off).</div>`;
    return { dispose() {} };
  }
  const stage = makeStage(host, atlas ? 0.85 : 0.75, atlas ? Math.round(window.innerHeight * 0.62) : 380);
  const model = buildBrain();
  stage.scene.add(model.group);

  const pinned = new Set((params.highlight ?? "").split(",").filter(Boolean));
  const deepPinned = [...pinned].some((id) => brainStructure(id)?.deep);
  const state = {
    xray: params.xray ? params.xray === "on" : deepPinned,
    lobeColors: true,
    view: params.view && params.view in BRAIN_VIEWS ? params.view : deepPinned ? "oblique" : "lateral",
    selected: null as string | null,
    quiz: null as { target: string; score: number; tries: number } | null,
  };

  const ui = document.createElement("div");
  ui.className = "viewer3d-ui";
  ui.innerHTML = `
    <div class="v3-row">
      <select class="v3-view" aria-label="View">${Object.keys(BRAIN_VIEWS)
        .map((v) => `<option value="${v}">${v[0].toUpperCase() + v.slice(1)}</option>`)
        .join("")}</select>
      <label class="v3-toggle"><input type="checkbox" class="v3-xray"> X-ray</label>
      <label class="v3-toggle"><input type="checkbox" class="v3-lobes" checked> Lobe colors</label>
      ${atlas ? `<button class="small v3-quiz" type="button">Quiz me</button>` : ""}
    </div>
    <div class="v3-info" aria-live="polite"></div>
    ${atlas ? `<div class="v3-list"></div>` : ""}`;
  host.appendChild(ui);
  const $ = <T extends HTMLElement>(sel: string) => ui.querySelector<T>(sel)!;
  const info = $<HTMLDivElement>(".v3-info");
  $<HTMLSelectElement>(".v3-view").value = state.view;
  $<HTMLInputElement>(".v3-xray").checked = state.xray;

  if (atlas) {
    const bySystem = new Map<string, BrainStructure[]>();
    for (const s of BRAIN_STRUCTURES) (bySystem.get(s.system) ?? bySystem.set(s.system, []).get(s.system)!).push(s);
    $(".v3-list").innerHTML = [...bySystem]
      .map(
        ([sys, list]) =>
          `<div class="v3-sys"><div class="v3-sys-title">${esc(sys)}</div>${list
            .map((s) => `<button class="v3-chip" type="button" data-sid="${s.id}"><i style="background:${s.color}"></i>${esc(s.name)}</button>`)
            .join("")}</div>`,
      )
      .join("");
  }

  const repaint = () => {
    const hl = new Set(pinned);
    if (state.selected) hl.add(state.selected);
    model.paint({ highlight: hl, lobeColors: state.lobeColors, xray: state.xray, hideRight: state.view === "medial" });
    ui.querySelectorAll<HTMLElement>(".v3-chip").forEach((c) => c.classList.toggle("on", c.dataset.sid === state.selected));
  };

  const showInfo = () => {
    if (state.quiz) {
      const q = state.quiz;
      info.innerHTML = `<b>Find: ${esc(brainStructure(q.target)!.name)}</b> <span class="muted">· score ${q.score}/${q.tries}</span>
        <div class="muted small">Tap it on the model. Deep structures need X-ray.</div>`;
      return;
    }
    const s = state.selected ? brainStructure(state.selected) : null;
    info.innerHTML = s
      ? `<b>${esc(s.name)}</b> <span class="muted small">· ${esc(s.system)}</span><div>${esc(s.blurb)}</div>`
      : `<span class="muted small">Drag to rotate · pinch/scroll to zoom · tap a structure to name it.${
          pinned.size ? " Highlighted: " + [...pinned].map((id) => esc(brainStructure(id)!.name)).join(", ") + "." : ""
        }</span>`;
  };

  const setView = (name: string) => {
    const d = new THREE.Vector3(...BRAIN_VIEWS[name]).normalize();
    stage.controls.target.set(0, -0.12, 0);
    stage.camera.position.copy(d.multiplyScalar(4.1)).add(stage.controls.target);
    stage.camera.lookAt(stage.controls.target);
    state.view = name;
    repaint();
  };

  // Picking: tap (not drag) selects. In X-ray mode the translucent cortex is skipped first.
  const ray = new THREE.Raycaster();
  let down: [number, number] | null = null;
  const canvas = stage.renderer.domElement;
  const onDown = (e: PointerEvent) => (down = [e.clientX, e.clientY]);
  const onUp = (e: PointerEvent) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    down = null;
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), stage.camera);
    const objs = model.group.children.filter((o) => o.visible);
    let hits = ray.intersectObjects(objs, false).filter((h) => !(state.view === "medial" && h.point.x > 0.001));
    if (state.xray) {
      const solid = hits.filter((h) => !model.hemis.includes(h.object as THREE.Mesh) && !(h.object as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>).material.transparent);
      const deep = hits.filter((h) => !model.hemis.includes(h.object as THREE.Mesh));
      hits = solid.length ? solid : deep.length ? deep : hits;
    }
    const id = hits.length ? model.pickId(hits[0]) : null;
    if (state.quiz && id) {
      const q = state.quiz;
      q.tries++;
      const ok = id === q.target;
      if (ok) q.score++;
      const target = brainStructure(q.target)!;
      info.innerHTML = `${ok ? "✅ Yes" : `❌ That's the ${esc(brainStructure(id)!.name)}`} — <b>${esc(target.name)}</b> is highlighted.
        <div class="small">${esc(target.blurb)}</div><button class="small v3-next" type="button">Next</button>`;
      state.selected = q.target;
      if (target.deep) state.xray = $<HTMLInputElement>(".v3-xray").checked = true;
      repaint();
      return;
    }
    state.selected = id;
    repaint();
    showInfo();
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointerup", onUp);

  const nextQuiz = () => {
    const pool = BRAIN_STRUCTURES.filter((s) => s.id !== state.quiz?.target);
    const target = pool[Math.floor(Math.random() * pool.length)].id;
    state.quiz = { target, score: state.quiz?.score ?? 0, tries: state.quiz?.tries ?? 0 };
    state.selected = null;
    repaint();
    showInfo();
  };

  const onUi = (e: Event) => {
    const t = e.target as HTMLElement;
    if (t.matches(".v3-view")) setView((t as HTMLSelectElement).value);
    else if (t.matches(".v3-xray")) (state.xray = (t as HTMLInputElement).checked), repaint();
    else if (t.matches(".v3-lobes")) (state.lobeColors = (t as HTMLInputElement).checked), repaint();
  };
  const onUiClick = (e: Event) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>("button");
    if (!t) return;
    if (t.matches(".v3-quiz")) {
      if (state.quiz) {
        state.quiz = null;
        t.textContent = "Quiz me";
        state.selected = null;
        repaint();
        showInfo();
      } else {
        t.textContent = "Stop quiz";
        nextQuiz();
      }
    } else if (t.matches(".v3-next")) nextQuiz();
    else if (t.dataset.sid) {
      state.quiz = null;
      const q = ui.querySelector(".v3-quiz");
      if (q) q.textContent = "Quiz me";
      state.selected = state.selected === t.dataset.sid ? null : t.dataset.sid;
      if (state.selected && brainStructure(state.selected)!.deep) state.xray = $<HTMLInputElement>(".v3-xray").checked = true;
      repaint();
      showInfo();
    }
  };
  ui.addEventListener("change", onUi);
  ui.addEventListener("click", onUiClick);

  setView(state.view);
  showInfo();

  return {
    dispose() {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      stage.dispose();
    },
  };
}

// ---------------------------------------------------------------- calculus: solids of revolution

function simpson(f: Fn, a: number, b: number, n = 400) {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
}

function revolutionViewer(host: HTMLElement, params: Record<string, string>): Viewer {
  if (!webglOk()) {
    host.innerHTML = `<div class="viewer3d-placeholder">This device can't show 3D (WebGL is off).</div>`;
    return { dispose() {} };
  }
  const f = compile(params.f);
  const g = params.g ? compile(params.g) : null;
  const a = Number(params.a), b = Number(params.b);
  const method = (params.method ?? (g ? "washer" : "disk")) as "disk" | "washer" | "shell";
  const inner = g ?? (() => 0);
  const N = 120;
  const xs = Array.from({ length: N + 1 }, (_, i) => a + ((b - a) * i) / N);
  const fmax = Math.max(...xs.map(f), 0.1);

  const stage = makeStage(host, 0.7, 360);
  const root = new THREE.Group();
  stage.scene.add(root);

  // Profile (in lathe coordinates: x = radius, y = position along the axis) → solid
  const P = (r: number, h: number) => new THREE.Vector2(Math.max(0, r), h);
  let profile: THREE.Vector2[];
  if (method === "shell") {
    profile = [P(a, 0), P(b, 0), ...xs.slice().reverse().map((x) => P(x, f(x))), P(a, 0)];
  } else {
    profile = [P(inner(a), a), ...xs.map((x) => P(f(x), x)), P(inner(b), b), ...xs.slice().reverse().map((x) => P(inner(x), x))];
  }
  const solidGeo = new THREE.LatheGeometry(profile, 96);
  if (method !== "shell") solidGeo.rotateZ(-Math.PI / 2); // lathe axis y → x axis
  const solid = new THREE.Mesh(
    solidGeo,
    new THREE.MeshStandardMaterial({ color: "#7aa2ff", transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false, roughness: 0.4 }),
  );
  root.add(solid);

  // The flat region being revolved, and its boundary curves
  const region = new THREE.Shape();
  region.moveTo(a, inner(a));
  for (const x of xs) region.lineTo(x, f(x));
  for (const x of xs.slice().reverse()) region.lineTo(x, inner(x));
  const regionMesh = new THREE.Mesh(
    new THREE.ShapeGeometry(region),
    new THREE.MeshBasicMaterial({ color: "#e6b450", transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }),
  );
  root.add(regionMesh);
  const line = (pts: THREE.Vector3[], color: string) =>
    root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color })));
  const span = Math.max(b, fmax) * 1.25;
  line(xs.map((x) => new THREE.Vector3(x, f(x), 0)), "#e6b450");
  if (g) line(xs.map((x) => new THREE.Vector3(x, g(x), 0)), "#ef6b6b");
  line([new THREE.Vector3(Math.min(0, a) - 0.2 * span, 0, 0), new THREE.Vector3(span, 0, 0)], method === "shell" ? "#9aa1b2" : "#3ccf91");
  line([new THREE.Vector3(0, -0.2 * span * (method === "shell" ? 0 : 1), 0), new THREE.Vector3(0, span, 0)], method === "shell" ? "#3ccf91" : "#9aa1b2");

  // One representative slice, moved by the slider
  const sliceMat = new THREE.MeshStandardMaterial({ color: "#3ccf91", roughness: 0.35, side: THREE.DoubleSide });
  const slice = new THREE.Mesh(new THREE.BufferGeometry(), sliceMat);
  root.add(slice);
  const dx = (b - a) / 24;
  const placeSlice = (t: number) => {
    slice.geometry.dispose();
    let prof: THREE.Vector2[];
    if (method === "shell") prof = [P(t - dx / 2, 0), P(t + dx / 2, 0), P(t + dx / 2, f(t)), P(t - dx / 2, f(t)), P(t - dx / 2, 0)];
    else prof = [P(inner(t), t - dx / 2), P(f(t), t - dx / 2), P(f(t), t + dx / 2), P(inner(t), t + dx / 2), P(inner(t), t - dx / 2)];
    const geo = new THREE.LatheGeometry(prof, 72);
    if (method !== "shell") geo.rotateZ(-Math.PI / 2);
    slice.geometry = geo;
  };

  const vol =
    method === "shell"
      ? simpson((x) => 2 * Math.PI * x * f(x), a, b)
      : simpson((x) => Math.PI * (f(x) ** 2 - inner(x) ** 2), a, b);
  const formula =
    method === "shell"
      ? `V = ∫ 2π·x·f(x) dx`
      : method === "washer"
        ? `V = ∫ π·(f(x)² − g(x)²) dx`
        : `V = ∫ π·f(x)² dx`;
  const ui = document.createElement("div");
  ui.className = "viewer3d-ui";
  ui.innerHTML = `<div class="v3-row"><label class="v3-slider">Slice at x = <b class="v3-t"></b>
      <input type="range" min="0" max="1000" value="500"></label></div>
    <div class="v3-info"><b>${method === "shell" ? "Shell method" : method === "washer" ? "Washer method" : "Disk method"}</b>
      · f(x) = ${esc(params.f)}${g ? `, g(x) = ${esc(params.g!)}` : ""} on [${a}, ${b}], rotated about the <b>${method === "shell" ? "y" : "x"}-axis</b>
      <div class="small">${formula} from ${a} to ${b} ≈ <b>${vol.toFixed(4)}</b>${
        Math.abs(vol / Math.PI - Math.round(vol / Math.PI)) < 1e-4 ? ` = ${Math.round(vol / Math.PI)}π` : ""
      }</div>
      <div class="muted small v3-slice"></div></div>`;
  host.appendChild(ui);
  const tOut = ui.querySelector<HTMLElement>(".v3-t")!;
  const sOut = ui.querySelector<HTMLElement>(".v3-slice")!;
  const range = ui.querySelector<HTMLInputElement>("input[type=range]")!;
  const onRange = () => {
    const t = a + dx / 2 + ((b - a - dx) * Number(range.value)) / 1000;
    tOut.textContent = t.toFixed(2);
    placeSlice(t);
    const piece =
      method === "shell"
        ? `shell: radius ${t.toFixed(2)}, height ${f(t).toFixed(2)} → volume ≈ 2π·r·h·Δx`
        : method === "washer"
          ? `washer: outer R = ${f(t).toFixed(2)}, inner r = ${inner(t).toFixed(2)} → volume ≈ π(R² − r²)Δx`
          : `disk: radius ${f(t).toFixed(2)} → volume ≈ π·r²·Δx`;
    sOut.textContent = `This ${piece}. Add up all slices as Δx → 0.`;
  };
  range.addEventListener("input", onRange);
  onRange();

  const cx = method === "shell" ? 0 : (a + b) / 2;
  const cy = method === "shell" ? fmax / 2 : 0;
  stage.controls.target.set(cx, cy, 0);
  const R = Math.max(b - Math.min(a, 0), 2 * fmax, 1);
  stage.camera.position.set(cx + R * 0.9, cy + R * 0.75, R * 1.9);
  stage.camera.lookAt(stage.controls.target);

  return {
    dispose() {
      range.removeEventListener("input", onRange);
      stage.dispose();
    },
  };
}
