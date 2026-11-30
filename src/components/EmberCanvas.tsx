import { useEffect, useRef } from "react";

interface Ember {
  x: number;
  y: number;
  r: number;
  speedY: number;
  drift: number;
  phase: number;
  alpha: number;
  hue: number;
}

/** 全页漂浮的金色灯火微粒（皮影戏幕后的光尘） */
export default function EmberCanvas({ density = 60 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const embers: Ember[] = Array.from({ length: density }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 2.2,
      speedY: 0.15 + Math.random() * 0.45,
      drift: 0.3 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.15 + Math.random() * 0.5,
      hue: 36 + Math.random() * 14,
    }));

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const t = performance.now() / 1000;
      for (const e of embers) {
        e.y -= e.speedY;
        e.x += Math.sin(t * e.drift + e.phase) * 0.35;
        if (e.y < -8) {
          e.y = h + 8;
          e.x = Math.random() * w;
        }
        const twinkle = 0.65 + 0.35 * Math.sin(t * 2.2 + e.phase * 3);
        const a = e.alpha * twinkle;
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 3.2);
        grad.addColorStop(0, `hsla(${e.hue}, 85%, 72%, ${a})`);
        grad.addColorStop(0.5, `hsla(${e.hue}, 80%, 58%, ${a * 0.45})`);
        grad.addColorStop(1, "hsla(40, 80%, 50%, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-30"
      aria-hidden
    />
  );
}
