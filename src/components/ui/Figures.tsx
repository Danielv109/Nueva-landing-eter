/**
 * Hand-built medical line-art illustrations (pure SVG, no assets).
 * Each one is animated with CSS (see globals.css) and scales responsively
 * via a fixed viewBox + preserveAspectRatio, so they stay crisp at any size.
 * Motion is disabled automatically under prefers-reduced-motion.
 */

type P = [number, number];

const points = (arr: P[]) => arr.map(([x, y]) => `${x},${y}`).join(" ");

const rhombus = (cx: number, cy: number, wx: number, wy: number): P[] => [
  [cx, cy - wy],
  [cx + wx, cy],
  [cx, cy + wy],
  [cx - wx, cy],
];

const EDGE = "rgba(27,35,48,0.45)";
const FACE_STROKE = "rgba(27,35,48,0.14)";
const FACE_FILL = "rgba(27,35,48,0.03)";
const ACCENT = "#2563eb";

const VIEWBOX = "0 0 240 220";

type FigProps = { className?: string };

const svgBase = (className?: string) => ({
  className,
  viewBox: VIEWBOX,
  fill: "none" as const,
  preserveAspectRatio: "xMidYMid meet",
  "aria-hidden": true,
});

/* ------------------------------------------------------------------ */
/*  FIG 0.1 — Unified medical record (floating layered files)         */
/* ------------------------------------------------------------------ */
export function FigureRecords({ className }: FigProps) {
  const cx = 120;
  const wx = 66;
  const wy = 32;
  const th = 13;
  const gap = 17;
  const slabs = [0, 1, 2, 3];
  const topY = 74;

  return (
    <svg {...svgBase(className)}>
      <g className="fig-float">
        {slabs.map((s) => {
          const y = topY + s * gap;
          const L: P = [cx - wx, y];
          const R: P = [cx + wx, y];
          const B: P = [cx, y + wy];
          const Ld: P = [L[0], L[1] + th];
          const Rd: P = [R[0], R[1] + th];
          const Bd: P = [B[0], B[1] + th];
          return (
            <g key={s}>
              <polygon points={points([L, B, Bd, Ld])} fill={FACE_FILL} stroke={FACE_STROKE} />
              <polygon points={points([R, B, Bd, Rd])} fill={FACE_FILL} stroke={FACE_STROKE} />
              <polygon points={points(rhombus(cx, y, wx, wy))} stroke={EDGE} />
            </g>
          );
        })}
        {/* medical cross floating over the top record */}
        <g
          className="fig-pulse"
          stroke={ACCENT}
          strokeWidth={3}
          strokeLinecap="round"
        >
          <line x1={cx} y1={topY - 11} x2={cx} y2={topY + 11} />
          <line x1={cx - 11} y1={topY} x2={cx + 11} y2={topY} />
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  FIG 0.2 — Connected care team (pulsing nodes + data flow)         */
/* ------------------------------------------------------------------ */
export function FigureNetwork({ className }: FigProps) {
  const cx = 120;
  const cy = 110;
  const radius = 72;
  const nodes: P[] = Array.from({ length: 6 }, (_, i) => {
    const a = (-90 + i * 60) * (Math.PI / 180);
    return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)];
  });

  return (
    <svg {...svgBase(className)}>
      {/* connections with animated data flow */}
      {nodes.map(([x, y], i) => (
        <line
          key={`l${i}`}
          x1={cx}
          y1={cy}
          x2={x}
          y2={y}
          stroke={FACE_STROKE}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <line
          key={`f${i}`}
          x1={cx}
          y1={cy}
          x2={x}
          y2={y}
          stroke={ACCENT}
          strokeOpacity={0.6}
          className="fig-flow"
          style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}

      {/* outer nodes */}
      {nodes.map(([x, y], i) => (
        <circle
          key={`n${i}`}
          cx={x}
          cy={y}
          r={6}
          fill="#ffffff"
          stroke={EDGE}
          className="fig-beat"
          style={{ animationDelay: `${i * 0.22}s` }}
        />
      ))}

      {/* central hub with heart pulse */}
      <circle cx={cx} cy={cy} r={16} fill="rgba(37,99,235,0.10)" stroke={EDGE} />
      <path
        className="fig-pulse"
        d="M120 117c-4-3.6-8-6-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 4-4 6.4-8 10Z"
        fill={ACCENT}
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  FIG 0.3 — Real-time vitals (animated ECG sweep)                   */
/* ------------------------------------------------------------------ */
const ECG_PATH =
  "M10 110 H64 l5 -7 4 12 5 -40 5 52 4 -17 5 0 H148 l5 -7 4 12 5 -40 5 52 4 -17 5 0 H230";

export function FigureVitals({ className }: FigProps) {
  return (
    <svg {...svgBase(className)}>
      {/* baseline grid ticks */}
      {[40, 110, 180].map((y) => (
        <line key={y} x1={10} y1={y} x2={230} y2={y} stroke="rgba(255,255,255,0.05)" />
      ))}

      {/* faint full trace */}
      <path d={ECG_PATH} stroke={FACE_STROKE} strokeWidth={1.5} strokeLinejoin="round" />
      {/* bright moving sweep */}
      <path
        className="fig-sweep"
        d={ECG_PATH}
        stroke={ACCENT}
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
