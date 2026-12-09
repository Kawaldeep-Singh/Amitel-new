export type IsoPoint = { px: number; py: number };
export type IsoColors = { top: string; left: string; right: string };

export const isoColors = {
  light: { top: "#ffffff", left: "#e2e8f0", right: "#cbd5e1" },
  navy: { top: "#1e3a6e", left: "#0d1f3d", right: "#0a1730" },
  red: { top: "#ff4b55", left: "#e51924", right: "#b3121b" },
} satisfies Record<string, IsoColors>;

export function project(x: number, y: number, z: number, s = 1): IsoPoint {
  return { px: (x - y) * 0.866 * s, py: (x + y) * 0.5 * s - z * s };
}

export function isoBox({ x, y, w, d, h, s = 1 }: {
  x: number; y: number; w: number; d: number; h: number; s?: number; colors?: IsoColors;
}) {
  const point = (a: number, b: number, c: number) => {
    const { px, py } = project(a, b, c, s);
    return `${px},${py}`;
  };
  return {
    top: [point(x,y,h), point(x+w,y,h), point(x+w,y+d,h), point(x,y+d,h)].join(" "),
    left: [point(x,y,h), point(x,y+d,h), point(x,y+d,0), point(x,y,0)].join(" "),
    right: [point(x,y+d,h), point(x+w,y+d,h), point(x+w,y+d,0), point(x,y+d,0)].join(" "),
  };
}
