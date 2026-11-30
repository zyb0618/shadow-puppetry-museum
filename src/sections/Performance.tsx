import { useEffect, useRef } from "react";
import LogoMark from "@/components/LogoMark";
import Reveal from "@/components/Reveal";
import { baiduUrl, useHashRoute } from "@/hooks/useHashRoute";

const ROLES = [
  {
    name: "签手",
    title: "十指翻飞",
    text: "一人操三根竹签，令影人行走坐卧、厮杀对打，「双手对舞百万兵」全凭指上功夫。",
  },
  {
    name: "唱腔",
    title: "一嗓千古",
    text: "滦州影调婉转、华阴老腔苍凉、碗碗腔缠绵——生旦净丑，常由一人包唱到底。",
  },
  {
    name: "文武场",
    title: "锣鼓齐鸣",
    text: "板胡、唢呐、堂鼓、锣钹齐作，五人一班即可撑起一台金戈铁马的大戏。",
  },
];

/** 全幅视差：幕后乾坤 */
export default function Performance() {
  const bgRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { navigate } = useHashRoute();

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const sec = sectionRef.current;
      const bg = bgRef.current;
      if (sec && bg) {
        const rect = sec.getBoundingClientRect();
        const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
        bg.style.transform = `translate3d(0, ${progress * -60}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section id="performance" ref={sectionRef} className="relative overflow-hidden py-32 sm:py-40">
      {/* 视差背景 */}
      <div ref={bgRef} className="absolute -inset-y-16 inset-x-0 will-change-transform">
        <div className="anim-flicker h-full w-full bg-cover bg-center" style={{ backgroundImage: "url(./images/performance.png)" }} />
      </div>
      <div className="absolute inset-0 bg-[#0d0a08]/58" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0a08] via-transparent to-[#0d0a08]" />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 60% 52% at 50% 40%, rgba(13,10,8,0.5) 0%, transparent 72%)" }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <div className="flex items-center justify-center gap-3">
            <LogoMark size={34} rounded />
            <span className="text-sm tracking-[0.5em] text-[#c8a25e]/90">第肆卷</span>
          </div>
          <h2 className="font-brush gold-text text-glow mt-5 text-4xl tracking-[0.12em] sm:text-5xl lg:text-6xl">
            幕后乾坤
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-loose tracking-[0.08em] text-[#e2cda2]/90 sm:text-base">
            一方白幕唤作「亮子」，一盏油灯照见古今。幕前是帝王将相、才子佳人；
            幕后是五名艺人手忙脚不乱——操纵、唱念、伴奏，合称「五人忙」。
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {ROLES.map((r, i) => (
            <Reveal key={r.name} delay={i * 140}>
              <div className="group h-full rounded-sm border border-[#d4a24e]/30 bg-[#0d0a08]/62 p-7 backdrop-blur-sm transition-all duration-500 hover:border-[#f0c878]/60 hover:bg-[#0d0a08]/80 hover:shadow-[0_0_36px_rgba(240,200,120,0.18)]">
                <div className="flex items-baseline justify-between">
                  <span className="font-brush gold-text text-2xl tracking-[0.2em]">{r.name}</span>
                  <span className="text-xs tracking-[0.3em] text-[#b39a6d]">{r.title}</span>
                </div>
                <div className="mt-3 h-px w-full bg-gradient-to-r from-[#d4a24e]/60 to-transparent" />
                <p className="mt-4 text-sm leading-relaxed text-[#cdbb95]/90">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 深入入口 */}
        <Reveal delay={200}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => navigate("detail/performance")}
              className="rounded-sm border border-[#d4a24e]/55 bg-gradient-to-b from-[#d4a24e]/22 to-[#d4a24e]/5 px-7 py-2.5 text-sm tracking-[0.3em] text-[#f0d9a8] transition-all duration-400 hover:border-[#f0c878] hover:shadow-[0_0_24px_rgba(240,200,120,0.3)]"
            >
              幕后详解 · 深入了解 →
            </button>
            <a
              href={baiduUrl("皮影戏表演")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-[#d4a24e]/30 px-5 py-2.5 text-sm tracking-[0.25em] text-[#c8a25e]/90 transition-all duration-300 hover:border-[#f0c878]/60 hover:text-[#f0c878]"
            >
              百度搜索 ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
