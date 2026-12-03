import { useRef, useState, type CSSProperties } from "react";
import dancers from "../assets/p2-dancers.webp";
import FireSparksCanvas from "../components/FireSparksCanvas";
import {
  Blossoms,
  CalendarIcon,
  ClockIcon,
  Embers,
  FireGlow,
  Flourish,
  HangingLantern,
  PinIcon,
  RealisticFire,
  Stars,
  Wheat,
} from "../components/ornaments";
import { event } from "../content";

const SCENE_MASK = "linear-gradient(to bottom, transparent 0%, #000 26%, #000 80%, transparent 100%)";
const HAIRLINE_L = "linear-gradient(90deg, rgba(214,170,92,0), #d6aa5c)";
const HAIRLINE_R = "linear-gradient(270deg, rgba(214,170,92,0), #d6aa5c)";

function WheatCluster({ mirrored = false }: { mirrored?: boolean }) {
  const wheat = { fill: "url(#wheat-g)", stroke: "#f2b85a" };
  const [swaying, setSwaying] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  const triggerSway = () => {
    window.clearTimeout(timerRef.current);
    setSwaying(false);
    requestAnimationFrame(() => {
      setSwaying(true);
      timerRef.current = window.setTimeout(() => setSwaying(false), 2300);
    });
  };

  return (
    <button
      type="button"
      onClick={triggerSway}
      aria-label="Sway wheat stalks"
      className="focus-gold absolute z-10 cursor-pointer rounded-xl"
      style={{
        [mirrored ? "right" : "left"]: 3,
        bottom: 10,
        width: 58,
        height: 70,
        transform: mirrored ? "scaleX(-1)" : undefined,
        filter: "drop-shadow(0 0 5px rgba(255,160,50,.55))",
      }}
    >
      <Wheat
        {...wheat}
        size={46}
        grains={3}
        className={`absolute ${swaying ? "wheat-sway" : ""}`}
        style={
          {
            left: 5,
            bottom: 0,
            transform: "rotate(-34deg)",
            transformOrigin: "50% 100%",
            "--base-rot": "-34deg",
            "--delay": "0s",
          } as CSSProperties
        }
      />
      <Wheat
        {...wheat}
        size={64}
        grains={5}
        className={`absolute ${swaying ? "wheat-sway" : ""}`}
        style={
          {
            left: 13,
            bottom: 0,
            transform: "rotate(-10deg)",
            transformOrigin: "50% 100%",
            "--base-rot": "-10deg",
            "--delay": "-0.12s",
          } as CSSProperties
        }
      />
      <Wheat
        {...wheat}
        size={54}
        grains={4}
        className={`absolute ${swaying ? "wheat-sway" : ""}`}
        style={
          {
            left: 23,
            bottom: 0,
            transform: "rotate(18deg)",
            transformOrigin: "50% 100%",
            "--base-rot": "18deg",
            "--delay": "-0.24s",
          } as CSSProperties
        }
      />
    </button>
  );
}

export default function CelebrateScreen() {
  const [sparkBurst, setSparkBurst] = useState(0);

  return (
    <section
      aria-label="Celebration details"
      className="absolute inset-0 overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(180deg,#130e32 0%,#21164a 18%,#2c1b52 31%,#2b1a3c 46%,#1f1218 64%,#130b0e 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute"
        style={{
          left: -38,
          top: 20,
          width: 360,
          height: 250,
          background: "radial-gradient(closest-side, rgba(126,74,196,.36), rgba(126,74,196,0))",
        }}
      />
      <Stars seed={19} count={44} top={36} height={210} />

      {/* dancers around the bonfire */}
      <img
        src={dancers}
        alt="Men and women dancing bhangra and giddha around the Lohri bonfire"
        draggable={false}
        className="pointer-events-none absolute max-w-none select-none object-cover"
        style={{ left: -28, top: 206, width: 340, height: 227, WebkitMaskImage: SCENE_MASK, maskImage: SCENE_MASK }}
      />
      <FireGlow x={146} y={326} size={215} strength={0.46} />
      <RealisticFire x={146} y={362} width={104} height={134} />
      <Embers x={146} y={272} width={124} rise={125} count={16} seed={5} />
      <FireSparksCanvas x={146} y={326} burstId={sparkBurst} count={80} />
      <button
        type="button"
        onClick={() => setSparkBurst((n) => n + 1)}
        aria-label="Tap bonfire to release fire sparks"
        className="focus-gold absolute z-10 cursor-pointer rounded-full"
        style={{ left: 102, top: 245, width: 88, height: 115 }}
      />

      {/* top decoration */}
      <Blossoms />
      <HangingLantern x={40} chain={40} scale={1.1} />
      <HangingLantern x={238} chain={10} scale={1.2} delay={-1.2} />
      <HangingLantern x={268} chain={22} scale={0.72} delay={-2.4} />

      <Flourish variant="leaf" line={26} className="absolute inset-x-0" style={{ top: 64 }} />

      <h2 className="absolute inset-x-0 text-center font-display" style={{ top: 81 }}>
        <span className="gold-caps block text-[20px] font-medium leading-[25px] tracking-[.045em]">{event.headline[0]}</span>
        <span className="gold-caps block text-[22px] font-medium leading-[25px] tracking-[.03em]">{event.headline[1]}</span>
        <span
          className="lohri-3d -mt-[2px] block text-[66px] leading-[60px] tracking-[.01em]"
          style={{ transform: "scaleX(.86)" }}
        >
          {event.headline[2]}
        </span>
      </h2>

      {/* wheat divider */}
      <div
        className="pointer-events-none absolute inset-x-0 flex items-center justify-center gap-[3px]"
        style={{ top: 190 }}
        aria-hidden="true"
      >
        <span className="h-px w-[38px]" style={{ background: HAIRLINE_L }} />
        <span className="relative block" style={{ width: 54, height: 14 }}>
          <Wheat
            size={54}
            grains={4}
            className="absolute left-1/2 top-1/2"
            style={{ transform: "translate(-50%,-50%) rotate(90deg)" }}
          />
        </span>
        <span className="h-px w-[38px]" style={{ background: HAIRLINE_R }} />
      </div>

      {/* details card */}
      <div
        className="absolute rounded-[14px] border border-[#c9a05a]/45"
        style={{
          left: 15,
          top: 441,
          width: 254,
          height: 113,
          background: "linear-gradient(180deg, rgba(48,29,31,.8), rgba(30,18,20,.86))",
          boxShadow: "inset 0 1px 0 rgba(255,220,160,.08), 0 8px 18px rgba(0,0,0,.35)",
        }}
      >
        <CalendarIcon size={23} sw={1.5} className="absolute text-[#e2b566]" style={{ left: 20, top: 17 }} />
        <p className="absolute text-[11.6px] leading-[16px] tracking-[.01em] text-[#f6efe3]" style={{ left: 53, top: 12 }}>
          {event.day}
          <br />
          {event.date}
        </p>
        <span className="absolute w-px bg-[#c9a05a]/35" style={{ left: 137, top: 10, height: 36 }} />
        <span
          className="absolute grid size-[30px] place-items-center rounded-full border-[1.5px] border-[#e2b566] text-[#e2b566]"
          style={{ left: 149, top: 13 }}
        >
          <ClockIcon size={22} sw={1.7} />
        </span>
        <p className="absolute text-[11.6px] leading-[16px] tracking-[.01em] text-[#f6efe3]" style={{ left: 187, top: 12 }}>
          {event.time}
          <br />
          <span className="tracking-normal text-[#c9c0b2]">{event.timeNote}</span>
        </p>
        <span className="absolute left-[14px] right-[14px] top-[57px] h-px bg-[#c9a05a]/30" />
        <div className="absolute inset-x-0 bottom-0 flex h-[55px] items-center justify-center gap-[12px] pr-[16px]">
          <PinIcon size={25} className="shrink-0 text-[#e2b566]" />
          <p className="text-center text-[11.8px] leading-[17px] text-[#f6efe3]">
            {event.venue}
            <br />
            {event.city}
          </p>
        </div>
      </div>

      <WheatCluster />
      <WheatCluster mirrored />
    </section>
  );
}
