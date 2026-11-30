import { useEffect, useRef } from "react";
import InteractivePuppet from "@/components/InteractivePuppet";
import LogoMark from "@/components/LogoMark";
import { useMousePosition } from "@/hooks/useMousePosition";


export default function Hero() {
  const mouse = useMousePosition(0.06);
  const bgRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);

  // 背景与前景的反向视差
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const { nx, ny } = mouse.current;
      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(${nx * -18}px, ${ny * -10}px, 0)`;
      }
      if (fgRef.current) {
        fgRef.current.style.transform = `translate3d(${nx * 8}px, ${ny * 5}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mouse]);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      {/* 幕布背景 */}
      <div ref={bgRef} className="absolute -inset-6 will-change-transform">
        <div
          className="anim-ken-burns anim-flicker h-full w-full bg-cover bg-center"
          style={{ backgroundImage: "url(./images/hero-bg.png)" }}
        />
      </div>
      {/* 压暗与渐晕 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0a08]/80 via-[#0d0a08]/35 to-[#0d0a08]" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 90% 80% at 50% 45%, transparent 40%, rgba(13,10,8,0.72) 100%)" }} />

      {/* 左侧竖排大题（仅在超宽屏 >= 1536px 展示，避免与主内容重叠） */}
      <div ref={fgRef} className="pointer-events-none absolute left-6 top-1/2 hidden will-change-transform opacity-45 2xl:block" aria-hidden>
        <div className="flex -translate-y-1/2 items-start gap-4">
          <div className="flex flex-col items-center gap-3">
            {["皮", "影", "戏"].map((c) => (
              <span key={c} className="font-brush gold-text text-glow text-[5.5rem] leading-none">
                {c}
              </span>
            ))}
          </div>
          <div className="mt-2 border-l border-[#d4a24e]/30 pl-3 pt-1 text-xs leading-[1.9] tracking-[0.15em] text-[#c9b48c]/70" style={{ writingMode: "vertical-rl" }}>
            灯影摇处好戏开
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 opacity-55 2xl:block" aria-hidden>
        <div className="vertical-rl text-xs tracking-[0.6em] text-[#c9b48c]/70">双手对舞百万兵</div>
      </div>

      {/* 主内容：多比例自适应安全留白 */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-6 pb-20 pt-24 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-14 2xl:px-20">
        <div className="text-center lg:text-left">
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#d4a24e]/40 bg-[#0d0a08]/55 px-4 py-1.5 shadow-[0_0_24px_rgba(212,162,78,0.12)] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f0c878] anim-glow-pulse" />
            <span className="text-xs tracking-[0.3em] text-[#e6cf9f]/95 sm:text-sm">
              人类非物质文化遗产 · 二〇一一年入选
            </span>
          </div>

          <h1 className="font-brush leading-tight tracking-[0.1em]" style={{ fontSize: "clamp(2.8rem, 6vw, 4.75rem)" }}>
            <span className="gold-text text-glow">光影千年</span>
            <span className="mt-3 block font-normal tracking-[0.38em] text-[#e8d5ac]/92" style={{ fontSize: "clamp(1.2rem, 2.3vw, 1.85rem)" }}>
              一窗砂纸 · 千古兴亡
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-loose text-[#cdbb95]/88 sm:text-base lg:mx-0">
            牛皮镂成眉眼，灯火点亮乾坤。皮影戏始于西汉，兴于唐宋，盛于明清——
            一方白幕之后，艺人们十指翻飞，唱尽人间悲欢离合。
            这盏戏台上的灯，已亮了千年。
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#video"
              className="inline-flex items-center gap-2 rounded-sm border border-[#f0c878]/65 bg-gradient-to-r from-[#d4a24e]/25 to-[#c8372d]/20 px-6 py-2.5 text-sm tracking-[0.25em] text-[#f7dfa8] shadow-[0_8px_24px_rgba(212,162,78,0.15)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f0c878] hover:bg-[#d4a24e]/35"
            >
              <span>观影 · 光影留声</span>
              <span aria-hidden>↗</span>
            </a>
            <a
              href="#contents"
              className="inline-flex items-center gap-2 rounded-sm border border-[#d4a24e]/35 bg-[#0d0a08]/45 px-5 py-2.5 text-sm tracking-[0.22em] text-[#d9c49a]/90 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4a24e]/75 hover:text-[#f0c878]"
            >
              <span>择卷入馆</span>
              <span aria-hidden>↓</span>
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4 lg:justify-start">
            <LogoMark size={50} rounded float />
            <div className="border-l border-[#d4a24e]/35 pl-4 text-left">
              <p className="font-brush text-base tracking-[0.28em] text-[#e8d5ac] sm:text-lg">
                灯影摇处 · 好戏正酣
              </p>
              <p className="mt-1 text-xs tracking-[0.22em] text-[#a68d5f]/90">
                向下徐展 · 点上方「卷目」可择卷而读
              </p>
            </div>
          </div>
        </div>

        {/* 互动皮影：兼顾横屏矮视口与竖屏比例 */}
        <div className="relative mx-auto w-[210px] sm:w-[260px] md:w-[290px] lg:w-[320px] xl:w-[370px] max-w-[44vh]">
          <InteractivePuppet />
        </div>
      </div>

      {/* 底部滚动提示 */}
      <div className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-center">
        <div className="anim-scroll-hint mx-auto flex h-10 w-6 items-start justify-center rounded-full border border-[#d4a24e]/50 pt-2">
          <span className="h-2 w-1 rounded-full bg-[#f0c878]" />
        </div>
        <p className="mt-2 text-[10px] tracking-[0.4em] text-[#a68d5f]/80">向下开卷</p>
      </div>
    </section>
  );
}
