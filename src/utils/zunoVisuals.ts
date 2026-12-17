const SAMPLES = 96;
const TAU = Math.PI * 2;

function polygonRadius(sides: number, angle: number, rotationOffset: number): number {
  const sector = TAU / sides;
  const shifted = ((((angle - rotationOffset) % sector) + sector) % sector) - sector * 0.5;
  return Math.cos(Math.PI / sides) / Math.max(0.25, Math.cos(shifted));
}

function normalizeProfile(raw: number[], targetMean: number): number[] {
  const avg = raw.reduce((acc, v) => acc + v, 0) / raw.length;
  return raw.map((v) => (v / avg) * targetMean);
}

function buildOrganicProfiles(): number[][] {
  const specs: Array<{ fn: (a: number) => number; mean: number }> = [
    { fn: (a) => 1 + 0.08 * Math.cos(10 * a), mean: 0.94 }, // Scalloped Sun
    { fn: (a) => polygonRadius(5, a, -Math.PI / 2), mean: 0.94 }, // Pentagon
    {
      fn: (a) => {
        const p = 3.2;
        const c = Math.abs(Math.cos(a)) / 0.82;
        const s = Math.abs(Math.sin(a)) / 1.0;
        return Math.pow(Math.pow(c, p) + Math.pow(s, p), -1 / p);
      },
      mean: 0.92,
    }, // Soft Pill/Squircle
    { fn: (a) => 1 + 0.11 * Math.cos(8 * a), mean: 0.94 }, // 8-lobe Flower
    { fn: (a) => polygonRadius(6, a, 0), mean: 0.94 }, // Hexagon
    { fn: (a) => polygonRadius(4, a, Math.PI / 4), mean: 0.93 }, // Rounded Diamond
  ];

  return specs.map(({ fn, mean }) => {
    const raw = Array.from({ length: SAMPLES }, (_, i) => fn((i / SAMPLES) * TAU));
    return normalizeProfile(raw, mean);
  });
}

export const ORGANIC_PROFILES = buildOrganicProfiles();

export function getInterpolatedOrganicPath(
  shapeProgress: number,
  size: number,
  radiusScale = 1,
  pulseBoost = 0
): string {
  const count = ORGANIC_PROFILES.length;
  const wrapped = ((shapeProgress % count) + count) % count;
  const idxA = Math.floor(wrapped);
  const idxB = (idxA + 1) % count;
  const frac = wrapped - idxA;
  const smoothFrac = frac * frac * (3 - 2 * frac);

  const profA = ORGANIC_PROFILES[idxA];
  const profB = ORGANIC_PROFILES[idxB];
  const cx = size / 2;
  const cy = size / 2;
  const baseRadius = (size / 2) * 0.92 * radiusScale;

  const points: Array<[number, number]> = [];
  for (let i = 0; i < SAMPLES; i++) {
    const angle = (i / SAMPLES) * TAU;
    const rNorm = profA[i] * (1 - smoothFrac) + profB[i] * smoothFrac;
    const ripple = pulseBoost > 0 ? Math.sin(angle * 6 + shapeProgress * 3) * pulseBoost : 0;
    const r = baseRadius * (rNorm + ripple);
    points.push([cx + Math.cos(angle) * r, cy + Math.sin(angle) * r]);
  }

  return (
    points
      .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`)
      .join(' ') + ' Z'
  );
}

export interface WavyPathResult {
  fullPath: string;
  activePath: string;
  thumb: { x: number; y: number };
}

export function buildWavySeekPath(
  fraction: number,
  phase: number,
  isPlaying: boolean,
  width = 360,
  height = 48
): WavyPathResult {
  const safeFraction = Math.max(0, Math.min(1, Number.isFinite(fraction) ? fraction : 0));
  const amp = isPlaying ? 2.6 : 1.3;
  const padX = 12;
  const spanX = width - padX * 2;
  const steps = 90;

  const pointAt = (t: number): { x: number; y: number } => {
    const clamped = Math.max(0, Math.min(1, t));
    const env = Math.pow(Math.max(0, Math.sin(Math.PI * clamped)), 0.65);
    const broadBend =
      Math.sin(clamped * Math.PI * 4.2 - 0.15) * 3.0 +
      Math.sin(clamped * Math.PI * 7.6 + 0.65) * 1.1;
    const ripple = Math.sin(clamped * 34 - phase) * amp * env;
    return {
      x: padX + clamped * spanX,
      y: height * 0.54 - clamped * 3.5 + broadBend * env + ripple,
    };
  };

  const fullPts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const p = pointAt(i / steps);
    fullPts.push(`${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)},${p.y.toFixed(2)}`);
  }

  const activeSteps = Math.max(1, Math.round(steps * safeFraction));
  const activePts: string[] = [];
  for (let i = 0; i <= activeSteps; i++) {
    const t = (safeFraction * i) / activeSteps;
    const p = pointAt(t);
    activePts.push(`${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)},${p.y.toFixed(2)}`);
  }

  return {
    fullPath: fullPts.join(' '),
    activePath: safeFraction > 0 ? activePts.join(' ') : '',
    thumb: pointAt(safeFraction),
  };
}
