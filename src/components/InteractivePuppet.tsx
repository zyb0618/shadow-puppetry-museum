import { useEffect, useRef } from "react";
import { useMousePosition } from "@/hooks/useMousePosition";

/**
 * 可交互皮影人：
 * - 单张完整皮影图，随鼠标做轻柔的一体倾斜与漂移（绝无分层错位）
 * - 鼠标移动快时，身体像被签子带着一样轻轻荡起、再缓缓回正
 * - 无鼠标时进入自主呼吸漂浮状态
 */
export default function InteractivePuppet({ className = "" }: { className?: string }) {
  const mouse = useMousePosition(0.1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    let swing = 0;
    const tick = () => {
      const { nx, ny, vx } = mouse.current;
      const t = performance.now() / 1000;

      // 速度驱动的额外摆动（弹性衰减，幅度收敛）
      swing += (Math.max(-5, Math.min(5, vx * 0.32)) - swing) * 0.07;

      const idleY = Math.sin(t * 1.15) * 7;
      const idleR = Math.sin(t * 0.9) * 0.55;

      // 整具皮影一体变形
      const body = bodyRef.current;
      if (body) {
        const rotY = nx * 6.5;
        const rotX = -ny * 4;
        const rotZ = nx * 1.6 + swing + idleR;
        body.style.transform =
          `translate3d(${nx * 14}px, ${ny * 9 + idleY}px, 0) ` +
          `rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`;
      }

      const glow = glowRef.current;
      if (glow) {
        glow.style.transform = `translate3d(${nx * -22}px, ${ny * -14}px, 0)`;
      }

      const shadow = shadowRef.current;
      if (shadow) {
        const s = 1 + Math.sin(t * 1.15) * 0.04;
        shadow.style.transform = `translate3d(${nx * 10}px, 0, 0) scaleX(${s})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mouse]);

  return (
    <div className={`relative select-none ${className}`} style={{ perspective: "1000px" }}>
      {/* 背光晕 */}
      <div
        ref={glowRef}
        className="anim-glow-pulse absolute -inset-[12%] -z-10 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 42%, rgba(255,196,110,0.34) 0%, rgba(255,160,70,0.12) 45%, transparent 70%)",
        }}
        aria-hidden
      />

      {/* 皮影本体（单张完整图，一体倾斜） */}
      <div
        ref={bodyRef}
        className="relative aspect-[2/3] w-full will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <img
          src="./images/hero-puppet.png"
          alt="皮影人物"
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_14px_36px_rgba(240,185,90,0.28)]"
        />
      </div>

      {/* 地面灯影 */}
      <div
        ref={shadowRef}
        className="mx-auto mt-[-4%] h-[5%] w-[70%] rounded-[100%]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, rgba(255,170,80,0.10) 55%, transparent 75%)",
          filter: "blur(6px)",
        }}
        aria-hidden
      />
    </div>
  );
}
