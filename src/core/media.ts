// Rich-media lines inside card Markdown (see docs/CONTENT_FORMAT.md):
//
//   ![Caption text](media/neuro/gray728.svg)
//   ::3d brain highlight=hippocampus,amygdala view=medial
//   ::3d revolution f=sqrt(x) a=0 b=4 method=disk
//
// Both must sit on a line of their own. Parsing lives in core so the build-time
// validator and the UI agree on the syntax.

import { BRAIN_STRUCTURES, BRAIN_VIEWS } from "./brain-atlas.js";
import { compile } from "./expr.js";

export interface ImageRef {
  alt: string;
  src: string;
}

export interface Model3D {
  model: string;
  params: Record<string, string>;
}

const IMAGE_LINE = /^\s*!\[(.*)\]\(([^)\s]+)\)\s*$/;
const MODEL_LINE = /^\s*::3d\s+([a-z-]+)((?:\s+[a-z]+=\S+)*)\s*$/;
const SAFE_LOCAL = /^media\/[a-z0-9_\-/]+\.(svg|png|jpe?g|webp)$/i;

export function parseImageLine(line: string): ImageRef | null {
  const m = line.match(IMAGE_LINE);
  if (!m) return null;
  const src = m[2];
  if (!(SAFE_LOCAL.test(src) && !src.includes("..")) && !/^https:\/\/[^\s"'<>]+$/.test(src)) return null;
  return { alt: m[1], src };
}

export function parseModelLine(line: string): Model3D | null {
  const m = line.match(MODEL_LINE);
  if (!m) return null;
  const params: Record<string, string> = {};
  for (const kv of m[2].trim().split(/\s+/).filter(Boolean)) {
    const eq = kv.indexOf("=");
    params[kv.slice(0, eq)] = kv.slice(eq + 1);
  }
  return { model: m[1], params };
}

export const MODELS = ["brain", "revolution"] as const;

/** Problems with a 3D directive, for the content validator. */
export function checkModel(m: Model3D): string[] {
  const out: string[] = [];
  if (!(MODELS as readonly string[]).includes(m.model)) return [`unknown 3D model "${m.model}"`];
  if (m.model === "brain") {
    const ids = new Set(BRAIN_STRUCTURES.map((s) => s.id));
    for (const h of (m.params.highlight ?? "").split(",").filter(Boolean))
      if (!ids.has(h)) out.push(`unknown brain structure "${h}"`);
    if (m.params.view && !(m.params.view in BRAIN_VIEWS)) out.push(`unknown brain view "${m.params.view}"`);
    for (const k of Object.keys(m.params))
      if (!["highlight", "view", "xray"].includes(k)) out.push(`unknown brain option "${k}"`);
  } else {
    for (const k of ["f", "a", "b"]) if (!m.params[k]) out.push(`revolution needs ${k}=`);
    for (const k of ["f", "g"]) {
      if (!m.params[k]) continue;
      try {
        compile(m.params[k]);
      } catch (e) {
        out.push(String((e as Error).message));
      }
    }
    for (const k of ["a", "b"]) if (m.params[k] && !Number.isFinite(Number(m.params[k]))) out.push(`${k} must be a number`);
    if (m.params.method && !["disk", "washer", "shell"].includes(m.params.method))
      out.push(`method must be disk, washer or shell`);
  }
  return out;
}

/** Every media line in a block of Markdown (skipping code fences). */
export function scanMedia(text: string): { images: ImageRef[]; models: Model3D[]; bad: string[] } {
  const images: ImageRef[] = [];
  const models: Model3D[] = [];
  const bad: string[] = [];
  let fence = false;
  for (const line of text.split("\n")) {
    if (/^\s*```/.test(line)) fence = !fence;
    if (fence) continue;
    if (/^\s*!\[/.test(line)) {
      const img = parseImageLine(line);
      if (img) images.push(img);
      else bad.push(`bad image line: ${line.trim()}`);
    } else if (/^\s*::3d\b/.test(line)) {
      const m = parseModelLine(line);
      if (m) models.push(m);
      else bad.push(`bad 3d line: ${line.trim()}`);
    }
  }
  return { images, models, bad };
}
