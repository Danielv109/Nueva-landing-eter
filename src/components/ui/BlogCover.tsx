/**
 * Hand-designed blog cover art (pure SVG, no assets / no AI imagery).
 * Each variant is a small branded "product illustration" themed to the post,
 * built with soft gradients, floating UI cards and topic iconography.
 * Scales to any container via a fixed viewBox + preserveAspectRatio="slice".
 */

import type { Cover } from "@/lib/blog";

const W = 480;
const H = 300;

const STROKE = "rgba(27,35,48,0.08)";

function Card({
  x,
  y,
  w,
  h,
  r = 12,
  fill = "#ffffff",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  fill?: string;
}) {
  return (
    <>
      <rect x={x} y={y + 4} width={w} height={h} rx={r} fill="rgba(27,35,48,0.10)" />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={STROKE} />
    </>
  );
}

function Line({ x, y, w, c = "rgba(27,35,48,0.14)" }: { x: number; y: number; w: number; c?: string }) {
  return <rect x={x} y={y} width={w} height={5} rx={2.5} fill={c} />;
}

/* ------------------------------------------------------------------ */

function Whatsapp() {
  return (
    <g>
      {/* watermark bubble */}
      <path
        d="M120 70c-55 0-100 38-100 86 0 24 12 45 30 60l-8 36 42-18c11 3 23 5 36 5 55 0 100-38 100-88s-45-81-100-81Z"
        fill="rgba(37,99,235,0.08)"
      />
      {/* incoming chat card */}
      <Card x={70} y={96} w={210} h={64} />
      <Line x={88} y={116} w={150} />
      <Line x={88} y={132} w={110} />
      {/* assistant confirm card */}
      <Card x={210} y={176} w={210} h={70} fill="#e8eefc" />
      <Line x={228} y={196} w={150} c="rgba(37,99,235,0.35)" />
      <g transform="translate(228,216)">
        <rect width={120} height={20} rx={10} fill="#2563eb" />
        <path d="M12 10l5 5 9-10" stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x={34} y={14} fontSize={11} fill="#fff" fontFamily="sans-serif" fontWeight="600">
          Cita 10:00
        </text>
      </g>
      {/* calendar chip */}
      <g transform="translate(338,78)">
        <Card x={0} y={0} w={70} h={70} r={14} />
        <rect x={14} y={16} width={42} height={8} rx={4} fill="#3a7bd5" />
        <rect x={14} y={32} width={42} height={26} rx={6} fill="#eaf0fb" />
        <text x={35} y={51} fontSize={18} fill="#3a7bd5" fontFamily="sans-serif" fontWeight="700" textAnchor="middle">
          17
        </text>
      </g>
    </g>
  );
}

function Records() {
  return (
    <g>
      <path d="M360 40l60 40v150l-60 40-60-40V80Z" fill="rgba(58,123,213,0.08)" />
      {/* stacked record cards */}
      <Card x={96} y={70} w={230} h={150} />
      <Card x={120} y={92} w={230} h={150} />
      <Card x={144} y={114} w={230} h={150} />
      <Line x={168} y={140} w={150} />
      <Line x={168} y={160} w={190} />
      <Line x={168} y={180} w={120} />
      <Line x={168} y={200} w={170} />
      {/* medical cross badge */}
      <g transform="translate(316,96)">
        <circle cx={0} cy={0} r={26} fill="#2563eb" />
        <path d="M0 -12V12M-12 0H12" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      </g>
    </g>
  );
}

function Reminders() {
  return (
    <g>
      <path d="M40 60h0" />
      {/* calendar card */}
      <Card x={86} y={64} w={240} h={172} />
      <rect x={86} y={64} width={240} height={36} rx={12} fill="#d99a1c" />
      <rect x={86} y={88} width={240} height={12} fill="#d99a1c" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4].map((c) => {
          const hot = r === 1 && c === 2;
          return (
            <rect
              key={`${r}-${c}`}
              x={104 + c * 42}
              y={118 + r * 28}
              width={28}
              height={20}
              rx={5}
              fill={hot ? "#2563eb" : "#eef0f3"}
            />
          );
        }),
      )}
      {/* bell badge */}
      <g transform="translate(300,150)">
        <circle cx={0} cy={0} r={32} fill="#fff" stroke={STROKE} />
        <circle cx={0} cy={0} r={32} fill="none" />
        <path
          d="M-12 6c0-10 4-12 4-20a8 8 0 0 1 16 0c0 8 4 10 4 20Z"
          fill="none"
          stroke="#2563eb"
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <path d="M-3 12a3 3 0 0 0 6 0" fill="none" stroke="#2563eb" strokeWidth={3} strokeLinecap="round" />
        <circle cx={14} cy={-14} r={8} fill="#d2596e" />
      </g>
      {/* confirmation pill */}
      <g transform="translate(250,210)">
        <rect width={150} height={26} rx={13} fill="#e8eefc" stroke={STROKE} />
        <path d="M14 13l5 5 9-10" stroke="#2563eb" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x={36} y={17} fontSize={11} fill="#2563eb" fontFamily="sans-serif" fontWeight="600">
          Recordatorio enviado
        </text>
      </g>
    </g>
  );
}

function Ai() {
  const nodes = [
    [110, 90],
    [80, 200],
    [180, 230],
    [250, 150],
    [180, 70],
  ];
  return (
    <g>
      {/* network */}
      {nodes.map(([x, y], i) => (
        <line key={i} x1={170} y1={150} x2={x} y2={y} stroke="rgba(99,102,241,0.35)" strokeWidth={2} />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={10} fill="#fff" stroke="rgba(27,35,48,0.18)" />
      ))}
      <circle cx={170} cy={150} r={22} fill="#6366f1" />
      <path
        d="M170 138v24M158 150h24M163 143l14 14M177 143l-14 14"
        stroke="#fff"
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      {/* summary card */}
      <g transform="translate(280,96)">
        <Card x={0} y={0} w={150} h={110} />
        <g transform="translate(18,20)">
          <path d="M6 0l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#2563eb" />
          <text x={20} y={9} fontSize={12} fill="#1b2330" fontFamily="sans-serif" fontWeight="600">
            Resumen
          </text>
        </g>
        <Line x={18} y={48} w={114} />
        <Line x={18} y={66} w={96} />
        <Line x={18} y={84} w={114} />
      </g>
    </g>
  );
}

function Security() {
  return (
    <g>
      {/* shield */}
      <g transform="translate(150,150)">
        <path d="M0 -86l70 30v62c0 50-30 78-70 92-40-14-70-42-70-92v-62Z" fill="rgba(58,123,213,0.10)" />
        <path
          d="M0 -64l50 22v44c0 36-22 56-50 66-28-10-50-30-50-66v-44Z"
          fill="#fff"
          stroke={STROKE}
        />
        {/* lock */}
        <rect x={-22} y={-6} width={44} height={36} rx={8} fill="#3a7bd5" />
        <path d="M-12 -6v-10a12 12 0 0 1 24 0v10" fill="none" stroke="#3a7bd5" strokeWidth={5} />
        <circle cx={0} cy={10} r={5} fill="#fff" />
        <rect x={-2} y={10} width={4} height={10} rx={2} fill="#fff" />
      </g>
      {/* encrypted card */}
      <g transform="translate(280,110)">
        <Card x={0} y={0} w={150} h={90} />
        <g transform="translate(18,22)">
          <rect width={16} height={16} rx={4} fill="#e8eefc" />
          <path d="M4 8l3 3 5-6" stroke="#2563eb" strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x={24} y={13} fontSize={12} fill="#1b2330" fontFamily="sans-serif" fontWeight="600">
            Cifrado activo
          </text>
        </g>
        <Line x={18} y={52} w={114} />
        <Line x={18} y={68} w={84} />
      </g>
    </g>
  );
}

const variants: Record<Cover, { from: string; to: string; scene: () => React.ReactNode }> = {
  whatsapp: { from: "#e8eefc", to: "#eaf0fb", scene: Whatsapp },
  records: { from: "#eaf0fb", to: "#eeedfb", scene: Records },
  reminders: { from: "#fdf3df", to: "#e8eefc", scene: Reminders },
  ai: { from: "#eeedfb", to: "#e8eefc", scene: Ai },
  security: { from: "#eaf0fb", to: "#f1f3f6", scene: Security },
};

export function BlogCover({ variant, className }: { variant: Cover; className?: string }) {
  const v = variants[variant];
  const Scene = v.scene;
  const gid = `bg-${variant}`;
  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={v.from} />
          <stop offset="1" stopColor={v.to} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${gid})`} />
      <Scene />
    </svg>
  );
}
