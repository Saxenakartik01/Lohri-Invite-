import { useEffect, useRef, useState, type CSSProperties } from "react";
import gateLeft from "../assets/gate-left.webp";
import gateRight from "../assets/gate-right.webp";

type IntroCoverProps = {
  onComplete: () => void;
};

const ROSES = [
  // Top arch garland roses
  { x: 52, y: 54, s: 17, rot: -15 },
  { x: 88, y: 36, s: 14, rot: 22 },
  { x: 132, y: 24, s: 16, rot: -8 },
  { x: 172, y: 30, s: 15, rot: 18 },
  { x: 214, y: 42, s: 17, rot: -20 },
  { x: 248, y: 64, s: 14, rot: 12 },
  // Left stone pillar climbing roses
  { x: 22, y: 118, s: 15, rot: 10 },
  { x: 16, y: 218, s: 17, rot: -18 },
  { x: 24, y: 312, s: 14, rot: 24 },
  { x: 18, y: 396, s: 18, rot: -12 },
  { x: 22, y: 492, s: 15, rot: 16 },
  { x: 20, y: 568, s: 14, rot: -22 },
  // Right stone pillar climbing roses
  { x: 262, y: 136, s: 16, rot: -16 },
  { x: 266, y: 242, s: 18, rot: 14 },
  { x: 258, y: 334, s: 15, rot: -24 },
  { x: 266, y: 422, s: 17, rot: 20 },
  { x: 260, y: 512, s: 16, rot: -10 },
  { x: 264, y: 576, s: 14, rot: 18 },
] as const;

const VINE_LEAVES = [
  { x: 28, y: 74, r: 35, s: 1 },
  { x: 42, y: 60, r: -25, s: 0.9 },
  { x: 68, y: 46, r: 20, s: 1.05 },
  { x: 106, y: 28, r: -18, s: 0.95 },
  { x: 152, y: 22, r: 15, s: 1 },
  { x: 194, y: 32, r: -28, s: 1.05 },
  { x: 232, y: 52, r: 24, s: 0.95 },
  { x: 258, y: 84, r: -35, s: 1 },
  { x: 14, y: 154, r: 40, s: 1.1 },
  { x: 26, y: 186, r: -30, s: 0.9 },
  { x: 16, y: 264, r: 32, s: 1.05 },
  { x: 24, y: 354, r: -38, s: 1 },
  { x: 16, y: 446, r: 28, s: 1.1 },
  { x: 24, y: 534, r: -25, s: 0.95 },
  { x: 268, y: 178, r: -40, s: 1.1 },
  { x: 258, y: 208, r: 28, s: 0.9 },
  { x: 268, y: 288, r: -32, s: 1.05 },
  { x: 260, y: 378, r: 36, s: 1 },
  { x: 268, y: 468, r: -28, s: 1.1 },
  { x: 260, y: 548, r: 24, s: 0.95 },
] as const;

const FALLING_PETALS = [
  { left: 68, size: 9, dur: "6.4s", delay: "-0.8s", dx: "22px", rot: "260deg" },
  { left: 112, size: 11, dur: "7.8s", delay: "-3.1s", dx: "-18px", rot: "-220deg" },
  { left: 156, size: 8, dur: "5.9s", delay: "-1.9s", dx: "16px", rot: "310deg" },
  { left: 198, size: 10, dur: "7.2s", delay: "-4.5s", dx: "-24px", rot: "-280deg" },
  { left: 224, size: 9, dur: "6.7s", delay: "-2.6s", dx: "14px", rot: "210deg" },
  { left: 92, size: 7, dur: "8.1s", delay: "-5.2s", dx: "20px", rot: "290deg" },
  { left: 176, size: 10, dur: "6.2s", delay: "-0.2s", dx: "-14px", rot: "-250deg" },
] as const;

function PinkRose({ x, y, s, rot }: { x: number; y: number; s: number; rot: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s / 18})`}>
      <circle cx="0" cy="1" r="9" fill="rgba(12, 18, 10, 0.45)" />
      <circle cx="-3" cy="-3" r="6" fill="#be295c" />
      <circle cx="4" cy="-2" r="5.5" fill="#d4376d" />
      <circle cx="-2" cy="4" r="5.8" fill="#c72e63" />
      <circle cx="4" cy="3" r="5.2" fill="#df4b7e" />
      <circle cx="0" cy="0" r="5" fill="#ea6392" />
      <path d="M-3 -1C-1 -4 3 -3 3 0C3 3 -1 4 -3 1" fill="none" stroke="#ff9ec0" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="0.5" cy="0" r="1.6" fill="#ffbdd5" />
    </g>
  );
}

/**
 * Ornate Indian haveli carved wooden double-gate framed by stone pillars,
 * climbing pink roses, and falling petals — swings open in 3D to reveal the Lohri celebration.
 */
export default function IntroCover({ onComplete }: IntroCoverProps) {
  const [phase, setPhase] = useState<"closed" | "opening" | "entering">("closed");
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const openGate = () => {
    if (phase !== "closed") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      onComplete();
      return;
    }

    setPhase("opening");
    timersRef.current.push(
      window.setTimeout(() => setPhase("entering"), 2350),
      window.setTimeout(() => onComplete(), 2950),
    );
  };

  const isOpening = phase !== "closed";
  const isEntering = phase === "entering";

  return (
    <section
      aria-label="Haveli gate entrance"
      className={`absolute inset-0 z-40 overflow-hidden transition-opacity duration-[600ms] ease-out ${
        isEntering ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{ willChange: "opacity" }}
    >
      {/* Simple 3D Hinged Double Door Stage */}
      <div
        className="absolute"
        style={{
          left: 20,
          right: 20,
          top: 72,
          bottom: 18,
          perspective: "1100px",
          perspectiveOrigin: "50% 50%",
        }}
      >
        <button
          type="button"
          onClick={openGate}
          aria-label="Tap wooden gate to open and enter celebration"
          className="focus-gold relative block h-full w-full cursor-pointer"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Left Wooden Gate Door — swings open on left hinge */}
          <div
            className="absolute bottom-0 left-0 top-0 w-1/2 overflow-hidden shadow-[6px_0_20px_rgba(0,0,0,0.65)]"
            style={{
              transformOrigin: "0% 50%",
              transform: isOpening ? "rotateY(-102deg)" : "rotateY(0deg)",
              transition: "transform 2400ms cubic-bezier(0.32, 0.08, 0.24, 1)",
              backfaceVisibility: "hidden",
              willChange: "transform",
            }}
          >
            <img src={gateLeft} alt="" draggable={false} className="h-full w-full select-none object-cover object-right" />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-[6px]"
              style={{ background: "linear-gradient(90deg, transparent, rgba(20,8,0,0.65))" }}
            />
          </div>

          {/* Right Wooden Gate Door — swings open on right hinge */}
          <div
            className="absolute bottom-0 right-0 top-0 w-1/2 overflow-hidden shadow-[-6px_0_20px_rgba(0,0,0,0.65)]"
            style={{
              transformOrigin: "100% 50%",
              transform: isOpening ? "rotateY(102deg)" : "rotateY(0deg)",
              transition: "transform 2400ms cubic-bezier(0.32, 0.08, 0.24, 1)",
              backfaceVisibility: "hidden",
              willChange: "transform",
            }}
          >
            <img src={gateRight} alt="" draggable={false} className="h-full w-full select-none object-cover object-left" />
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-[6px]"
              style={{ background: "linear-gradient(270deg, transparent, rgba(20,8,0,0.65))" }}
            />
          </div>

          {/* Center tap prompt pill */}
          <div
            className={`pointer-events-none absolute left-1/2 top-[59%] z-20 -translate-x-1/2 transition-all duration-400 ${
              isOpening ? "scale-90 opacity-0" : "opacity-100"
            }`}
          >
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#f5d388]/75 bg-[#200e04]/78 px-3.5 py-1.5 font-display text-[9.5px] tracking-[0.16em] text-[#ffe8b3] shadow-[0_6px_18px_rgba(0,0,0,0.65)]">
              <span className="animate-pulse text-[#f8c864]">✦</span>
              TAP TO ENTER
              <span className="animate-pulse text-[#f8c864]">✦</span>
            </span>
          </div>
        </button>
      </div>

      {/* Foreground Stone Archway, Brick Lintel, Gold Threshold, Vines & Pink Roses */}
      <svg
        viewBox="0 0 284 631"
        className="pointer-events-none absolute inset-0 z-30 h-full w-full overflow-hidden"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lintel-brick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3c2214" />
            <stop offset="55%" stopColor="#6b3e24" />
            <stop offset="100%" stopColor="#8c5432" />
          </linearGradient>
          <linearGradient id="stone-pillar-l" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#141112" />
            <stop offset="70%" stopColor="#26201f" />
            <stop offset="100%" stopColor="#0e0b0c" />
          </linearGradient>
          <linearGradient id="stone-pillar-r" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#141112" />
            <stop offset="70%" stopColor="#26201f" />
            <stop offset="100%" stopColor="#0e0b0c" />
          </linearGradient>
          <linearGradient id="threshold-gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6e4816" />
            <stop offset="50%" stopColor="#d9a64c" />
            <stop offset="100%" stopColor="#6e4816" />
          </linearGradient>
          <pattern id="brick-lines" width="28" height="12" patternUnits="userSpaceOnUse">
            <path d="M0 6H28M14 0V6M0 12H28M28 6V12" fill="none" stroke="#281409" strokeWidth="1" opacity="0.55" />
          </pattern>
        </defs>

        {/* Top brick lintel */}
        <rect x="0" y="0" width="284" height="74" fill="url(#lintel-brick)" />
        <rect x="0" y="0" width="284" height="74" fill="url(#brick-lines)" />
        <rect x="18" y="68" width="248" height="6" fill="#2d170b" />

        {/* Left & Right stone arch pillars */}
        <path d="M0 0H34V70Q24 88 22 120V614H0Z" fill="url(#stone-pillar-l)" />
        <path d="M284 0H250V70Q260 88 262 120V614H284Z" fill="url(#stone-pillar-r)" />

        {/* Ornate bottom threshold step */}
        <rect x="0" y="613" width="284" height="18" fill="#1b1108" />
        <rect x="18" y="613" width="248" height="4" fill="url(#threshold-gold)" />
        <path
          d="M22 622H262"
          fill="none"
          stroke="#d9a64c"
          strokeWidth="2.5"
          strokeDasharray="3 5"
          strokeLinecap="round"
        />

        {/* Side vines, foliage clusters & pink roses — hidden once gate opens completely */}
        <g
          className="transition-opacity duration-300 ease-out"
          style={{ opacity: isEntering ? 0 : 1 }}
        >
          <path
            d="M16 610C8 500 28 410 14 300C6 210 26 125 46 66C78 28 198 20 244 62C266 120 256 220 268 320C274 420 258 510 266 610"
            fill="none"
            stroke="#1c3f18"
            strokeWidth="3.5"
          />

          {/* Foliage clusters */}
          {VINE_LEAVES.map((l, i) => (
            <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`}>
              <path d="M0 0C5 -6 14 -6 19 0C14 6 5 6 0 0Z" fill={i % 2 === 0 ? "#24541e" : "#2f6b27"} />
              <path d="M0 0C-4 -5 -12 -5 -16 0C-12 5 -4 5 0 0Z" fill={i % 2 === 0 ? "#1b4016" : "#26581f"} />
            </g>
          ))}

          {/* Pink roses along the arch & pillars */}
          {ROSES.map((r, i) => (
            <PinkRose key={i} x={r.x} y={r.y} s={r.s} rot={r.rot} />
          ))}
        </g>
      </svg>

      {/* Gently falling pink rose petals */}
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden="true">
        {FALLING_PETALS.map((p, i) => (
          <span
            key={i}
            className="gate-petal absolute top-0 block rounded-[60%_40%_70%_30%/50%_60%_40%_50%]"
            style={
              {
                left: p.left,
                width: p.size,
                height: p.size * 0.72,
                background: "linear-gradient(135deg, #ffb6cf 0%, #e05387 100%)",
                boxShadow: "0 1px 3px rgba(0,0,0,0.25)",
                "--dur": p.dur,
                "--delay": p.delay,
                "--dx": p.dx,
                "--rot": p.rot,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </section>
  );
}
