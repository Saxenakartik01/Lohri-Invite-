import { useEffect, useState } from "react";
import hBhangra from "../assets/h-bhangra.webp";
import hBonfire from "../assets/h-bonfire.webp";
import hDelights from "../assets/h-delights.webp";
import hDhol from "../assets/h-dhol.webp";
import dhol from "../assets/p3-dhol.webp";
import skyline from "../assets/p3-skyline.webp";
import { ChevronDown, Corner, Flourish, Petal, Sparkle, Stars } from "../components/ornaments";
import { event } from "../content";
import { playDholakSound } from "../utils/dholakSound";

/** Pictures for the highlight cards, in the same order as `event.highlights`. */
const HIGHLIGHT_IMAGES = [hBonfire, hBhangra, hDelights, hDhol];

const HIGHLIGHT_INFO = [
  {
    title: "Sacred Bonfire",
    subtitle: "Warmth, Light & New Beginnings",
    description:
      "Gather around the crackling Lohri fire to offer sesame, jaggery, and popcorn while welcoming longer, brighter days ahead.",
  },
  {
    title: "Bhangra Dance",
    subtitle: "Spirited Folk Celebration",
    description:
      "Energetic Bhangra and graceful Giddha around the bonfire unite family and friends in joyful harvest rhythm.",
  },
  {
    title: "Traditional Delights",
    subtitle: "Rewri, Gajak & Winter Treats",
    description:
      "Enjoy classic Lohri delicacies—til rewri, roasted peanuts, gur gajak, makki, and warm festive sweets shared together.",
  },
  {
    title: "Festive Music & Dhol",
    subtitle: "Beats of Celebration",
    description:
      "Resonant dholak beats and traditional Lohri folk songs fill the evening air with vibrant celebration and cheer.",
  },
] as const;

/** Mughal-arch card outline and the matching clip for its picture (60 × 130). */
const ARCH =
  "M1 121V24C1 14.5 6 11.5 14 10.3C22 9.1 27 7.5 30 2.5C33 7.5 38 9.1 46 10.3C54 11.5 59 14.5 59 24V121Q59 129 51 129H9Q1 129 1 121Z";
const ARCH_CLIP =
  "M4 93V25C4 17.5 8.5 14.6 15 13.5C22.5 12.3 27.2 10.6 30 6.8C32.8 10.6 37.5 12.3 45 13.5C51.5 14.6 56 17.5 56 25V93Z";

const DHOL_MASK = "linear-gradient(to bottom, transparent 0%, #000 15%, #000 84%, transparent 100%)";
const SKYLINE_MASK = "linear-gradient(to bottom, transparent 0%, #000 34%)";
const HAIRLINE_L = "linear-gradient(90deg, rgba(214,170,92,0), #d6aa5c)";
const HAIRLINE_R = "linear-gradient(270deg, rgba(214,170,92,0), #d6aa5c)";

function HighlightCard({
  img,
  label,
  index,
  onSelect,
}: {
  img: string;
  label: readonly string[];
  index: number;
  onSelect: () => void;
}) {
  const compact = label.length > 2;
  return (
    <li
      className="relative shrink-0 transition-transform duration-300 hover:-translate-y-[3px]"
      style={{ width: 60, height: 130 }}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={`View details about ${label.join(" ")}`}
        className="focus-gold absolute inset-0 z-10 cursor-pointer rounded-[12px]"
      />
      <svg viewBox="0 0 60 130" width="60" height="130" className="absolute inset-0" aria-hidden="true">
        <defs>
          <clipPath id={`hl-clip-${index}`}>
            <path d={ARCH_CLIP} />
          </clipPath>
          <linearGradient id={`hl-fade-${index}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#100e2e" stopOpacity="0" />
            <stop offset="1" stopColor="#100e2e" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path d={ARCH} fill="#100e2e" fillOpacity="0.92" />
        <g clipPath={`url(#hl-clip-${index})`}>
          <image href={img} x="4" y="6" width="52" height="87" preserveAspectRatio="xMidYMid slice" />
          <rect x="4" y="70" width="52" height="23" fill={`url(#hl-fade-${index})`} />
        </g>
        <path d={ARCH} fill="none" stroke="url(#gold-v)" strokeWidth="1" />
        <path d="M30 .2 32.2 2.8 30 5.4 27.8 2.8Z" fill="#f0cc86" />
      </svg>
      <span
        className={`absolute inset-x-0 text-center text-[#f4eee2] ${
          compact ? "text-[8.6px] leading-[10px]" : "text-[10px] leading-[12px]"
        }`}
        style={{ top: compact ? 95 : 98 }}
      >
        {label.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </span>
    </li>
  );
}

export default function TraditionsScreen({ onNext }: { onNext: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const activeInfo = selected !== null ? HIGHLIGHT_INFO[selected] : null;

  return (
    <section
      aria-label="Lohri traditions"
      className="absolute inset-0 overflow-hidden text-white"
      style={{
        background: "linear-gradient(180deg,#0e1034 0%,#171547 28%,#1b174e 52%,#14123c 78%,#0c0d2a 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute"
        style={{
          left: -28,
          top: 100,
          width: 340,
          height: 240,
          background: "radial-gradient(closest-side, rgba(122,98,214,.34), rgba(122,98,214,0))",
        }}
      />
      <Stars seed={31} count={44} top={30} height={330} />

      <Corner
        size={48}
        className="pointer-events-none absolute"
        style={{ left: 9, top: 9, transform: "scaleY(-1)" }}
      />
      <Flourish variant="star" line={16} className="absolute inset-x-0" style={{ top: 45 }} />

      <h2 className="gold-script absolute inset-x-0 whitespace-nowrap text-center text-[35.5px]" style={{ top: 51 }}>
        {event.traditionsTitle}
      </h2>
      <p
        className="absolute inset-x-0 text-center font-humanist text-[14px] leading-[18px] tracking-[.01em] text-[#f1e9da]"
        style={{ top: 104 }}
      >
        {event.traditionsTagline}
      </p>

      {/* dhol still life — click to play dholak */}
      <button
        type="button"
        onClick={playDholakSound}
        aria-label="Tap dholak to play drum beat"
        className="focus-gold absolute z-10 cursor-pointer rounded-full"
        style={{
          left: -13,
          top: 114,
          width: 310,
          height: 194,
        }}
      >
        <img
          src={dhol}
          alt="A dhol drum with sheaves of wheat, a bowl of peanuts and festive sweets"
          draggable={false}
          className="h-full w-full max-w-none select-none"
          style={{
            mixBlendMode: "lighten",
            WebkitMaskImage: DHOL_MASK,
            maskImage: DHOL_MASK,
          }}
        />
      </button>
      <Petal x={254} y={132} size={9} rot={-28} />
      <Petal x={22} y={152} size={8} rot={40} opacity={0.8} />
      <Petal x={262} y={286} size={7} rot={15} opacity={0.75} />
      <Sparkle x={36} y={196} size={6} color="#ffe3a6" delay={0.8} />
      <Sparkle x={250} y={176} size={5} color="#ffe3a6" delay={2} />

      <p
        className="absolute inset-x-0 text-center font-humanist text-[13px] leading-[15px] text-[#ece4d5]"
        style={{ top: 310 }}
      >
        {event.traditionsBody[0]}
        <br />
        {event.traditionsBody[1]}
      </p>

      {/* highlights */}
      <div className="absolute inset-x-0 flex items-center justify-center gap-[6px]" style={{ top: 358 }}>
        <span className="h-px w-[44px]" style={{ background: HAIRLINE_L }} aria-hidden="true" />
        <span className="size-[4px] rotate-45 bg-[#e2b566]" aria-hidden="true" />
        <h3 className="px-[3px] font-humanist text-[16px] leading-[20px] tracking-[.02em] text-[#e6bc70]">
          {event.highlightsTitle}
        </h3>
        <span className="size-[4px] rotate-45 bg-[#e2b566]" aria-hidden="true" />
        <span className="h-px w-[44px]" style={{ background: HAIRLINE_R }} aria-hidden="true" />
      </div>

      <ul className="absolute flex" style={{ left: 15.5, top: 389, gap: 4.33 }}>
        {event.highlights.map((label, i) => (
          <HighlightCard
            key={label.join(" ")}
            img={HIGHLIGHT_IMAGES[i]}
            label={label}
            index={i}
            onSelect={() => setSelected(i)}
          />
        ))}
      </ul>

      {/* golden skyline */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden"
        style={{ height: 118, WebkitMaskImage: SKYLINE_MASK, maskImage: SKYLINE_MASK }}
      >
        <img
          src={skyline}
          alt="Illuminated Golden Temple reflection at night"
          draggable={false}
          className="absolute left-0 max-w-none select-none"
          style={{ top: -18, width: 284, height: 160, mixBlendMode: "lighten" }}
        />
      </div>

      <button
        type="button"
        onClick={onNext}
        aria-label="Continue to send blessings"
        className="focus-gold group absolute bottom-0 left-1/2 grid -translate-x-1/2 place-items-start justify-items-center rounded-t-[24px] pt-[7px] text-[#f4eee2] transition-colors duration-200 hover:text-[#ffe2a6]"
        style={{ width: 52, height: 35, background: "rgba(8,8,26,.74)", boxShadow: "0 0 0 1px rgba(214,170,92,.18)" }}
      >
        <ChevronDown size={17} sw={2} className="transition-transform duration-200 group-hover:translate-y-[2px]" />
      </button>

      {/* highlight info card modal */}
      {activeInfo && selected !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="highlight-info-title"
          className="absolute inset-0 z-30 flex items-center justify-center bg-[#060718]/78 px-[18px] backdrop-blur-[4px]"
          onClick={() => setSelected(null)}
        >
          <div
            className="pop-in relative w-full rounded-[18px] border border-[#d9a441]/60 p-[16px] text-center shadow-[0_18px_40px_rgba(0,0,0,0.75)]"
            style={{
              background: "linear-gradient(180deg, #1b1749 0%, #110f30 100%)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close info card"
              className="focus-gold absolute right-[10px] top-[10px] grid size-[24px] place-items-center rounded-full border border-[#d9a441]/35 text-[13px] leading-none text-[#e8c078] transition-colors hover:bg-[#d9a441]/20"
            >
              ×
            </button>

            <div className="mx-auto size-[68px] overflow-hidden rounded-full border border-[#d9a441]/70 shadow-[0_0_16px_rgba(232,192,120,0.28)]">
              <img
                src={HIGHLIGHT_IMAGES[selected]}
                alt={activeInfo.title}
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>

            <h4 id="highlight-info-title" className="gold-flat mt-[10px] font-display text-[15px] tracking-[0.06em]">
              {activeInfo.title}
            </h4>
            <p className="mt-[2px] font-flare text-[11.5px] italic text-[#e8c078]/85">{activeInfo.subtitle}</p>
            <p className="mt-[9px] font-humanist text-[12.5px] leading-[1.48] text-[#efe7d6]/90">
              {activeInfo.description}
            </p>

            <button
              type="button"
              onClick={() => setSelected(null)}
              className="focus-gold mt-[13px] rounded-full border border-[#d9a441]/60 bg-[#d9a441]/15 px-[18px] py-[5px] font-humanist text-[11.5px] tracking-[0.04em] text-[#f8e6be] transition-colors hover:bg-[#d9a441]/30"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
