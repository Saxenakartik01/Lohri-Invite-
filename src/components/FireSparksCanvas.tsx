import { useEffect, useRef } from "react";

type Spark = {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  phase: number;
  freq: number;
  swirl: number;
};

type FireSparksCanvasProps = {
  /** Origin X in artboard px (284 × 631). */
  x: number;
  /** Origin Y in artboard px (284 × 631). */
  y: number;
  /** Incrementing counter; each increment spawns a new burst of sparks. */
  burstId: number;
  /** Number of sparks per burst. */
  count?: number;
};

/**
 * Additive-blended canvas particle system that releases a swirling plume
 * of glowing, streaking fire sparks when the user clicks the bonfire.
 */
export default function FireSparksCanvas({ x, y, burstId, count = 85 }: FireSparksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparksRef = useRef<Spark[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (burstId <= 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spawnCount = reduce ? Math.min(20, count) : count;

    if (sparksRef.current.length > 180) {
      sparksRef.current = sparksRef.current.slice(-100);
    }

    for (let i = 0; i < spawnCount; i++) {
      const spreadX = (Math.random() - 0.5) * 46;
      const spreadY = (Math.random() - 0.5) * 20;
      const startX = x + spreadX;
      const startY = y + spreadY;
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.85;
      const speed = 2.4 + Math.random() * 5.2;

      sparksRef.current.push({
        x: startX,
        y: startY,
        px: startX,
        py: startY,
        vx: Math.cos(angle) * speed * 0.65,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 38 + Math.random() * 56,
        size: 0.9 + Math.random() * 1.9,
        phase: Math.random() * Math.PI * 2,
        freq: 0.08 + Math.random() * 0.12,
        swirl: (Math.random() - 0.5) * 0.28,
      });
    }

    if (rafRef.current !== null) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const step = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "lighter";

      const next: Spark[] = [];
      for (const s of sparksRef.current) {
        s.life += 1;
        if (s.life >= s.maxLife) continue;

        s.px = s.x;
        s.py = s.y;

        // Upward thermal curl + air drag
        s.vx += Math.sin(s.life * s.freq + s.phase) * 0.11 + s.swirl * 0.06;
        s.vx *= 0.982;
        s.vy = s.vy * 0.985 - 0.035;

        s.x += s.vx;
        s.y += s.vy;

        const progress = s.life / s.maxLife;
        const alpha = progress < 0.15 ? progress / 0.15 : Math.pow(1 - (progress - 0.15) / 0.85, 1.35);

        // Cool from white-gold -> bright amber -> deep fiery orange-red
        let r = 255;
        let g = 235;
        let b = 175;
        if (progress > 0.55) {
          const t = (progress - 0.55) / 0.45;
          g = Math.round(165 - t * 105);
          b = Math.round(45 - t * 45);
        } else if (progress > 0.18) {
          const t = (progress - 0.18) / 0.37;
          g = Math.round(235 - t * 70);
          b = Math.round(175 - t * 130);
        }

        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.95).toFixed(3)})`;
        ctx.lineWidth = s.size * (1 - progress * 0.35);
        ctx.lineCap = "round";

        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        // Bright glowing head on larger sparks
        if (s.size > 1.7 && progress < 0.7) {
          ctx.fillStyle = `rgba(255, 240, 190, ${(alpha * 0.7).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }

        next.push(s);
      }

      sparksRef.current = next;
      if (next.length > 0) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [burstId, count, x, y]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={284}
      height={631}
      className="pointer-events-none absolute inset-0 z-20"
      style={{ mixBlendMode: "screen" }}
      aria-hidden="true"
    />
  );
}

