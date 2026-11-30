import { useEffect, useRef } from "react";

export interface MouseState {
  /** 归一化坐标 -1 ~ 1（以视口中心为原点） */
  nx: number;
  ny: number;
  /** 像素坐标 */
  x: number;
  y: number;
  /** 平滑速度（像素/帧） */
  vx: number;
  vy: number;
  /** 是否为触屏设备（无持续鼠标） */
  isTouch: boolean;
}

/**
 * 全局鼠标追踪（带线性插值平滑），返回一个随 rAF 持续更新的 ref，
 * 供多个组件共享而不触发 React 重渲染。
 */
export function useMousePosition(lerp = 0.12) {
  const state = useRef<MouseState>({
    nx: 0,
    ny: 0,
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 0,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 0,
    vx: 0,
    vy: 0,
    isTouch: false,
  });

  useEffect(() => {
    const target = { x: window.innerWidth / 2, y: window.innerHeight * 0.4 };
    state.current.isTouch = window.matchMedia("(pointer: coarse)").matches;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      target.x = e.clientX;
      target.y = e.clientY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const tick = () => {
      const s = state.current;
      const px = s.x;
      const py = s.y;
      s.x += (target.x - s.x) * lerp;
      s.y += (target.y - s.y) * lerp;
      s.vx = s.x - px;
      s.vy = s.y - py;
      s.nx = (s.x / window.innerWidth) * 2 - 1;
      s.ny = (s.y / window.innerHeight) * 2 - 1;
      // 触屏设备待机漂浮
      if (s.isTouch) {
        const t = performance.now() / 1000;
        s.x = window.innerWidth / 2 + Math.sin(t * 0.5) * window.innerWidth * 0.2;
        s.y = window.innerHeight / 2 + Math.cos(t * 0.4) * window.innerHeight * 0.15;
        s.nx = Math.sin(t * 0.5) * 0.6;
        s.ny = Math.cos(t * 0.4) * 0.4;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [lerp]);

  return state;
}
