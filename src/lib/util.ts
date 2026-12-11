const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function parse(s: string): { y: number; m: number } {
  const [y, m] = s.split('-').map(Number);
  return { y, m: m || 12 };
}

/** "Sep 2025 – Aug 2026, 1 yr" style label. start null means only the end year is known. */
export function dateRange(start: string | null, end: string | null): string {
  if (!start) return end ? `Completed ${end}` : '';
  const a = parse(start);
  const now = new Date();
  const b = end ? parse(end) : { y: now.getFullYear(), m: now.getMonth() + 1 };
  const months = Math.max(1, (b.y - a.y) * 12 + (b.m - a.m) + 1);
  const yy = Math.floor(months / 12);
  const mm = months % 12;
  const dur = [yy ? `${yy} yr${yy > 1 ? 's' : ''}` : '', mm ? `${mm} mo${mm > 1 ? 's' : ''}` : ''].filter(Boolean).join(' ');
  const from = `${MONTHS[a.m - 1]} ${a.y}`;
  const to = end ? `${MONTHS[b.m - 1]} ${b.y}` : 'present';
  return `${from} – ${to}, ${dur}`;
}

/** Deterministic pseudo-random numbers so generated art is identical on every load. */
export function seeded(seed: number): () => number {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

type Pt = [number, number];

/** Smooth closed or open path through points (Catmull-Rom converted to cubic Béziers). */
export function smoothPath(p: Pt[], closed: boolean): string {
  const n = p.length;
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = p[closed ? (i - 1 + n) % n : Math.max(i - 1, 0)];
    const p1 = p[i];
    const p2 = p[(i + 1) % n];
    const p3 = p[closed ? (i + 2) % n : Math.min(i + 2, n - 1)];
    const c = [
      p1[0] + (p2[0] - p0[0]) / 6,
      p1[1] + (p2[1] - p0[1]) / 6,
      p2[0] - (p3[0] - p1[0]) / 6,
      p2[1] - (p3[1] - p1[1]) / 6,
      p2[0],
      p2[1],
    ];
    d += 'C' + c.map((v) => v.toFixed(1)).join(' ');
  }
  return d + (closed ? 'Z' : '');
}

/** A wobbly closed ring, used to draw topographic contours. */
export function contourRing(cx: number, cy: number, rx: number, ry: number, phase: number, amp = 0.12): string {
  const pts: Pt[] = [];
  for (let i = 0; i < 22; i++) {
    const t = (i / 22) * Math.PI * 2;
    const r = 1 + amp * Math.sin(3 * t + phase) + amp * 0.6 * Math.cos(5 * t + phase * 1.7) + amp * 0.3 * Math.sin(7 * t - phase);
    pts.push([cx + rx * r * Math.cos(t), cy + ry * r * Math.sin(t)]);
  }
  return smoothPath(pts, true);
}

/** A field of contour lines covering a width × height box. */
export function contourField(w: number, h: number, seed: number, hills = 10): string {
  const rnd = seeded(seed);
  let d = '';
  for (let k = 0; k < hills; k++) {
    const cx = rnd() * w;
    const cy = rnd() * h;
    const rx = 80 + rnd() * w * 0.18;
    const ry = 60 + rnd() * h * 0.2;
    const rings = 6 + Math.floor(rnd() * 7);
    const ph = rnd() * 6;
    for (let i = 0; i < rings; i++) {
      const s = 1 - i / (rings + 1);
      d += contourRing(cx + i * 3, cy - i * 2, rx * s, ry * s, ph + i * 0.3);
    }
  }
  return d;
}

/** Ordinary least-squares line through (x, y) points. */
export function linreg(xs: number[], ys: number[]): { slope: number; intercept: number; r2: number; at: (x: number) => number } {
  const n = xs.length;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
    syy += (ys[i] - my) ** 2;
  }
  const slope = sxy / sxx;
  const intercept = my - slope * mx;
  const r2 = syy === 0 ? 1 : (sxy * sxy) / (sxx * syy);
  return { slope, intercept, r2, at: (x: number) => slope * x + intercept };
}

export const fmt = (v: number, d = 1) => v.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });
