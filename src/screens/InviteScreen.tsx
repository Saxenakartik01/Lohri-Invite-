import { useState } from "react";
import bonfire from "../assets/p1-bonfire.webp";
import fireLogs from "../assets/p1-logs.webp";
import FireSparksCanvas from "../components/FireSparksCanvas";
import { Garland, SkyLanterns } from "../components/Garland";
import RealisticFlameCanvas from "../components/RealisticFlameCanvas";
import { Corner, Embers, FireGlow, Sparkle, Stars, Wheat } from "../components/ornaments";
import { event } from "../content";
import { playDholakSound } from "../utils/dholakSound";

const SCENE_MASK = "linear-gradient(to bottom, transparent 0%, #000 24%, #000 100%)";
const HAIRLINE_L = "linear-gradient(90deg, rgba(214,170,92,0), #d6aa5c)";
const HAIRLINE_R = "linear-gradient(270deg, rgba(214,170,92,0), #d6aa5c)";

export default function InviteScreen() {
  const [bonfireDholHit, setBonfireDholHit] = useState(false);
  const [sparkBurst, setSparkBurst] = useState(0);

  const strikeBonfireDhol = () => {
    playDholakSound();
    setBonfireDholHit(false);
    requestAnimationFrame(() => setBonfireDholHit(true));
  };

  return (
    <section
      aria-label="Lohri invitation"
      className="absolute inset-0 overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(180deg,#0a0f2e 0%,#11154a 22%,#1c1c5e 40%,#221c54 52%,#1b1532 66%,#1a100f 100%)",
      }}
    >
      {/* indigo haze behind the title */}
      <div
        className="pointer-events-none absolute"
        style={{
          left: -50,
          top: 140,
          width: 384,
          height: 280,
          background: "radial-gradient(closest-side, rgba(92,90,205,.42), rgba(92,90,205,0))",
        }}
      />
      <Stars seed={7} count={48} top={56} height={300} />

      {/* bonfire scene — extends cleanly to bottom edge */}
      <img
        src={bonfire}
        alt="A glowing Lohri bonfire with dhol drums, sugarcane and wheat"
        draggable={false}
        className="absolute max-w-none select-none"
        style={{
          left: -10,
          top: 327,
          width: 304,
          height: 304,
          mixBlendMode: "lighten",
          WebkitMaskImage: SCENE_MASK,
          maskImage: SCENE_MASK,
        }}
      />

      {/* central bonfire with realistic pointed flame animation & logs */}
      <FireGlow x={142} y={522} size={236} strength={0.5} />

      {/* Soft ground shadow under logs (zero filter cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full"
        style={{
          left: 80,
          top: 558,
          width: 124,
          height: 22,
          background: "radial-gradient(closest-side, rgba(0,0,0,0.62), rgba(0,0,0,0))",
        }}
      />

      {/* Wooden logs stacked in the marigold rangoli */}
      <img
        src={fireLogs}
        alt="Lohri bonfire wooden logs"
        draggable={false}
        className="pointer-events-none absolute select-none"
        style={{ left: 83, top: 508, width: 118, height: 68 }}
      />

      {/* Live 60fps pointed campfire flames rising from the center of the logs */}
      <RealisticFlameCanvas x={142} y={554} width={118} height={152} />

      <Embers x={142} y={476} width={116} rise={135} count={16} seed={3} />
      <FireSparksCanvas x={142} y={526} burstId={sparkBurst} count={95} />

      {/* clickable bonfire — releases fire sparks */}
      <button
        type="button"
        onClick={() => setSparkBurst((n) => n + 1)}
        aria-label="Tap bonfire to release fire sparks"
        className="focus-gold absolute z-10 cursor-pointer rounded-full"
        style={{ left: 88, top: 430, width: 108, height: 144 }}
      />

      {/* clickable dhol drums */}
      <button
        type="button"
        onClick={strikeBonfireDhol}
        aria-label="Play dholak drum beat"
        className={`focus-gold absolute z-10 rounded-full ${bonfireDholHit ? "dhol-hit" : ""}`}
        style={{ left: 14, top: 506, width: 88, height: 70 }}
      />
      <button
        type="button"
        onClick={strikeBonfireDhol}
        aria-label="Play dholak drum beat"
        className={`focus-gold absolute z-10 rounded-full ${bonfireDholHit ? "dhol-hit" : ""}`}
        style={{ right: 14, top: 506, width: 88, height: 70 }}
      />

      <Garland />
      <SkyLanterns />

      <p
        className="absolute inset-x-0 text-center text-[14.6px] leading-[21px] tracking-[.01em] text-[#f5f0e7]"
        style={{ top: 131 }}
      >
        {event.inviteLines[0]}
        <br />
        {event.inviteLines[1]}
      </p>

      <div
        className="pointer-events-none absolute left-1/2 flex -translate-x-1/2 items-center gap-[5px]"
        style={{ top: 187 }}
        aria-hidden="true"
      >
        <span className="h-px w-[50px]" style={{ background: HAIRLINE_L }} />
        <span className="size-[5px] rotate-45 bg-[#e8c078]" />
        <span className="h-px w-[50px]" style={{ background: HAIRLINE_R }} />
      </div>

      {/* title */}
      <div className="absolute" style={{ left: 140, top: 268 }}>
        <h2
          className="gold-script gold-script-bold absolute whitespace-nowrap text-[94px]"
          style={{ transform: "translate(-50%,-50%) rotate(-8deg)" }}
        >
          {event.title}
        </h2>
      </div>
      <Wheat
        size={62}
        grains={4}
        className="pointer-events-none absolute"
        style={{
          left: 213,
          top: 193,
          transform: "rotate(26deg)",
          transformOrigin: "50% 100%",
          filter: "drop-shadow(0 1px 1px rgba(50,24,0,.6))",
        }}
      />
      <Sparkle x={70} y={228} size={7} />
      <Sparkle x={196} y={304} size={9} delay={1.1} />
      <Sparkle x={250} y={300} size={6} delay={2.2} />
      <Sparkle x={104} y={324} size={5} delay={0.6} color="#ffe3a6" />
      <Sparkle x={246} y={226} size={5} delay={1.7} color="#ffe3a6" />

      {/* bottom corners */}
      <Corner size={46} className="pointer-events-none absolute" style={{ left: 9, bottom: 9 }} />
      <Corner
        size={46}
        className="pointer-events-none absolute"
        style={{ right: 9, bottom: 9, transform: "scaleX(-1)" }}
      />
      <span
        className="pointer-events-none absolute h-px opacity-50"
        style={{
          left: 60,
          right: 60,
          bottom: 10,
          background: "linear-gradient(90deg, #d6aa5c, rgba(214,170,92,.15) 30%, rgba(214,170,92,.15) 70%, #d6aa5c)",
        }}
      />
    </section>
  );
}
