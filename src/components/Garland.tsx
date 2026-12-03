/**
 * Marigold toran (garland with mango leaves) and floating sky lanterns
 * for the invitation cover. Coordinates are in screen px (284 wide).
 */
import { useRef, useState, type CSSProperties } from "react";

const W = 284;

type Pt = { x: number; y: number };

const quad = (p0: [number, number], p1: [number, number], p2: [number, number], n: number, t0 = 0.05, t1 = 0.95): Pt[] =>
  Array.from({ length: n }, (_, i) => {
    const t = t0 + ((t1 - t0) * i) / (n - 1);
    const u = 1 - t;
    return {
      x: +(u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0]).toFixed(2),
      y: +(u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]).toFixed(2),
    };
  });

const TOP: Pt[] = Array.from({ length: 24 }, (_, i) => {
  const t = i / 23;
  const sag = Math.sin(t * Math.PI) * 3.5;
  return { x: +(4 + t * 276).toFixed(2), y: +(6.5 + sag).toFixed(2) };
});
const SWAG_L = quad([8, 14], [62, 86], [134, 15], 11);
const SWAG_R = SWAG_L.map((p) => ({ x: +(W - p.x).toFixed(2), y: p.y }));
const SIDE_Y = Array.from({ length: 17 }, (_, i) => +(18 + i * 13.4).toFixed(1));
const LEAVES = Array.from({ length: 16 }, (_, i) => ({
  x: 24 + i * 15.2,
  len: i % 2 ? 24 : 31,
  rot: i % 2 ? 5.5 : -4.5,
}));

const leafPath = (len: number) => {
  const a = (len * 0.22).toFixed(1);
  const b = (len * 0.66).toFixed(1);
  return `M0 0C4.8 ${a} 4.8 ${b} 0 ${len}C-4.8 ${b} -4.8 ${a} 0 0Z`;
};

const leafHalfPath = (len: number) => {
  const a = (len * 0.22).toFixed(1);
  const b = (len * 0.66).toFixed(1);
  return `M0 0C4.8 ${a} 4.8 ${b} 0 ${len}Z`;
};

function Flower({ x, y, s, i }: { x: number; y: number; s: number; i: number }) {
  const rot = (i * 37) % 360;
  return (
    <use
      href={i % 2 ? "#marigold-y" : "#marigold-o"}
      x={x - s / 2}
      y={y - s / 2}
      width={s}
      height={s}
      transform={`rotate(${rot} ${x} ${y})`}
    />
  );
}

function GoldenBell({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1="0" y1="-5" x2="0" y2="1" stroke="#b97b25" strokeWidth="0.9" />
      <circle cx="0" cy="2" r="2.2" fill="#fff3c4" />
      <path d="M-4.5 9C-4.2 3.5 4.2 3.5 4.5 9H-4.5Z" fill="url(#gold-v)" stroke="#8f5b14" strokeWidth="0.5" />
      <circle cx="0" cy="10.4" r="1.5" fill="#ffd97a" />
    </g>
  );
}

export function Garland() {
  return (
    <svg
      viewBox="0 0 284 252"
      width="284"
      height="252"
      className="pointer-events-none absolute left-0 top-0"
      style={{ overflow: "visible" }}
      aria-hidden="true"
    >
      {/* strings */}
      <g fill="none" stroke="#8a5a14" strokeWidth="0.7">
        <path d="M11 12V242M273 12V242" />
      </g>

      {/* mango leaves hanging from the top string — gently swaying */}
      {LEAVES.map((l, i) => (
        <g key={l.x} transform={`translate(${l.x} 11)`}>
          <g
            className="leaf-sway"
            style={
              {
                "--base-rot": `${l.rot}deg`,
                "--dur": `${3.4 + (i % 4) * 0.45}s`,
                "--delay": `${-(i * 0.35)}s`,
              } as CSSProperties
            }
          >
            <path d={leafPath(l.len)} fill="url(#leaf-g)" />
            <path d={leafHalfPath(l.len)} fill="#184d1f" opacity="0.34" />
            <path d={`M0 2.5V${l.len - 3}`} fill="none" stroke="#c4ef8a" strokeWidth="0.55" opacity="0.78" />
          </g>
        </g>
      ))}

      {/* drooping swags — gently swaying in the breeze */}
      <g className="toran-sway" style={{ "--dur": "5.2s", "--delay": "0s" } as CSSProperties}>
        <path d="M8 14Q62 86 134 15" fill="none" stroke="#8a5a14" strokeWidth="0.8" />
        {SWAG_L.map((p, i) => (
          <Flower key={`l${i}`} x={p.x} y={p.y} s={i === 6 ? 15.5 : 14} i={i} />
        ))}
        <circle cx="66" cy="59" r="2.1" fill="#fff7e2" />
      </g>
      <g className="toran-sway" style={{ "--dur": "5.6s", "--delay": "-1.8s" } as CSSProperties}>
        <path d="M276 14Q222 86 150 15" fill="none" stroke="#8a5a14" strokeWidth="0.8" />
        {SWAG_R.map((p, i) => (
          <Flower key={`r${i}`} x={p.x} y={p.y} s={i === 6 ? 15.5 : 14} i={i} />
        ))}
        <circle cx="218" cy="59" r="2.1" fill="#fff7e2" />
      </g>

      {/* side strings with golden bell tassels */}
      {SIDE_Y.map((y, i) => (
        <g key={y}>
          <Flower x={11} y={y} s={15.2} i={i} />
          <Flower x={273} y={y} s={15.2} i={i} />
        </g>
      ))}
      <GoldenBell x={11} y={244} />
      <GoldenBell x={273} y={244} />

      {/* lush overlapping top row */}
      {TOP.map((p, i) => (
        <Flower key={`t${i}`} x={p.x} y={p.y} s={i % 2 === 0 ? 16.5 : 15} i={i + 1} />
      ))}
    </svg>
  );
}

const SKY_LANTERNS = [
  { x: 77, y: 96, s: 19, d: 0 },
  { x: 205, y: 84, s: 19, d: 1.3 },
  { x: 237, y: 154, s: 30, d: 0.6 },
  { x: 52, y: 179, s: 34, d: 2.1 },
  { x: 257, y: 299, s: 14, d: 1.7 },
  { x: 28, y: 279, s: 12, d: 0.9 },
];

export function SkyLanterns() {
  const [flaring, setFlaring] = useState<Record<number, boolean>>({});
  const timers = useRef<Record<number, number>>({});

  const ignite = (i: number) => {
    window.clearTimeout(timers.current[i]);
    setFlaring((prev) => ({ ...prev, [i]: false }));
    requestAnimationFrame(() => {
      setFlaring((prev) => ({ ...prev, [i]: true }));
      timers.current[i] = window.setTimeout(() => {
        setFlaring((prev) => ({ ...prev, [i]: false }));
      }, 1500);
    });
  };

  return (
    <>
      {SKY_LANTERNS.map((l, i) => (
        <button
          key={i}
          type="button"
          onClick={() => ignite(i)}
          aria-label="Glow floating sky lantern"
          className="float-lantern focus-gold absolute z-10 cursor-pointer rounded-full p-[6px]"
          style={
            {
              left: l.x - l.s / 2 - 6,
              top: l.y - l.s * 0.62 - 6,
              animationDelay: `${-l.d}s`,
              animationDuration: `${4.2 + (i % 3) * 0.9}s`,
              "--drift-x": `${(i % 2 === 0 ? 1 : -1) * (5 + (i % 3) * 2)}px`,
            } as CSSProperties
          }
        >
          <svg
            viewBox="-13 -16 26 32"
            className={`block overflow-visible ${flaring[i] ? "lamp-flare" : ""}`}
            style={{ width: l.s, height: l.s * 1.23 }}
            aria-hidden="true"
          >
            <path d="M-9.5-10.5C-9.5-14.5 9.5-14.5 9.5-10.5L7 9.5C7 12-7 12-7 9.5Z" fill="url(#sky-lantern)" />
            <ellipse cx="0" cy="9.8" rx="6.6" ry="1.7" fill="#fff6c4" opacity="0.9" />
          </svg>
        </button>
      ))}
    </>
  );
}
