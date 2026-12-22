/*
 * Canvas drawing for the V2 home hero: a fiber cable that runs through three collars and fans out to one end point per industry.
 * Geometry comes from the measured DOM, so the strands always meet the text next to them.
 */

export type Point = { x: number; y: number };

export type FiberLayout = {
  width: number;
  height: number;
  /** Where each group of strands ends, top to bottom. */
  ends: Point[];
  /** Where the cable is clamped together, in the order the light passes them. */
  collars: Point[];
  /** false: cable runs left to right and fans out on the right. true: cable runs down the left side (phones and tablets). */
  vertical: boolean;
};

export type FiberState = {
  /** 0 to 1: how much of the cable is drawn. */
  progress: number;
  /** Per group, 0 to 1: how strongly it is lit. */
  glow: Record<number, number>;
  /** Pointer position and how strongly it pushes the strands (0 to 1). */
  pointer: { x: number; y: number; force: number };
};

type Strand = { group: number; points: Float32Array; alpha: number; line: number; red: boolean; lit: boolean; phase: number; speed: number };

const STRANDS_PER_GROUP = 9;
const SAMPLES = 90;
const NAVY = "13,31,61";
const RED = "229,25,36";
const POINTER_REACH = 78;

/* Fixed pseudo-random numbers: the cable looks the same on every load. */
const noise = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 11.7) * 43758.5453;
  return value - Math.floor(value);
};

const bezier = (a: Point, b: Point, c: Point, d: Point, steps: number, out: Point[]) => {
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps, s = 1 - t;
    out.push({
      x: s * s * s * a.x + 3 * s * s * t * b.x + 3 * s * t * t * c.x + t * t * t * d.x,
      y: s * s * s * a.y + 3 * s * s * t * b.y + 3 * s * t * t * c.y + t * t * t * d.y,
    });
  }
};

/** Same path, with SAMPLES points at equal distances, so light moves at an even speed. */
const resample = (path: Point[]) => {
  const lengths = [0];
  for (let i = 1; i < path.length; i += 1) lengths.push(lengths[i - 1] + Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y));
  const total = lengths[lengths.length - 1];
  const out = new Float32Array(SAMPLES * 2);
  let k = 1;
  for (let i = 0; i < SAMPLES; i += 1) {
    const target = (i / (SAMPLES - 1)) * total;
    while (k < path.length - 1 && lengths[k] < target) k += 1;
    const span = lengths[k] - lengths[k - 1] || 1;
    const t = Math.min(1, Math.max(0, (target - lengths[k - 1]) / span));
    out[i * 2] = path[k - 1].x + (path[k].x - path[k - 1].x) * t;
    out[i * 2 + 1] = path[k - 1].y + (path[k].y - path[k - 1].y) * t;
  }
  return out;
};

export function buildStrands({ ends, collars, vertical }: FiberLayout): Strand[] {
  if (!ends.length || !collars.length) return [];
  const count = ends.length * STRANDS_PER_GROUP;
  /* Half the cable thickness: tight at a collar, loose between collars. */
  const tight = vertical ? 7 : 11, loose = vertical ? 13 : 32, reach = vertical ? 26 : 74;
  const half = (position: number) => {
    const pinch = collars.reduce((most, collar) => Math.max(most, Math.exp(-(((position - (vertical ? collar.y : collar.x)) / reach) ** 2))), 0);
    return loose + (tight - loose) * pinch;
  };

  return Array.from({ length: count }, (_, index) => {
    const group = Math.floor(index / STRANDS_PER_GROUP);
    const inGroup = (index % STRANDS_PER_GROUP) / (STRANDS_PER_GROUP - 1) - 0.5;
    /* -1 to 1 across the cable; the order matches the end points, so strands never cross. */
    const slot = (index / (count - 1)) * 2 - 1;
    const end = { x: ends[group].x, y: ends[group].y + inGroup * 5 };
    const path: Point[] = [];

    if (vertical) {
      const axis = collars[0].x;
      const top = collars[0].y - 74;
      const x = (y: number) => axis - slot * half(y);
      bezier({ x: -24, y: top + slot * loose }, { x: axis * 0.5, y: top + slot * loose }, { x: x(top + 54), y: top + 8 }, { x: x(top + 54), y: top + 54 }, 20, path);
      const turn = end.y - 30;
      for (let y = top + 58; y < turn; y += 6) path.push({ x: x(y), y });
      bezier({ x: x(turn), y: turn }, { x: x(turn), y: end.y - 6 }, { x: x(turn) + 6, y: end.y }, end, 14, path);
    } else {
      const axis = collars[0].y;
      const last = collars[collars.length - 1].x;
      const start = last + (end.x - last) * 0.16;
      /* After the last collar the cable opens up and is level again exactly where the fan begins, so there is no corner. */
      const open = (loose - tight) * Math.min(1, (start - last) / 90);
      const release = (x: number) => { const t = (x - last) / (start - last); return tight + open * t * t * (3 - 2 * t); };
      const y = (x: number) => axis + slot * (x > last ? release(x) : half(x));
      for (let x = -24; x < start; x += 8) path.push({ x, y: y(x) });
      const run = end.x - start;
      bezier({ x: start, y: y(start) }, { x: start + run * 0.62, y: y(start) }, { x: start + run * 0.5, y: end.y }, end, 48, path);
    }

    return {
      group,
      points: resample(path),
      alpha: 0.16 + noise(index) * 0.4,
      line: 0.7 + noise(index + 300) * 0.7,
      red: noise(index + 600) > 0.8,
      lit: index % 3 === 1,
      phase: noise(index + 900),
      speed: 0.1 + noise(index + 1200) * 0.09,
    };
  });
}

export function drawFiber(context: CanvasRenderingContext2D, layout: FiberLayout, strands: Strand[], state: FiberState, time: number) {
  const { width, height, vertical } = layout;
  context.clearRect(0, 0, width, height);
  if (state.progress <= 0) return;
  context.lineCap = "round";
  context.lineJoin = "round";
  const { pointer } = state;
  const moved = new Float32Array(SAMPLES * 2);

  for (const strand of strands) {
    const { points } = strand;
    for (let i = 0; i < SAMPLES; i += 1) {
      let x = points[i * 2], y = points[i * 2 + 1];
      /* Slow sway, fading to nothing at the end point. */
      const settle = 1 - (i / (SAMPLES - 1)) ** 4;
      const sway = Math.sin(time * 0.7 + i * 0.09 + strand.phase * 5) * (vertical ? 0.7 : 2) * settle;
      if (vertical) x += sway; else y += sway;
      if (pointer.force > 0.01) {
        const dx = x - pointer.x, dy = y - pointer.y;
        /* Zero at the pointer itself and fading outwards, so strands bend around it without a kink. */
        const push = 1.1 * Math.exp(-(dx * dx + dy * dy) / (POINTER_REACH * POINTER_REACH)) * pointer.force * settle;
        x += dx * push;
        y += dy * push;
      }
      moved[i * 2] = x;
      moved[i * 2 + 1] = y;
    }

    /* Strands arrive slightly apart, like a cable being pulled in. */
    const shown = Math.min(1, Math.max(0, state.progress * 1.18 - strand.phase * 0.18));
    const trace = (from: number, to: number) => {
      const a = Math.max(0, from) * (SAMPLES - 1), b = Math.min(shown, to) * (SAMPLES - 1);
      if (b <= a) return false;
      const at = (position: number) => {
        const i = Math.min(SAMPLES - 2, Math.floor(position)), t = position - i;
        return [moved[i * 2] + (moved[i * 2 + 2] - moved[i * 2]) * t, moved[i * 2 + 1] + (moved[i * 2 + 3] - moved[i * 2 + 1]) * t] as const;
      };
      context.beginPath();
      context.moveTo(...at(a));
      for (let i = Math.floor(a) + 1; i < b; i += 1) context.lineTo(moved[i * 2], moved[i * 2 + 1]);
      context.lineTo(...at(b));
      return true;
    };

    const glow = state.glow[strand.group] ?? 0;
    if (trace(0, 1)) {
      context.lineWidth = strand.line;
      context.strokeStyle = `rgba(${strand.red ? RED : NAVY},${strand.alpha * (1 - glow * 0.8)})`;
      context.stroke();
      if (glow > 0.01) {
        context.lineWidth = strand.line + 0.5;
        context.strokeStyle = `rgba(${RED},${glow * (0.4 + strand.alpha)})`;
        context.stroke();
      }
    }

    /* Light travelling along the strand. */
    if (strand.lit || glow > 0.4) {
      const strength = strand.lit ? 0.5 + glow * 0.5 : glow;
      const head = ((time * strand.speed + strand.phase) % 1) * 1.16;
      for (let step = 0; step < 4; step += 1) {
        if (!trace(head - 0.11 + step * 0.0275, Math.min(1, head))) continue;
        context.lineWidth = strand.line + 0.6 + step * 0.3;
        context.strokeStyle = `rgba(${RED},${strength * (0.14 + step * 0.17)})`;
        context.stroke();
      }
    }
  }
}
