import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import decorLeft from "./assets/decor-left.webp";
import decorRight from "./assets/decor-right.webp";
import stageBg from "./assets/stage-bg.webp";
import IntroCover from "./components/IntroCover";
import Phone from "./components/Phone";
import { SvgDefs } from "./components/ornaments";
import { event } from "./content";
import BlessingsScreen from "./screens/BlessingsScreen";
import CelebrateScreen from "./screens/CelebrateScreen";
import InviteScreen from "./screens/InviteScreen";
import TraditionsScreen from "./screens/TraditionsScreen";
import { stopLohriMusic, toggleLohriMusic } from "./utils/lohriMusic";

const LABELS = ["Invitation", "Celebration details", "Lohri traditions", "Send blessings"];
const SCREEN_WIDTH = 284;
const SCREEN_HEIGHT = 631;

const STEPS = [
  {
    num: "01",
    title: "THE INVITATION",
    subtitle: "Festive Welcome",
    description:
      "You are cordially invited to gather around the glowing Lohri bonfire under a starlit sky.",
    actionLabel: "Open Celebration Details",
    nextIndex: 1,
    focusForm: false,
  },
  {
    num: "02",
    title: "CELEBRATION DETAILS",
    subtitle: "Date, Time & Venue",
    description: `${event.day}, ${event.date} from ${event.time} ${event.timeNote} at ${event.venue}, ${event.city}.`,
    actionLabel: "RSVP & Send Blessings",
    nextIndex: 3,
    focusForm: true,
  },
  {
    num: "03",
    title: "LOHRI TRADITIONS",
    subtitle: "Bonfire, Dhol & Delights",
    description:
      "Celebrate the harvest with traditional bhangra, festive dhol beats, and warm seasonal delicacies.",
    actionLabel: "Continue to Send Blessings",
    nextIndex: 3,
    focusForm: false,
  },
  {
    num: "04",
    title: "SEND BLESSINGS",
    subtitle: `${event.honoreeName}\u2019s First Lohri`,
    description: `Share your warm wishes, blessings, and RSVP for ${event.honoreeName}\u2019s First Lohri ${event.occasionDate}.`,
    actionLabel: "Back to Invitation",
    nextIndex: 0,
    focusForm: false,
  },
] as const;

const AMBIENT_PARTICLES = [
  { left: "8%", top: "16%", size: 4, color: "#f8e0a0", alpha: 0.45, dx: "12px", dy: "-18px", dur: "11s", delay: "0s" },
  { left: "18%", top: "42%", size: 3, color: "#ffffff", alpha: 0.35, dx: "-8px", dy: "-24px", dur: "13s", delay: "-2s" },
  { left: "14%", top: "74%", size: 5, color: "#f3c55f", alpha: 0.38, dx: "10px", dy: "-16px", dur: "10s", delay: "-4s" },
  { left: "26%", top: "24%", size: 3, color: "#ffeeb4", alpha: 0.4, dx: "-10px", dy: "-20px", dur: "14s", delay: "-6s" },
  { left: "32%", top: "82%", size: 4, color: "#ffffff", alpha: 0.3, dx: "8px", dy: "-14px", dur: "12s", delay: "-3s" },
  { left: "70%", top: "18%", size: 4, color: "#f8e0a0", alpha: 0.42, dx: "-12px", dy: "-20px", dur: "11.5s", delay: "-1s" },
  { left: "78%", top: "46%", size: 5, color: "#ffeeb4", alpha: 0.36, dx: "9px", dy: "-22px", dur: "13.5s", delay: "-5s" },
  { left: "86%", top: "28%", size: 3, color: "#ffffff", alpha: 0.38, dx: "-8px", dy: "-16px", dur: "9.5s", delay: "-2.5s" },
  { left: "88%", top: "68%", size: 4, color: "#f3c55f", alpha: 0.4, dx: "11px", dy: "-18px", dur: "12.5s", delay: "-7s" },
  { left: "72%", top: "80%", size: 3, color: "#ffffff", alpha: 0.32, dx: "-9px", dy: "-15px", dur: "10.5s", delay: "-4.5s" },
] as const;

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 900px)").matches : false,
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isDesktop;
}

function MobileFullScreen({
  scrollRef,
  onScroll,
  screens,
  introOpen,
  onOpenIntro,
}: {
  scrollRef: RefObject<HTMLDivElement | null>;
  onScroll: () => void;
  screens: ReactNode[];
  introOpen: boolean;
  onOpenIntro: () => void;
}) {
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / SCREEN_WIDTH);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [scrollRef]);

  const sectionH = SCREEN_HEIGHT * scale;

  return (
    <div ref={scrollRef} onScroll={onScroll} className={`mobile-fullscreen ${!introOpen ? "overflow-hidden" : ""}`}>
      {!introOpen && (
        <div className="fixed inset-0 z-40 overflow-hidden">
          <div
            className="absolute left-0 top-1/2"
            style={{
              width: SCREEN_WIDTH,
              height: SCREEN_HEIGHT,
              transform: `translateY(-50%) scale(${scale})`,
              transformOrigin: "0 50%",
            }}
          >
            <IntroCover onComplete={onOpenIntro} />
          </div>
        </div>
      )}
      {screens.map((screen, i) => (
        <div
          key={LABELS[i]}
          className="relative w-full overflow-hidden"
          style={{ height: sectionH, contain: "layout style paint" }}
        >
          <div
            className="absolute left-0 top-0"
            style={{
              width: SCREEN_WIDTH,
              height: SCREEN_HEIGHT,
              transform: `scale(${scale})`,
              transformOrigin: "0 0",
            }}
          >
            {screen}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(214,170,92,0) 0%, rgba(214,170,92,0.55) 18%, #f8e0a0 50%, rgba(214,170,92,0.55) 82%, rgba(214,170,92,0) 100%)",
                boxShadow: "0 0 8px rgba(232, 192, 120, 0.35)",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const phoneScrollRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const pulseTimer = useRef<number | undefined>(undefined);
  const scrollRaf = useRef<number | null>(null);
  const wheelRaf = useRef<number | null>(null);
  const wheelTarget = useRef<number>(0);
  const wheelCurrent = useRef<number>(0);
  const [introOpen, setIntroOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [active, setActive] = useState(0);
  const [pulse, setPulse] = useState<number | null>(null);
  const isDesktop = useIsDesktop();

  /** Smoothly scroll the stacked invitation website to a section and flash a gold ring. */
  const goTo = useCallback(
    (index: number, focusForm = false) => {
      setIntroOpen(true);
      const scroller = phoneScrollRef.current;
      if (scroller) {
        if (wheelRaf.current !== null) {
          cancelAnimationFrame(wheelRaf.current);
          wheelRaf.current = null;
        }
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const stepH = isDesktop ? SCREEN_HEIGHT : SCREEN_HEIGHT * (scroller.clientWidth / SCREEN_WIDTH);
        const dest = index * stepH;
        wheelTarget.current = dest;
        wheelCurrent.current = dest;
        scroller.scrollTo({
          top: dest,
          behavior: reduce ? "auto" : "smooth",
        });
      }

      setActive(index);
      setPulse(index);
      window.clearTimeout(pulseTimer.current);
      pulseTimer.current = window.setTimeout(() => setPulse(null), 1400);

      if (focusForm) {
        window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 420);
      }
    },
    [isDesktop],
  );

  const onPhoneScroll = useCallback(() => {
    if (scrollRaf.current !== null) return;
    scrollRaf.current = requestAnimationFrame(() => {
      scrollRaf.current = null;
      const scroller = phoneScrollRef.current;
      if (!scroller) return;
      const stepH = isDesktop ? SCREEN_HEIGHT : SCREEN_HEIGHT * (scroller.clientWidth / SCREEN_WIDTH);
      const next = Math.min(LABELS.length - 1, Math.max(0, Math.round(scroller.scrollTop / stepH)));
      setActive((prev) => (prev === next ? prev : next));
    });
  }, [isDesktop]);

  useEffect(() => {
    return () => {
      window.clearTimeout(pulseTimer.current);
      if (scrollRaf.current !== null) cancelAnimationFrame(scrollRaf.current);
      if (wheelRaf.current !== null) cancelAnimationFrame(wheelRaf.current);
      stopLohriMusic();
    };
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animateWheel = () => {
      const scroller = phoneScrollRef.current;
      if (!scroller) {
        wheelRaf.current = null;
        return;
      }
      const diff = wheelTarget.current - wheelCurrent.current;
      if (Math.abs(diff) < 0.4) {
        wheelCurrent.current = wheelTarget.current;
        scroller.scrollTop = wheelTarget.current;
        wheelRaf.current = null;
        return;
      }
      wheelCurrent.current += diff * 0.14;
      scroller.scrollTop = wheelCurrent.current;
      wheelRaf.current = requestAnimationFrame(animateWheel);
    };

    const onWheel = (e: WheelEvent) => {
      if (!introOpen) return;
      const scroller = phoneScrollRef.current;
      if (!scroller) return;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.tagName === "TEXTAREA") return;

      e.preventDefault();
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);

      if (reduce) {
        scroller.scrollTop = Math.min(maxScroll, Math.max(0, scroller.scrollTop + delta));
        return;
      }

      if (wheelRaf.current === null) {
        wheelCurrent.current = scroller.scrollTop;
        wheelTarget.current = scroller.scrollTop;
      }
      wheelTarget.current = Math.min(maxScroll, Math.max(0, wheelTarget.current + delta));
      if (wheelRaf.current === null) {
        wheelRaf.current = requestAnimationFrame(animateWheel);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      if (wheelRaf.current !== null) {
        cancelAnimationFrame(wheelRaf.current);
        wheelRaf.current = null;
      }
    };
  }, [introOpen, isDesktop]);

  useEffect(() => {
    if (!isDesktop) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        goTo((active + 1) % LABELS.length);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        goTo((active - 1 + LABELS.length) % LABELS.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, goTo, isDesktop]);

  const screens = [
    <InviteScreen />,
    <CelebrateScreen />,
    <TraditionsScreen onNext={() => goTo(3)} />,
    <BlessingsScreen nameRef={nameRef} />,
  ];

  const currentStep = STEPS[active];

  const stackedPhone = (
    <Phone variant="gold" label="Lohri digital invitation">
      {!introOpen && <IntroCover onComplete={() => setIntroOpen(true)} />}
      <div ref={phoneScrollRef} onScroll={onPhoneScroll} className="phone-scroll">
        {screens.map((screen, i) => (
          <div
            key={LABELS[i]}
            className="relative h-[631px] w-full shrink-0"
            style={{ contain: "layout style paint" }}
          >
            {screen}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(214,170,92,0) 0%, rgba(214,170,92,0.55) 18%, #f8e0a0 50%, rgba(214,170,92,0.55) 82%, rgba(214,170,92,0) 100%)",
                boxShadow: "0 0 8px rgba(232, 192, 120, 0.35)",
              }}
            />
          </div>
        ))}
      </div>
    </Phone>
  );

  return (
    <div className="page">
      <SvgDefs />
      <img className="page-bg" src={stageBg} alt="" draggable={false} />
      <div className="page-tint" />

      {isDesktop &&
        AMBIENT_PARTICLES.map((p, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="ambient-particle"
            style={
              {
                left: p.left,
                top: p.top,
                width: p.size * 2,
                height: p.size * 2,
                background: `radial-gradient(circle, ${p.color} 0%, transparent 72%)`,
                "--alpha": p.alpha,
                "--dx": p.dx,
                "--dy": p.dy,
                "--dur": p.dur,
                "--delay": p.delay,
              } as CSSProperties
            }
          />
        ))}

      <main className="stage">
        <h1 className="sr-only">Lohri celebration — digital invitation</h1>

        {isDesktop ? (
          <div className="desktop-stage">
            {/* Left column: Storyboard navigation */}
            <aside className="flex flex-col items-start text-left" aria-label="Invitation storyboard">
              <p className="font-humanist text-[11px] uppercase tracking-[0.26em] text-[#d8ad62]/85">
                ✦ Storyboard
              </p>
              <h2 className="mt-2 font-display text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.18] tracking-[0.08em] text-[#f7eedc]">
                A FESTIVE
                <br />
                LOHRI CELEBRATION
              </h2>
              <p className="mt-2 font-humanist text-[11px] uppercase tracking-[0.24em] text-[#e8c078]/75">
                An Interactive Journey
              </p>

              <nav className="mt-6 flex w-full max-w-[290px] flex-col gap-2.5" aria-label="Invitation sections">
                {STEPS.map((step, i) => {
                  const isCurrent = active === i;
                  return (
                    <button
                      key={step.num}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={isCurrent ? "step" : undefined}
                      className="storyboard-card focus-gold flex w-full items-center gap-3.5 rounded-xl px-4 py-3 text-left"
                    >
                      <span
                        className={`font-display text-[12px] tracking-[0.14em] ${
                          isCurrent ? "text-[#f8e0a0]" : "text-[#e8c078]/55"
                        }`}
                      >
                        {step.num}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={`block font-display text-[12.5px] tracking-[0.12em] ${
                            isCurrent ? "text-[#fff7e6]" : "text-[#f2ead9]/70"
                          }`}
                        >
                          {step.title}
                        </span>
                        <span
                          className={`mt-0.5 block font-humanist text-[11.5px] ${
                            isCurrent ? "text-[#e8c078]/85" : "text-[#d5cab4]/50"
                          }`}
                        >
                          {step.subtitle}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Center column: Single mobile-framed scrolling invitation */}
            <div className={`desktop-phone-slot ${pulse !== null ? "is-pulsing" : ""}`}>{stackedPhone}</div>

            {/* Right column: Active section details */}
            <aside className="flex flex-col items-start text-left" aria-live="polite">
              <span className="font-display text-[clamp(30px,2.8vw,40px)] leading-none tracking-[0.08em] text-[#e8c078]">
                {currentStep.num}
              </span>
              <h3 className="mt-3 font-display text-[clamp(17px,1.5vw,21px)] tracking-[0.12em] text-[#f7eedc]">
                {currentStep.title}
              </h3>
              <p className="mt-1 font-flare text-[14px] italic text-[#e8c078]/85">({currentStep.subtitle})</p>
              <p className="mt-4 max-w-[300px] font-humanist text-[14px] leading-[1.6] text-[#e7decb]/80">
                {currentStep.description}
              </p>

              <button
                type="button"
                onClick={() => goTo(currentStep.nextIndex, currentStep.focusForm)}
                className="desktop-action-pill focus-gold mt-6 inline-flex items-center gap-2.5 rounded-xl px-4 py-2.5 font-humanist text-[13px] tracking-[0.03em] text-[#f8e6be]"
              >
                <span aria-hidden="true" className="text-[#e8c078]">
                  ✦
                </span>
                <span>{currentStep.actionLabel}</span>
                <span aria-hidden="true" className="text-[#e8c078]">
                  →
                </span>
              </button>

              <p className="mt-4 font-humanist text-[11px] uppercase tracking-[0.2em] text-[#d5cab4]/45">
                Scroll to explore ↓
              </p>
            </aside>
          </div>
        ) : (
          <MobileFullScreen
            scrollRef={phoneScrollRef}
            onScroll={onPhoneScroll}
            screens={screens}
            introOpen={introOpen}
            onOpenIntro={() => setIntroOpen(true)}
          />
        )}

        {isDesktop && (
          <>
            <img className="decor decor-left" src={decorLeft} alt="" draggable={false} />
            <img className="decor decor-right" src={decorRight} alt="" draggable={false} />
          </>
        )}
      </main>

      {/* Bottom-right round dark-purple music play/pause button */}
      <button
        type="button"
        onClick={() => setMusicOn(toggleLohriMusic())}
        aria-pressed={musicOn}
        aria-label={musicOn ? "Pause festive music" : "Play festive music"}
        title={musicOn ? "Pause music" : "Play music"}
        className="focus-gold fixed bottom-4 right-4 z-50 grid size-[46px] place-items-center rounded-full border border-[#d8ad62]/70 text-[#ffe6b0] transition-all duration-200 hover:scale-105 hover:border-[#f8e0a0] active:scale-95 md:bottom-6 md:right-6"
        style={{
          background: musicOn
            ? "linear-gradient(180deg, #4b1d73 0%, #260a40 100%)"
            : "linear-gradient(180deg, #341152 0%, #1a062d 100%)",
          boxShadow: musicOn
            ? "0 0 22px rgba(176, 108, 255, 0.45), 0 0 12px rgba(232, 192, 120, 0.35), inset 0 1px 0 rgba(255, 232, 255, 0.24)"
            : "0 8px 20px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 224, 255, 0.16)",
        }}
      >
        {musicOn ? (
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
            <rect x="6.5" y="5.5" width="3.5" height="13" rx="1.2" />
            <rect x="14" y="5.5" width="3.5" height="13" rx="1.2" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-[2px] h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
            <path d="M8 5.6C8 4.9 8.8 4.5 9.4 4.9L19.1 11.3C19.6 11.6 19.6 12.4 19.1 12.7L9.4 19.1C8.8 19.5 8 19.1 8 18.4V5.6Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
