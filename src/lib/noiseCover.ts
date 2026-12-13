export type CoverCategory = "research" | "product" | "company";

type Range = readonly [number, number];
type ColorSpec = { h: Range; l: Range; c: Range };
type Gamut = { a: ColorSpec; m: ColorSpec; b: ColorSpec; glow: ColorSpec; blob: ColorSpec };
type Color = { L: number; A: number; B: number };
type Field = {
  angle: number;
  spread: number;
  ridgePos: number;
  ridgeWidth: number;
  ridgeStrength: number;
  ridgeAlong: number;
  ridgeExtent: number;
  warp: number;
  freq: number;
  aniso: number;
  light: { x: number; y: number; strength: number };
  blob: { x: number; y: number; r: number; strength: number } | null;
};

const GAMUTS: Record<CoverCategory, Gamut> = {
  research: {
    a: { h: [248, 272], l: [.36, .44], c: [.13, .17] },
    m: { h: [238, 254], l: [.50, .58], c: [.13, .17] },
    b: { h: [212, 232], l: [.68, .78], c: [.08, .12] },
    glow: { h: [286, 310], l: [.82, .90], c: [.05, .08] },
    blob: { h: [186, 202], l: [.58, .70], c: [.07, .10] },
  },
  product: {
    a: { h: [146, 162], l: [.28, .38], c: [.10, .14] },
    m: { h: [118, 138], l: [.48, .58], c: [.12, .16] },
    b: { h: [88, 104], l: [.68, .78], c: [.12, .16] },
    glow: { h: [78, 94], l: [.86, .94], c: [.06, .09] },
    blob: { h: [166, 182], l: [.58, .70], c: [.05, .08] },
  },
  company: {
    a: { h: [0, 20], l: [.60, .68], c: [.14, .18] },
    m: { h: [338, 354], l: [.66, .74], c: [.11, .15] },
    b: { h: [300, 318], l: [.72, .80], c: [.08, .12] },
    glow: { h: [40, 54], l: [.86, .93], c: [.04, .06] },
    blob: { h: [24, 42], l: [.72, .80], c: [.11, .15] },
  },
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

function fnv1a(value: string) {
  let hash = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function makeColor(spec: ColorSpec, random: () => number): Color {
  const L = lerp(spec.l[0], spec.l[1], random());
  const C = lerp(spec.c[0], spec.c[1], random());
  const h = lerp(spec.h[0], spec.h[1], random()) * Math.PI / 180;
  return { L, A: C * Math.cos(h), B: C * Math.sin(h) };
}

function buildField(random: () => number): Field {
  const field: Field = {
    angle: lerp(36, 144, random()),
    spread: lerp(.95, 1.55, random()),
    ridgePos: lerp(.15, .85, random()),
    ridgeWidth: lerp(.16, .32, random()),
    ridgeStrength: lerp(.26, .50, random()),
    ridgeAlong: lerp(-.34, .34, random()),
    ridgeExtent: lerp(.42, .85, random()),
    warp: lerp(.12, .22, random()),
    freq: lerp(.50, .80, random()),
    aniso: lerp(.30, .62, random()),
    light: {
      x: random() < .5 ? lerp(.02, .42, random()) : lerp(.58, .98, random()),
      y: random() < .5 ? lerp(.02, .42, random()) : lerp(.58, .98, random()),
      strength: lerp(.04, .10, random()),
    },
    blob: null,
  };
  if (random() < .8) {
    field.blob = {
      x: random() < .5 ? lerp(.02, .34, random()) : lerp(.66, .98, random()),
      y: random() < .5 ? lerp(.02, .34, random()) : lerp(.66, .98, random()),
      r: lerp(.50, .85, random()),
      strength: lerp(.22, .42, random()),
    };
  }
  return field;
}

function hash2(x: number, y: number, seed: number) {
  let hash = Math.imul(x, 0x27d4eb2d) ^ Math.imul(y, 0x165667b1) ^ Math.imul(seed, 0x9e3779b1);
  hash = Math.imul(hash ^ (hash >>> 15), 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
}

function noise2(x: number, y: number, seed: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x: number, y: number, seed: number) {
  let sum = 0;
  let amplitude = .55;
  let norm = 0;
  for (let octave = 0; octave < 3; octave += 1) {
    sum += amplitude * noise2(x, y, seed + octave * 131);
    norm += amplitude;
    x *= 2.03;
    y *= 2.01;
    amplitude *= .5;
  }
  return sum / norm;
}

function paintField(gamut: Gamut, field: Field, seed: number, resolution: number) {
  const canvas = document.createElement("canvas");
  canvas.width = resolution;
  canvas.height = resolution;
  const context = canvas.getContext("2d");
  if (!context) return canvas;
  const image = context.createImageData(resolution, resolution);
  const data = image.data;
  const random = mulberry32(seed);
  const palette = {
    a: makeColor(gamut.a, random),
    m: makeColor(gamut.m, random),
    b: makeColor(gamut.b, random),
    glow: makeColor(gamut.glow, random),
    blob: makeColor(gamut.blob, random),
  };
  const angle = field.angle * Math.PI / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  for (let y = 0; y < resolution; y += 1) {
    const v = (y + .5) / resolution;
    for (let x = 0; x < resolution; x += 1) {
      const u = (x + .5) / resolution;
      const dx = u - .5;
      const dy = v - .5;
      const px = dx * cos + dy * sin;
      const py = -dx * sin + dy * cos;
      const n1 = fbm(px * field.freq * 1.7 + 8.3, py * field.freq * field.aniso * 1.7 + 3.1, seed);
      const n2 = fbm(px * field.freq * .9 + 21.7, py * field.freq * field.aniso * .9 + 14.9, seed + 977);
      const t = .5 + px * field.spread + (n1 - .5) * field.warp * 2 + (n2 - .5) * field.warp * 1.1;
      const k = smoothstep(.05, .95, t);
      let L: number;
      let A: number;
      let B: number;
      if (k < .5) {
        const q = k * 2;
        L = lerp(palette.a.L, palette.m.L, q);
        A = lerp(palette.a.A, palette.m.A, q);
        B = lerp(palette.a.B, palette.m.B, q);
      } else {
        const q = (k - .5) * 2;
        L = lerp(palette.m.L, palette.b.L, q);
        A = lerp(palette.m.A, palette.b.A, q);
        B = lerp(palette.m.B, palette.b.B, q);
      }
      if (field.blob) {
        const bdx = u - field.blob.x;
        const bdy = v - field.blob.y;
        const distance = Math.hypot(bdx, bdy) / field.blob.r;
        const amount = Math.exp(-distance * distance * 1.7) * field.blob.strength;
        L = lerp(L, palette.blob.L, amount);
        A = lerp(A, palette.blob.A, amount);
        B = lerp(B, palette.blob.B, amount);
      }
      const ridgeDistance = (t - field.ridgePos) / field.ridgeWidth;
      const ridgeAlong = (py - field.ridgeAlong) / field.ridgeExtent;
      const ridge = Math.exp(-ridgeDistance * ridgeDistance) * Math.exp(-ridgeAlong * ridgeAlong) * field.ridgeStrength;
      L = lerp(L, palette.glow.L, ridge);
      A = lerp(A, palette.glow.A, ridge);
      B = lerp(B, palette.glow.B, ridge);
      const lightDistance = Math.hypot(u - field.light.x, v - field.light.y);
      L = lerp(L, .94, Math.exp(-lightDistance * lightDistance * 3) * field.light.strength);

      const lPrime = L + .3963377774 * A + .2158037573 * B;
      const mPrime = L - .1055613458 * A - .0638541728 * B;
      const sPrime = L - .0894841775 * A - 1.291485548 * B;
      const l = lPrime ** 3;
      const m = mPrime ** 3;
      const s = sPrime ** 3;
      const linear = [
        4.0767416621 * l - 3.3077115913 * m + .2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
        -.0041960863 * l - .7034186147 * m + 1.707614701 * s,
      ];
      const offset = (y * resolution + x) * 4;
      for (let channel = 0; channel < 3; channel += 1) {
        const value = Math.max(0, Math.min(1, linear[channel]));
        data[offset + channel] = Math.round((value <= .0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - .055) * 255);
      }
      data[offset + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas;
}

export function renderNoiseCover(
  canvas: HTMLCanvasElement,
  title: string,
  category: CoverCategory = "research",
  variant = 1,
) {
  const size = Math.max(320, Math.min(520, Math.round(canvas.clientWidth * (window.devicePixelRatio || 1))));
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) return;
  const seed = fnv1a(`${title.trim()}|${category}|${variant}`);
  const random = mulberry32(seed);
  const low = paintField(GAMUTS[category], buildField(random), seed, 168);
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.drawImage(low, 0, 0, size, size);
  const image = context.getImageData(0, 0, size, size);
  const grain = mulberry32(seed ^ 0xa5a5a5a5);
  for (let index = 0; index < image.data.length; index += 4) {
    const amount = (grain() * 2 - 1) * 3.2;
    image.data[index] += amount;
    image.data[index + 1] += amount;
    image.data[index + 2] += amount;
  }
  context.putImageData(image, 0, 0);
}
