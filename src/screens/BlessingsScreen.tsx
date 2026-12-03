import { useState, type CSSProperties, type FormEvent, type RefObject } from "react";
import p4Bonfire from "../assets/p4-bonfire.webp";
import p4Man from "../assets/p4-man.webp";
import p4Woman from "../assets/p4-woman.webp";
import {
  CheckIcon,
  Corner,
  FeatherIcon,
  FireGlow,
  Flourish,
  HangingLantern,
  Petal,
  PointerIcon,
  Sparkle,
  Stars,
  UserCircleIcon,
  Wheat,
} from "../components/ornaments";
import { event } from "../content";

/** Arched gold frame that lines the whole screen (284 × 631). */
const FRAME =
  "M7 128C7 114 15 109 23 103C40 91 39 63 61 45Q66 41 74 41H210Q218 41 223 45C245 63 244 91 261 103C269 109 277 114 277 128V594Q277 624 247 624H37Q7 624 7 594Z";
const FRAME_INNER =
  "M12 130C12 119 19 114 26 108C45 95 43 68 64 50Q68 46.5 75 46.5H209Q216 46.5 220 50C241 68 239 95 258 108C265 114 272 119 272 130V593Q272 619 246 619H38Q12 619 12 593Z";

const STORAGE_KEY = "lohri-blessings";

type Blessing = { name: string; attending: boolean; message: string; at: number };

const BOX = "rgba(255,240,214,.055)";

export default function BlessingsScreen({ nameRef }: { nameRef: RefObject<HTMLInputElement | null> }) {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState<Blessing | null>(null);

  /** Prevent browser focus/caret auto-scroll inside scaled containers from jumping back to page 1. */
  const keepScrollAnchored = (target: EventTarget | null) => {
    const node = target as HTMLElement | null;
    const scroller = node?.closest<HTMLElement>(".phone-scroll, .mobile-fullscreen");
    if (!scroller) return;
    const savedTop = scroller.scrollTop;
    requestAnimationFrame(() => {
      if (Math.abs(scroller.scrollTop - savedTop) > 120) {
        scroller.scrollTop = savedTop;
      }
    });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      // restart the shake animation on every failed attempt
      setError(false);
      requestAnimationFrame(() => setError(true));
      nameRef.current?.focus({ preventScroll: true });
      return;
    }
    const blessing: Blessing = { name: trimmed, attending, message: message.trim(), at: Date.now() };
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...(Array.isArray(stored) ? stored : []), blessing]));
    } catch {
      /* storage unavailable — the confirmation is still shown */
    }
    setSent(blessing);
  };

  const reset = () => {
    setSent(null);
    setName("");
    setMessage("");
    setAttending(true);
    setError(false);
  };

  return (
    <section
      aria-label="Send wishes and blessings"
      className="absolute inset-0 overflow-hidden text-white"
      style={{ background: "#150c06" }}
    >
      {/* arched panel */}
      <svg viewBox="0 0 284 631" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="p4-panel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#49301a" />
            <stop offset="0.5" stopColor="#3b2511" />
            <stop offset="1" stopColor="#2c1a0c" />
          </linearGradient>
          <radialGradient id="p4-sheen" cx="0.5" cy="0.22" r="0.55">
            <stop offset="0" stopColor="#a8682c" stopOpacity="0.36" />
            <stop offset="1" stopColor="#a8682c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="p4-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#120a04" stopOpacity="0.72" />
            <stop offset="1" stopColor="#120a04" stopOpacity="0.9" />
          </linearGradient>
          <clipPath id="p4-clip">
            <path d={FRAME} />
          </clipPath>
        </defs>
        <path d={FRAME} fill="url(#p4-panel)" />
        <path d={FRAME} fill="url(#p4-sheen)" />
        <path d="M0 546Q142 528 284 546V640H0Z" fill="url(#p4-floor)" clipPath="url(#p4-clip)" />
        <path d={FRAME} fill="none" stroke="url(#gold-d)" strokeWidth="1.6" />
        <path d={FRAME_INNER} fill="none" stroke="#c99a52" strokeOpacity="0.32" strokeWidth="0.8" />
      </svg>

      <Stars seed={42} count={20} top={14} height={150} />

      {/* Top & bottom corner filigree + framing hanging lanterns */}
      <Corner size={40} className="pointer-events-none absolute" style={{ left: 9, top: 9, transform: "scaleY(-1)" }} />
      <Corner size={40} className="pointer-events-none absolute" style={{ right: 9, top: 9, transform: "scale(-1)" }} />
      <HangingLantern x={24} chain={14} scale={0.68} delay={-0.7} />
      <HangingLantern x={260} chain={14} scale={0.68} delay={-2.1} />

      <Flourish variant="bloom" line={15} className="absolute inset-x-0" style={{ top: 51 }} />

      <Sparkle x={34} y={98} size={6} delay={0.4} color="#ffe3a6" />
      <Sparkle x={250} y={98} size={6} delay={1.5} color="#ffe3a6" />
      <Sparkle x={42} y={176} size={5} delay={2.1} />
      <Sparkle x={242} y={176} size={5} delay={0.9} />

      <h2
        className="gold-flat absolute inset-x-0 text-center font-flare text-[25.5px] leading-[28px] tracking-[.045em]"
        style={{ top: 82 }}
      >
        {event.honoree}
        <br />
        {event.occasion}
      </h2>
      <p
        className="absolute inset-x-0 text-center font-humanist text-[18.8px] lining-nums leading-[20px] tracking-[.01em] text-[#ebcb90]"
        style={{ top: 143 }}
      >
        {event.occasionDate}
      </p>
      <p
        className="absolute inset-x-0 text-center font-humanist text-[17.2px] leading-[20px] tracking-[.01em] text-[#cfa35f]"
        style={{ top: 170 }}
      >
        {event.blessingsPrompt}
      </p>

      {sent ? (
        <div
          role="status"
          className="pop-in absolute flex flex-col items-center rounded-[13px] border border-[#b98f52]/35 px-[16px] text-center"
          style={{
            left: 16,
            top: 210,
            width: 252,
            height: 222,
            background: "linear-gradient(180deg, rgba(255,232,190,.085), rgba(255,232,190,.035))",
          }}
        >
          <span
            className="mt-[14px] grid size-[36px] shrink-0 place-items-center rounded-full text-[#3a2410]"
            style={{
              background: "linear-gradient(180deg,#f8e2ab,#c8974c)",
              boxShadow: "0 0 0 5px rgba(230,187,108,.16), 0 6px 14px rgba(0,0,0,.35)",
            }}
          >
            <CheckIcon size={19} sw={2.5} />
          </span>
          <p className="gold-flat mt-[9px] line-clamp-2 max-w-full font-flare text-[17.5px] leading-[21px] [overflow-wrap:anywhere]">
            Thank you, {sent.name}!
          </p>
          <p className="mt-[4px] font-humanist text-[13.2px] leading-[16px] text-[#eadcc3]">
            Your blessings are on their way to little {event.honoreeName}.
          </p>
          <p className="mt-[4px] font-humanist text-[12.4px] lining-nums leading-[15px] text-[#c9a970]">
            {sent.attending
              ? `We can\u2019t wait to celebrate with you ${event.occasionDate}.`
              : "You will be dearly missed at the celebration."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="focus-gold mb-[12px] mt-auto shrink-0 rounded-full border border-[#c9a063]/60 px-[14px] py-[4px] text-[12px] leading-[16px] text-[#efd9ae] transition-colors duration-200 hover:bg-[#c9a063]/15"
          >
            Send another blessing
          </button>
        </div>
      ) : (
        <form
          onSubmit={submit}
          noValidate
          onPointerEnter={() => setTouched(true)}
          onPointerDown={(e) => keepScrollAnchored(e.target)}
          onFocus={(e) => {
            setTouched(true);
            keepScrollAnchored(e.target);
          }}
          onInput={(e) => keepScrollAnchored(e.target)}
          className="absolute"
          style={{ left: 16, top: 210, width: 252 }}
        >
          <div
            className="relative rounded-[16px] border border-[#d4a85c]/45"
            style={{
              height: 184,
              background: "linear-gradient(180deg, rgba(42,24,10,.55), rgba(26,14,6,.68))",
              boxShadow: "inset 0 1px 0 rgba(255,224,168,.08), 0 10px 24px rgba(0,0,0,.35)",
            }}
          >
            {/* guest name */}
            <label
              className={`field-box absolute flex items-center rounded-[12px] border ${
                error ? "shake border-[#ec8a66]" : "border-[#b98f52]/40"
              }`}
              style={{ left: 11, top: 13, width: 228, height: 38, background: BOX }}
            >
              <UserCircleIcon size={21} sw={1.4} className="ml-[9px] shrink-0 text-[#c9a063]" />
              <span className="sr-only">Guest name</span>
              <span className="relative ml-[8px] mr-[10px] h-full min-w-0 flex-1">
                <input
                  ref={nameRef}
                  type="text"
                  name="guest"
                  autoComplete="name"
                  maxLength={40}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(false);
                  }}
                  placeholder={error ? "Please enter your name" : "Guest Name"}
                  aria-invalid={error}
                  className="field field-fit"
                  style={{ "--fs": 0.775 } as CSSProperties}
                />
              </span>
            </label>

            {/* attendance */}
            <div
              role="radiogroup"
              aria-labelledby="rsvp-label"
              className="absolute flex items-center"
              style={{ left: 13, top: 64, width: 226, height: 30 }}
            >
              <span id="rsvp-label" className="text-[13px] leading-[16px] text-[#f1e8d7]">
                Attendance RSVP
              </span>
              <span className="ml-auto flex gap-[4px]">
                {[true, false].map((value) => {
                  const selected = attending === value;
                  return (
                    <button
                      key={String(value)}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setAttending(value)}
                      className={`focus-gold grid h-[30px] place-items-center rounded-full text-[13px] transition-all duration-200 ${
                        value ? "w-[52px]" : "w-[50px]"
                      } ${
                        selected
                          ? "text-[#3a2410]"
                          : "border border-[#b98f52]/55 text-[#f1e8d7] hover:border-[#e6bb6c]"
                      }`}
                      style={
                        selected
                          ? {
                              background: "linear-gradient(180deg,#f6dea4 0%,#e2b76a 52%,#c9984d 100%)",
                              boxShadow: "inset 0 1px 0 rgba(255,255,255,.5), 0 2px 6px rgba(0,0,0,.3)",
                            }
                          : { background: "rgba(255,240,214,.03)" }
                      }
                    >
                      {value ? "Yes" : "No"}
                    </button>
                  );
                })}
              </span>
            </div>

            {/* message */}
            <label
              className="field-box absolute flex rounded-[12px] border border-[#b98f52]/40"
              style={{ left: 11, top: 106, width: 228, height: 68, background: BOX }}
            >
              <FeatherIcon size={19} sw={1.4} className="ml-[11px] mt-[24px] shrink-0 text-[#c9a063]" />
              <span className="sr-only">Blessings and wishes</span>
              <span className="relative ml-[10px] h-full min-w-0 flex-1">
                <textarea
                  name="message"
                  maxLength={220}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Send Blessings & Wishes..."
                  className="field field-fit resize-none"
                  style={{ "--fs": 0.75, lineHeight: "22.67px", padding: "17.3px 13.3px 8px 0" } as CSSProperties}
                />
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="send-btn focus-gold relative mx-auto mt-[8px] grid place-items-center rounded-full text-[14.4px] font-medium tracking-[.01em]"
            style={{ width: 176, height: 37 }}
          >
            Send Blessings
            {!touched && (
              <PointerIcon
                size={20}
                className="tap-hint pointer-events-none absolute"
                style={{ right: 6, top: 19, filter: "drop-shadow(0 2px 2px rgba(0,0,0,.45))" }}
              />
            )}
          </button>
          <p className="sr-only" role="alert">
            {error ? "Please enter your name to send blessings." : ""}
          </p>
        </form>
      )}

      {/* Dancing couple flanking the bonfire on rangoli */}
      <img
        src={p4Man}
        alt="Bhangra dancer"
        draggable={false}
        className="dance-bhangra pointer-events-none absolute select-none"
        style={
          {
            left: 26,
            top: 448,
            width: 58,
            height: 118,
            transformOrigin: "50% 90%",
            "--dur": "1.45s",
            "--delay": "0s",
          } as CSSProperties
        }
      />

      <img
        src={p4Woman}
        alt="Giddha dancer"
        draggable={false}
        className="dance-giddha pointer-events-none absolute select-none"
        style={
          {
            right: 14,
            top: 454,
            width: 88,
            height: 114,
            transformOrigin: "50% 90%",
            "--dur": "1.55s",
            "--delay": "-0.4s",
          } as CSSProperties
        }
      />

      <FireGlow x={142} y={510} size={96} strength={0.42} />
      <img
        src={p4Bonfire}
        alt="Lohri bonfire on rangoli"
        draggable={false}
        className="pointer-events-none absolute select-none"
        style={{ left: 91, top: 446, width: 102, height: 115 }}
      />

      {/* Decorative petals & golden wheat accents */}
      <Petal x={28} y={456} size={8} rot={-22} opacity={0.8} />
      <Petal x={254} y={462} size={8} rot={26} opacity={0.8} />
      <Wheat
        size={46}
        grains={4}
        className="pointer-events-none absolute opacity-80"
        style={{ left: 10, bottom: 20, transform: "rotate(-18deg)", transformOrigin: "50% 100%" }}
      />
      <Wheat
        size={46}
        grains={4}
        className="pointer-events-none absolute opacity-80"
        style={{ right: 10, bottom: 20, transform: "scaleX(-1) rotate(-18deg)", transformOrigin: "50% 100%" }}
      />
      <Corner size={38} className="pointer-events-none absolute" style={{ left: 9, bottom: 9 }} />
      <Corner size={38} className="pointer-events-none absolute" style={{ right: 9, bottom: 9, transform: "scaleX(-1)" }} />

      <div className="absolute inset-x-0 flex justify-center" style={{ top: 584 }}>
        <a
          href={event.creditUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-gold inline-flex items-center rounded-full border border-[#d9a441]/30 bg-[#1e1007]/75 px-[14px] py-[4px] font-humanist text-[11.5px] tracking-[.04em] text-[#ebcb90] transition hover:border-[#f8e0a0]/60 hover:bg-[#2a170a]/85 hover:text-[#fff2cc]"
        >
          {event.signOff}
        </a>
      </div>
    </section>
  );
}
