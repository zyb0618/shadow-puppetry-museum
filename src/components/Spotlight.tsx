import { useEffect, useRef } from "react";
import { useMousePosition } from "@/hooks/useMousePosition";

/** 跟随鼠标的暖色「提灯」光晕 —— 灯下看影 */
export default function Spotlight() {
  const mouse = useMousePosition(0.1);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const el = ref.current;
      if (el) {
        const { x, y } = mouse.current;
        el.style.transform = `translate3d(${x - 320}px, ${y - 320}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mouse]);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden>
      <div
        ref={ref}
        className="h-[640px] w-[640px] rounded-full mix-blend-soft-light anim-flicker"
        style={{
          background:
            "radial-gradient(circle, rgba(255,196,110,0.85) 0%, rgba(255,170,80,0.35) 35%, rgba(255,150,60,0.08) 60%, transparent 72%)",
        }}
      />
    </div>
  );
}
