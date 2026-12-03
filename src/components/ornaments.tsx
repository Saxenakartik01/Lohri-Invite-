import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Deterministic pseudo-random numbers keep the decoration stable       */
/* ------------------------------------------------------------------ */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ */
/* Shared gradients + symbols (rendered once at the app root)           */
/* ------------------------------------------------------------------ */
function MarigoldSymbol({ id, c }: { id: string; c: [string, string, string, string] }) {
  // Fast spherical ruffled marigold: 12 cupped outer petals + shaded radial pom-pom core (no nested defs)
  const petal = "M-1.9 0C-3.2 -2.4 -2.8 -5.4 -1 -5.8C0 -6 0 -5.2 1 -5.8C2.8 -5.4 3.2 -2.4 1.9 0Z";
  return (
    <symbol id={id} viewBox="-12 -12 24 24">
      <circle cx="0.3" cy="1" r="10.2" fill="rgba(12, 4, 0, 0.42)" />
      <circle r="9.4" fill={c[0]} />
      <g fill={c[1]} stroke={c[0]} strokeWidth="0.3">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={petal} transform={`rotate(${i * 30}) translate(0 -4.8)`} />
        ))}
      </g>
      <circle r="6.4" fill={c[2]} />
      <g fill={c[3]} stroke={c[1]} strokeWidth="0.25">
        {Array.from({ length: 7 }, (_, i) => (
          <circle
            key={i}
            cx={+(Math.cos((i / 7) * Math.PI * 2) * 3.1).toFixed(2)}
            cy={+(Math.sin((i / 7) * Math.PI * 2) * 3.1).toFixed(2)}
            r="2.2"
          />
        ))}
      </g>
      <circle cx="-0.4" cy="-0.4" r="2.2" fill={c[3]} />
    </symbol>
  );
}

export function SvgDefs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="gold-v" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3c8" />
          <stop offset="0.42" stopColor="#eec46a" />
          <stop offset="1" stopColor="#b57c28" />
        </linearGradient>
        <linearGradient id="gold-d" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbe5a6" />
          <stop offset="0.5" stopColor="#d3a04a" />
          <stop offset="1" stopColor="#f6d98c" />
        </linearGradient>
        <linearGradient id="wheat-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9a8" />
          <stop offset="0.5" stopColor="#f7b545" />
          <stop offset="1" stopColor="#d77e1c" />
        </linearGradient>
        <radialGradient id="sky-lantern" cx="0.5" cy="0.92" r="1">
          <stop offset="0" stopColor="#fff7c9" />
          <stop offset="0.28" stopColor="#ffc24d" />
          <stop offset="0.68" stopColor="#f28a25" />
          <stop offset="1" stopColor="#c44f17" />
        </radialGradient>
        <radialGradient id="lamp-glass" cx="0.5" cy="0.58" r="0.75">
          <stop offset="0" stopColor="#fff8d2" />
          <stop offset="0.35" stopColor="#ffcf62" />
          <stop offset="0.8" stopColor="#f08a1f" />
          <stop offset="1" stopColor="#a8501a" />
        </radialGradient>
        <linearGradient id="leaf-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#64b33c" />
          <stop offset="1" stopColor="#1d6529" />
        </linearGradient>
        <radialGradient id="petal-p" cx="0.5" cy="0.95" r="1">
          <stop offset="0" stopColor="#efc4ff" />
          <stop offset="0.5" stopColor="#a857d8" />
          <stop offset="1" stopColor="#5c2990" />
        </radialGradient>

        <MarigoldSymbol id="marigold-o" c={["#a83200", "#ef6c00", "#ffa812", "#ffd54f"]} />
        <MarigoldSymbol id="marigold-y" c={["#c44e00", "#f99d07", "#ffd21f", "#fff078"]} />

        <symbol id="sparkle" viewBox="-6 -6 12 12">
          <path
            d="M0-6C.6-1.9 1.9-.6 6 0 1.9.6.6 1.9 0 6-.6 1.9-1.9.6-6 0-1.9-.6-.6-1.9 0-6Z"
            fill="currentColor"
          />
        </symbol>

        <symbol id="blossom" viewBox="-8 -8 16 16">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-4.1" rx="2.9" ry="4" fill="url(#petal-p)" transform={`rotate(${a})`} />
          ))}
          <circle r="1.5" fill="#ffd66b" />
        </symbol>
      </defs>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Icons                                                                */
/* ------------------------------------------------------------------ */
type IconProps = { size?: number; sw?: number; className?: string; style?: CSSProperties };

function Icon({ size = 20, sw = 1.6, className, style, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export const ChevronRight = (p: IconProps) => (
  <Icon {...p}>
    <path d="m9 5 7 7-7 7" />
  </Icon>
);

export const ChevronDown = (p: IconProps) => (
  <Icon {...p}>
    <path d="m5 9 7 7 7-7" />
  </Icon>
);

export const CalendarIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="4.5" width="18" height="16.5" rx="2.6" />
    <path d="M3 9.6h18M8 2.6v3.8M16 2.6v3.8" />
    <path d="M7.6 13.4h.01M12 13.4h.01M16.4 13.4h.01M7.6 17h.01M12 17h.01M16.4 17h.01" strokeWidth={2.2} />
  </Icon>
);

export const ClockIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="8.6" strokeWidth={1.1} />
    <path d="M12 7.2V12l3.3 2" />
  </Icon>
);

export const PinIcon = (p: IconProps) => (
  <Icon {...p}>
    <path
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
      d="M12 1.8a7.4 7.4 0 0 0-7.4 7.4c0 5.3 7.4 13 7.4 13s7.4-7.7 7.4-13A7.4 7.4 0 0 0 12 1.8Zm0 10.2a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Z"
    />
  </Icon>
);

export const UserCircleIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9.3" />
    <circle cx="12" cy="9.6" r="3.1" />
    <path d="M6 18.3c1.2-2.4 3.4-3.7 6-3.7s4.8 1.3 6 3.7" />
  </Icon>
);

export const FeatherIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
    <path d="M16 8 2 22" />
    <path d="M17.5 15H9" />
  </Icon>
);

export const CheckIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Icon>
);

export const HeartIcon = (p: IconProps) => (
  <Icon {...p}>
    <path
      fill="currentColor"
      stroke="none"
      d="M12 20.6S4.3 16 2.7 10.9C1.6 7.4 3.7 4.1 7.1 4.1c2 0 3.6 1.1 4.9 2.9 1.3-1.8 2.9-2.9 4.9-2.9 3.4 0 5.5 3.3 4.4 6.8C19.7 16 12 20.6 12 20.6Z"
    />
  </Icon>
);

/** White "hand" cursor — reproduces the pointer shown on the mock-up's button. */
export function PointerIcon({ size = 20, className, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path
        d="M6 14V4a2 2 0 0 1 4 0v5a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v1a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82Z"
        fill="#fff"
        stroke="#2a1a0c"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M10 9v3.2M14 10v2.2M18 11v1.6" fill="none" stroke="#2a1a0c" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Atmosphere                                                           */
/* ------------------------------------------------------------------ */
export function Stars({
  seed,
  count = 40,
  top = 0,
  height = 280,
}: {
  seed: number;
  count?: number;
  top?: number;
  height?: number;
}) {
  const stars = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: count }, (_, i) => ({
      x: r() * 100,
      y: r() * 100,
      size: 0.8 + r() * 1.5,
      o: 0.25 + r() * 0.65,
      warm: r() > 0.55,
      delay: r() * 4,
      animated: i % 3 === 0,
    }));
  }, [seed, count]);

  return (
    <div className="pointer-events-none absolute inset-x-0" style={{ top, height }} aria-hidden="true">
      {stars.map((s, i) => (
        <span
          key={i}
          className={`absolute rounded-full ${s.animated ? "twinkle" : ""}`}
          style={
            {
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              opacity: s.o,
              background: s.warm ? "#ffdf9e" : "#ffffff",
              boxShadow:
                s.size > 1.8 ? `0 0 4px ${s.warm ? "rgba(255,200,110,.8)" : "rgba(255,255,255,.7)"}` : undefined,
              animationDelay: `${-s.delay}s`,
              "--o": s.o,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function Sparkle({
  x,
  y,
  size = 8,
  color = "#fff3cf",
  delay = 0,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
  delay?: number;
}) {
  return (
    <svg
      className="twinkle pointer-events-none absolute"
      style={{ left: x - size / 2, top: y - size / 2, width: size, height: size, color, animationDelay: `${-delay}s` }}
      aria-hidden="true"
    >
      <use href="#sparkle" />
    </svg>
  );
}

/** Soft pulsing light laid over a painted fire so it appears to flicker. */
export function FireGlow({ x, y, size, strength = 0.4 }: { x: number; y: number; size: number; strength?: number }) {
  return (
    <div
      className="fire-glow pointer-events-none absolute rounded-full"
      style={{
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        background: `radial-gradient(closest-side, rgba(255,176,64,${strength}), rgba(255,120,30,${
          strength * 0.42
        }) 46%, rgba(255,120,30,0) 100%)`,
        mixBlendMode: "screen",
      }}
      aria-hidden="true"
    />
  );
}

/** Layered organic flame tongues and hot core for a realistic dancing bonfire (GPU-composited, zero SVG blur). */
export function RealisticFire({ x, y, width = 120, height = 140 }: { x: number; y: number; width?: number; height?: number }) {
  return (
    <div
      className="pointer-events-none absolute"
      style={{
        left: x - width / 2,
        top: y - height,
        width,
        height,
        mixBlendMode: "screen",
        contain: "layout style paint",
      }}
      aria-hidden="true"
    >
      {/* Outer dancing flame aura */}
      <div
        className="flame-layer absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full"
        style={
          {
            width: "88%",
            height: "92%",
            background:
              "radial-gradient(ellipse 52% 62% at 50% 68%, rgba(255,190,55,0.85) 0%, rgba(255,95,0,0.55) 48%, rgba(204,34,0,0) 76%)",
            filter: "blur(3px)",
            willChange: "transform, opacity",
            "--dur": "1.55s",
            "--delay": "0s",
          } as CSSProperties
        }
      />

      {/* Left licking tongue */}
      <div
        className="flame-tongue absolute bottom-[6%] left-[14%] rounded-full"
        style={
          {
            width: "44%",
            height: "68%",
            background:
              "radial-gradient(ellipse 50% 60% at 50% 70%, rgba(255,225,120,0.85) 0%, rgba(255,130,15,0.6) 52%, rgba(255,69,0,0) 78%)",
            willChange: "transform, opacity",
            "--dur": "1.18s",
            "--delay": "-0.45s",
          } as CSSProperties
        }
      />

      {/* Right licking tongue */}
      <div
        className="flame-tongue absolute bottom-[6%] right-[12%] rounded-full"
        style={
          {
            width: "44%",
            height: "72%",
            background:
              "radial-gradient(ellipse 50% 60% at 50% 70%, rgba(255,225,120,0.85) 0%, rgba(255,130,15,0.6) 52%, rgba(255,69,0,0) 78%)",
            willChange: "transform, opacity",
            "--dur": "1.32s",
            "--delay": "-0.9s",
          } as CSSProperties
        }
      />

      {/* Center bright tongue */}
      <div
        className="flame-layer absolute bottom-[4%] left-1/2 -translate-x-1/2 rounded-full"
        style={
          {
            width: "46%",
            height: "80%",
            background:
              "radial-gradient(ellipse 50% 62% at 50% 72%, rgba(255,245,190,0.92) 0%, rgba(255,155,30,0.68) 54%, rgba(255,70,0,0) 80%)",
            willChange: "transform, opacity",
            "--dur": "1.08s",
            "--delay": "-0.25s",
          } as CSSProperties
        }
      />

      {/* White-hot inner core */}
      <div
        className="flame-layer absolute bottom-[4%] left-1/2 -translate-x-1/2 rounded-full"
        style={
          {
            width: "28%",
            height: "52%",
            background:
              "radial-gradient(ellipse 50% 62% at 50% 75%, rgba(255,252,232,0.95) 0%, rgba(255,210,90,0.72) 55%, rgba(255,140,26,0) 82%)",
            willChange: "transform, opacity",
            "--dur": "0.95s",
            "--delay": "-0.6s",
          } as CSSProperties
        }
      />
    </div>
  );
}

/** A handful of sparks drifting upwards from (x, y). */
export function Embers({
  x,
  y,
  width = 100,
  rise = 110,
  count = 9,
  seed = 1,
}: {
  x: number;
  y: number;
  width?: number;
  rise?: number;
  count?: number;
  seed?: number;
}) {
  const embers = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: count }, () => ({
      left: r() * width,
      size: 1.2 + r() * 1.7,
      duration: 2.8 + r() * 3,
      delay: r() * 5,
      drift: (r() - 0.5) * 44,
    }));
  }, [seed, count, width]);

  return (
    <div
      className="pointer-events-none absolute"
      style={{ left: x - width / 2, top: y - rise, width, height: rise }}
      aria-hidden="true"
    >
      {embers.map((e, i) => (
        <span
          key={i}
          className="ember absolute bottom-0 rounded-full"
          style={
            {
              left: e.left,
              width: e.size,
              height: e.size,
              animationDuration: `${e.duration}s`,
              animationDelay: `${-e.delay}s`,
              "--rise": `${-rise}px`,
              "--drift": `${e.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function Petal({
  x,
  y,
  size = 9,
  rot = 0,
  opacity = 0.9,
}: {
  x: number;
  y: number;
  size?: number;
  rot?: number;
  opacity?: number;
}) {
  return (
    <span
      className="pointer-events-none absolute"
      style={{
        left: x,
        top: y,
        width: size,
        height: size * 0.62,
        borderRadius: "80% 20% 80% 20%",
        background: "linear-gradient(135deg,#ffc6d9,#e8648f)",
        transform: `rotate(${rot}deg)`,
        opacity,
      }}
      aria-hidden="true"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Botanical                                                            */
/* ------------------------------------------------------------------ */
const GRAIN = "M0 0C3.3-2.8 3.5-8.8 0-12.6-3.5-8.8-3.3-2.8 0 0Z";

/** An ear of wheat growing upwards. `size` is the rendered height in px. */
export function Wheat({
  size = 60,
  grains = 6,
  fill = "url(#gold-v)",
  stroke = "#e6bb6c",
  className,
  style,
}: {
  size?: number;
  grains?: number;
  fill?: string;
  stroke?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const H = 30 + grains * 8.6 + 26;
  const rows = Array.from({ length: grains }, (_, i) => 38 + i * 8.6);
  return (
    <svg
      viewBox={`0 0 40 ${H}`}
      width={(size * 40) / H}
      height={size}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g stroke={stroke} strokeLinecap="round" fill={fill}>
        <path d={`M20 ${H}V24`} fill="none" strokeWidth="1.1" />
        <g transform="translate(20 25)">
          <path d={GRAIN} stroke="none" />
          <path d="M0-12V-23" fill="none" strokeWidth="0.6" />
        </g>
        {rows.map((y) => (
          <g key={y}>
            <g transform={`translate(18.2 ${y}) rotate(-30)`}>
              <path d={GRAIN} stroke="none" />
              <path d="M0-12L-1-21" fill="none" strokeWidth="0.55" />
            </g>
            <g transform={`translate(21.8 ${y}) rotate(30)`}>
              <path d={GRAIN} stroke="none" />
              <path d="M0-12L1-21" fill="none" strokeWidth="0.55" />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

const BLOSSOMS: [number, number, number, number][] = [
  [15, 16, 15, 0],
  [29, 10, 13, 25],
  [42, 8, 11, 50],
  [17, 31, 13, 40],
  [31, 23, 11, 10],
  [54, 7, 9, 0],
  [12, 45, 11, 60],
  [24, 40, 9, 15],
  [12, 59, 9, 30],
  [65, 6, 7, 40],
  [41, 20, 7, 0],
  [11, 71, 7, 20],
];

/** Purple blossom branch tucked into a screen's top-left corner. */
export function Blossoms() {
  return (
    <svg
      viewBox="0 0 80 90"
      width="94"
      height="106"
      className="pointer-events-none absolute left-0 top-0"
      style={{ filter: "drop-shadow(0 2px 2px rgba(0,0,0,.35))" }}
      aria-hidden="true"
    >
      <path
        d="M10 20C22 12 42 6 74 4M12 24C10 44 10 62 9 84M20 18C26 24 30 30 33 38"
        fill="none"
        stroke="#3a2230"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <g fill="#2b5a3a">
        <path d="M33 38q6 1 8 8-7-1-8-8Z" />
        <path d="M70 4q5-1 8 3-6 1-8-3Z" />
        <path d="M46 13q5 0 7 5-6 0-7-5Z" />
        <path d="M18 50q5 1 6 6-5-1-6-6Z" />
        <path d="M9 84q4-3 7 0-4 3-7 0Z" />
      </g>
      {BLOSSOMS.map(([x, y, s, r], i) => (
        <use
          key={i}
          href="#blossom"
          x={x - s / 2}
          y={y - s / 2}
          width={s}
          height={s}
          transform={`rotate(${r} ${x} ${y})`}
          opacity={i % 4 === 3 ? 0.8 : 1}
        />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Linework                                                             */
/* ------------------------------------------------------------------ */
/** Decorative corner bracket, drawn for a bottom-left corner (flip with CSS for the others). */
export function Corner({
  size = 46,
  color = "#d9ac5e",
  className,
  style,
}: {
  size?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 48 42"
      width={size}
      height={(size * 42) / 48}
      className={className}
      style={style}
      fill="none"
      stroke={color}
      strokeWidth="1"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M1.5 1V30.5Q1.5 40.5 11.5 40.5H47" />
      <path d="M6 13V27.5Q6 36 14.5 36H32" opacity="0.75" />
      <path d="M6 13c0-4.2 5.2-4 5.2-.4 0 2.6-3.4 2.6-3.4.3" />
      <path d="M32 36c4.2 0 4-5.2.4-5.2-2.6 0-2.6 3.4-.3 3.4" />
      <path d="M10.5 31.5c1.5-6.5 5-9.5 10.5-10.5-1 5.500-4 9-10.500 10.500Z" fill={color} fillOpacity="0.28" />
      <circle cx="10.5" cy="31.5" r="1.2" fill={color} stroke="none" />
      <circle cx="1.5" cy="1" r="0.9" fill={color} stroke="none" />
      <circle cx="47" cy="40.5" r="0.9" fill={color} stroke="none" />
    </svg>
  );
}

/** Centred ornament flanked by two hairlines that fade outwards. */
export function Flourish({
  variant = "leaf",
  line = 30,
  className = "",
  style,
}: {
  variant?: "leaf" | "star" | "bloom";
  line?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`pointer-events-none flex items-center justify-center gap-[5px] ${className}`}
      style={style}
      aria-hidden="true"
    >
      <span className="h-px" style={{ width: line, background: "linear-gradient(90deg, rgba(214,170,92,0), #d6aa5c)" }} />
      {variant === "leaf" && (
        <svg viewBox="-17 -7 34 14" width="34" height="14" fill="#e6bb6c">
          <path d="M0-6.5 3.2 0 0 6.5-3.2 0Z" />
          <path d="M-5 0C-7.5-4.5-12-4-15-1-12-1.3-10-.8-8.5 0-10 .8-12 1.3-15 1-12 4-7.5 4.5-5 0Z" />
          <path d="M5 0C7.5-4.5 12-4 15-1 12-1.3 10-.8 8.5 0 10 .8 12 1.3 15 1 12 4 7.5 4.5 5 0Z" />
        </svg>
      )}
      {variant === "star" && (
        <svg viewBox="-12 -6 24 12" width="24" height="12" fill="#e6bb6c">
          <path d="M0-6C.6-1.9 1.9-.6 6 0 1.9.6.6 1.9 0 6-.6 1.9-1.9.6-6 0-1.9-.6-.6-1.9 0-6Z" />
          <circle cx="-9.5" r="1.1" />
          <circle cx="9.5" r="1.1" />
        </svg>
      )}
      {variant === "bloom" && (
        <svg viewBox="-11 -11 22 22" width="22" height="22" fill="#d9ad62">
          {[0, 90, 180, 270].map((a) => (
            <path key={a} transform={`rotate(${a})`} d="M0-1.6C2.3-4.4 2.3-7.2 0-10.5-2.3-7.2-2.3-4.4 0-1.6Z" />
          ))}
          {[45, 135, 225, 315].map((a) => (
            <path
              key={a}
              transform={`rotate(${a})`}
              d="M0-1.6C1.5-3.2 1.5-5 0-7.2-1.5-5-1.5-3.2 0-1.6Z"
              opacity="0.85"
            />
          ))}
          <circle r="1.5" fill="#f3d595" />
        </svg>
      )}
      <span className="h-px" style={{ width: line, background: "linear-gradient(270deg, rgba(214,170,92,0), #d6aa5c)" }} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hanging lantern                                                      */
/* ------------------------------------------------------------------ */
export function HangingLantern({
  x,
  chain,
  scale = 1,
  delay = 0,
}: {
  x: number;
  chain: number;
  scale?: number;
  delay?: number;
}) {
  const w = 26 * scale;
  const h = 50 * scale;
  const [lit, setLit] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const triggerGlow = () => {
    window.clearTimeout(timerRef.current);
    setLit(true);
    timerRef.current = window.setTimeout(() => setLit(false), 650);
  };

  return (
    <div
      className="sway pointer-events-none absolute top-0 z-10"
      style={{ left: x - w / 2, width: w, animationDelay: `${delay}s` }}
    >
      <div
        className="mx-auto"
        style={{
          width: 1.2,
          height: chain,
          background: "repeating-linear-gradient(180deg,#d2a868 0 2px,#6b4a22 2px 4px)",
        }}
      />
      <button
        type="button"
        onClick={triggerGlow}
        aria-label="Glow hanging lantern"
        className="focus-gold pointer-events-auto relative block cursor-pointer rounded-full"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 rounded-full transition-all ease-out"
          style={{
            width: w * 4.5,
            height: w * 4.5,
            opacity: lit ? 1 : 0,
            transform: `translate(-50%, -50%) scale(${lit ? 1.1 : 0.72})`,
            transitionDuration: lit ? "280ms" : "2400ms",
            background:
              "radial-gradient(circle, rgba(255,238,165,0.78) 0%, rgba(255,175,58,0.36) 42%, rgba(255,130,25,0) 74%)",
            mixBlendMode: "screen",
          }}
        />
        <svg
          viewBox="0 0 26 50"
          width={w}
          height={h}
          className={`relative block ${lit ? "lamp-glow--high" : "lamp-glow"}`}
          style={{ transitionDuration: lit ? "280ms" : "2400ms" }}
        >
          <circle cx="13" cy="2.4" r="1.9" fill="none" stroke="#caa062" strokeWidth="1" />
          <path d="M5.5 14Q13 2.5 20.5 14Z" fill="#6f4519" stroke="#d2a563" strokeWidth="0.6" />
          <path d="M5.5 14H20.5L24 25.5 20.5 39H5.5L2 25.5Z" fill="url(#lamp-glass)" stroke="#5f3a16" strokeWidth="1" />
          <path
            d="M9.3 14 8 25.5 9.3 39M13 14V39M16.7 14 18 25.5 16.7 39M2 25.5H24"
            fill="none"
            stroke="#5f3a16"
            strokeWidth="0.8"
          />
          <path d="M6.5 39H19.5L16.5 44.5H9.5Z" fill="#6f4519" stroke="#d2a563" strokeWidth="0.6" />
          <circle cx="13" cy="46.8" r="1.7" fill="#d2a563" />
        </svg>
      </button>
    </div>
  );
}
