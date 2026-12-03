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
};

type Wisp = {
  x: number;
  y: number;
  vy: number;
  vx: number;
  rx: number;
  ry: number;
  life: number;
  maxLife: number;
};

type RealisticFlameCanvasProps = {
  x: number;
  y: number;
  width?: number;
  height?: number;
};

/**
 * Draws an organic wavy-edged flame tongue with asymmetric curvature and soft taper.
 */
function buildWavyFlamePath(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  halfW: number,
  h: number,
  t: number,
  seed: number,
  tipSway: number,
) {
  const steps = 10;
  const left: [number, number][] = [];
  const right: [number, number][] = [];

  for (let i = 0; i <= steps; i++) {
    const p = i / steps;
    const py = baseY - p * h;

    const waveL =
      Math.sin(p * 6.5 - t * 6.0 + seed) * 2.1 +
      Math.cos(p * 11.0 - t * 9.0 + seed * 1.7) * 0.9;
    const waveR =
      Math.sin(p * 6.2 - t * 5.6 + seed + 2.1) * 2.1 +
      Math.cos(p * 10.5 - t * 8.6 + seed * 2.3) * 0.9;

    const belly = Math.sin(Math.pow(p, 0.52) * Math.PI) * (1 - p * 0.42);
    const edgeW = Math.max(0.3, halfW * belly);

    const centerShift = tipSway * Math.pow(p, 1.35);
    left.push([cx + centerShift - edgeW + waveL * p, py]);
    right.push([cx + centerShift + edgeW + waveR * p, py]);
  }

  ctx.beginPath();
  ctx.moveTo(cx, baseY + halfW * 0.24);
  for (let i = 0; i < left.length; i++) {
    ctx.lineTo(left[i][0], left[i][1]);
  }
  ctx.lineTo(cx + tipSway, baseY - h - 2);
  for (let i = right.length - 1; i >= 0; i--) {
    ctx.lineTo(right[i][0], right[i][1]);
  }
  ctx.closePath();
}

/**
 * Lag-free procedural bonfire canvas: zero shadowBlur, pre-cached gradients,
 * offscreen glow sprite, and automatic pause when scrolled off-screen.
 */
export default function RealisticFlameCanvas({
  x,
  y,
  width = 114,
  height = 148,
}: RealisticFlameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sparks: Spark[] = [];
    const wisps: Wisp[] = [];
    let rafId = 0;
    let isVisible = true;
    let lastDraw = 0;
    const startTime = performance.now();

    const cx = width / 2;
    const baseY = height - 18;
    const maxH = height * 0.76;

    // Pre-cache linear gradients once (zero per-frame gradient allocations)
    const bloomGrad = ctx.createLinearGradient(cx, baseY + 6, cx, baseY - maxH);
    bloomGrad.addColorStop(0, "rgba(255, 68, 0, 0.34)");
    bloomGrad.addColorStop(0.5, "rgba(255, 110, 0, 0.24)");
    bloomGrad.addColorStop(1, "rgba(255, 45, 0, 0)");

    const outerGrad = ctx.createLinearGradient(cx, baseY + 6, cx, baseY - maxH);
    outerGrad.addColorStop(0, "rgba(255, 72, 0, 0.92)");
    outerGrad.addColorStop(0.42, "rgba(255, 112, 0, 0.86)");
    outerGrad.addColorStop(0.84, "rgba(255, 62, 0, 0.58)");
    outerGrad.addColorStop(1, "rgba(255, 40, 0, 0)");

    const midGrad = ctx.createLinearGradient(cx, baseY, cx, baseY - maxH * 0.86);
    midGrad.addColorStop(0, "rgba(255, 180, 35, 0.78)");
    midGrad.addColorStop(0.5, "rgba(255, 202, 48, 0.62)");
    midGrad.addColorStop(0.9, "rgba(255, 120, 10, 0.22)");
    midGrad.addColorStop(1, "rgba(255, 90, 0, 0)");

    const coreGrad = ctx.createLinearGradient(cx, baseY, cx, baseY - maxH * 0.56);
    coreGrad.addColorStop(0, "rgba(255, 254, 238, 0.92)");
    coreGrad.addColorStop(0.45, "rgba(255, 236, 135, 0.72)");
    coreGrad.addColorStop(0.9, "rgba(255, 175, 40, 0.2)");
    coreGrad.addColorStop(1, "rgba(255, 150, 20, 0)");

    // Pre-render soft radial glow sprite offscreen once (replaces shadowBlur cleanly)
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = width;
    glowCanvas.height = height;
    const gctx = glowCanvas.getContext("2d");
    if (gctx) {
      const coalBed = gctx.createRadialGradient(cx, baseY - 6, 3, cx, baseY - 8, 38);
      coalBed.addColorStop(0, "rgba(255, 225, 135, 0.52)");
      coalBed.addColorStop(0.48, "rgba(255, 115, 18, 0.34)");
      coalBed.addColorStop(1, "rgba(255, 45, 0, 0)");
      gctx.fillStyle = coalBed;
      gctx.beginPath();
      gctx.arc(cx, baseY - 8, 38, 0, Math.PI * 2);
      gctx.fill();

      const aura = gctx.createRadialGradient(cx, baseY - maxH * 0.36, 4, cx, baseY - maxH * 0.38, width * 0.48);
      aura.addColorStop(0, "rgba(255, 150, 28, 0.3)");
      aura.addColorStop(0.55, "rgba(255, 78, 8, 0.14)");
      aura.addColorStop(1, "rgba(255, 40, 0, 0)");
      gctx.fillStyle = aura;
      gctx.beginPath();
      gctx.arc(cx, baseY - maxH * 0.38, width * 0.48, 0, Math.PI * 2);
      gctx.fill();
    }

    const render = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      if (!reduce && lastDraw !== 0 && now - lastDraw < 24) {
        rafId = requestAnimationFrame(render);
        return;
      }
      lastDraw = now;

      const t = reduce ? 0 : (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      const flicker =
        0.92 +
        0.045 * Math.sin(t * 7.4) +
        0.03 * Math.cos(t * 13.1);

      const mainH = maxH * (0.94 + 0.06 * Math.sin(t * 4.8) + 0.025 * Math.cos(t * 8.9));
      const tipSway = Math.sin(t * 3.9) * 4.4 + Math.cos(t * 7.3) * 1.9;

      // 1) Draw cached warm coal + aura glow
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = flicker;
      ctx.drawImage(glowCanvas, 0, 0);
      ctx.globalAlpha = 1;

      // 2) Soft feathered outer bloom pass (wide semi-transparent pass instead of shadowBlur)
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = bloomGrad;
      buildWavyFlamePath(ctx, cx, baseY + 5, 29, mainH * 1.07, t, 0.2, tipSway);
      ctx.fill();

      // 3) Crisp fiery orange-red flame + side tongues
      ctx.fillStyle = outerGrad;
      buildWavyFlamePath(ctx, cx - 14, baseY + 2, 11.5, mainH * 0.54, t, 1.3, -4.5 + tipSway * 0.4);
      ctx.fill();
      buildWavyFlamePath(ctx, cx + 14, baseY + 2, 11.5, mainH * 0.56, t, 3.7, 4.5 + tipSway * 0.4);
      ctx.fill();
      buildWavyFlamePath(ctx, cx, baseY + 3, 22, mainH, t, 0.2, tipSway);
      ctx.fill();

      // 4) Additive overlapping mid-amber flame tongues
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = midGrad;
      const midH = mainH * (0.84 + 0.04 * Math.sin(t * 6.1));
      buildWavyFlamePath(ctx, cx - 4.5, baseY + 1, 13, midH * 0.88, t * 1.15, 2.4, tipSway * 0.8 - 2);
      ctx.fill();
      buildWavyFlamePath(ctx, cx + 4.5, baseY + 1, 13, midH * 0.9, t * 1.12, 4.9, tipSway * 0.8 + 2);
      ctx.fill();

      // 5) Incandescent white-gold core
      ctx.fillStyle = coreGrad;
      const coreH = mainH * (0.54 + 0.04 * Math.cos(t * 8.4));
      buildWavyFlamePath(ctx, cx, baseY, 10.5, coreH, t * 1.25, 6.1, tipSway * 0.45);
      ctx.fill();

      // 6) Peeling flame wisps & streaking ember sparks
      if (!reduce) {
        if (wisps.length < 4 && Math.random() < 0.08) {
          wisps.push({
            x: cx + tipSway * 0.85 + (Math.random() - 0.5) * 8,
            y: baseY - mainH * 0.84,
            vy: -(0.9 + Math.random() * 0.7),
            vx: (Math.random() - 0.5) * 0.35,
            rx: 2.2 + Math.random() * 1.8,
            ry: 4.5 + Math.random() * 4.5,
            life: 0,
            maxLife: 20 + Math.random() * 16,
          });
        }

        ctx.fillStyle = "rgba(255, 165, 40, 0.42)";
        for (let i = wisps.length - 1; i >= 0; i--) {
          const w = wisps[i];
          w.life += 1;
          if (w.life >= w.maxLife) {
            wisps.splice(i, 1);
            continue;
          }
          w.x += w.vx;
          w.y += w.vy;
          const p = w.life / w.maxLife;
          ctx.globalAlpha = 1 - p;
          ctx.beginPath();
          ctx.ellipse(w.x, w.y, w.rx * (1 - p * 0.4), w.ry * (1 - p * 0.3), 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (sparks.length < 14 && Math.random() < 0.22) {
          const sx = cx + (Math.random() - 0.5) * 26;
          const sy = baseY - 18 - Math.random() * 34;
          sparks.push({
            x: sx,
            y: sy,
            px: sx,
            py: sy,
            vx: (Math.random() - 0.5) * 0.4,
            vy: -(0.9 + Math.random() * 1.3),
            life: 0,
            maxLife: 36 + Math.random() * 40,
            size: 0.7 + Math.random() * 1.1,
            phase: Math.random() * Math.PI * 2,
          });
        }

        ctx.lineCap = "round";
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.life += 1;
          if (s.life >= s.maxLife || s.y < 3) {
            sparks.splice(i, 1);
            continue;
          }
          s.px = s.x;
          s.py = s.y;
          s.vx += Math.sin(s.life * 0.16 + s.phase) * 0.04;
          s.x += s.vx;
          s.y += s.vy;
          const p = s.life / s.maxLife;
          const alpha = p < 0.16 ? p / 0.16 : 1 - (p - 0.16) / 0.84;
          ctx.strokeStyle = `rgba(255, ${Math.round(235 - p * 125)}, ${Math.round(145 - p * 145)}, ${(alpha * 0.88).toFixed(3)})`;
          ctx.lineWidth = s.size * (1 - p * 0.3);
          ctx.beginPath();
          ctx.moveTo(s.px, s.py);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();
        }
      }

      if (!reduce && isVisible) {
        rafId = requestAnimationFrame(render);
      }
    };

    // Pause automatically when off-screen so off-screen bonfires use 0% CPU/GPU
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries[0]?.isIntersecting ?? true;
              if (visible === isVisible) return;
              isVisible = visible;
              if (visible && !reduce && rafId === 0) {
                rafId = requestAnimationFrame(render);
              }
            },
            { threshold: 0.01 },
          )
        : null;

    observer?.observe(canvas);
    rafId = requestAnimationFrame(render);

    return () => {
      observer?.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [height, width]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="pointer-events-none absolute"
      style={{
        left: x - width / 2,
        top: y - height,
        contain: "layout style paint",
      }}
      aria-hidden="true"
    />
  );
}
