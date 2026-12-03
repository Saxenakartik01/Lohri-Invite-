import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** Every screen is designed on a fixed artboard and scaled to fit its slot. */
export const ART_W = 300;
export const ART_H = 647;

type PhoneProps = {
  variant?: "silver" | "gold";
  label: string;
  children: ReactNode;
};

export default function Phone({ variant = "silver", label, children }: PhoneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) setScale(width / ART_W);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="phone" role="group" aria-label={label}>
      <div className="phone-art" style={{ transform: `scale(${scale})` }}>
        <div className={`phone-shell phone-shell--${variant}`} />
        <div className="phone-screen">{children}</div>
        <div className="phone-island" aria-hidden="true" />
        <div className="phone-ring" aria-hidden="true" />
      </div>
    </div>
  );
}
