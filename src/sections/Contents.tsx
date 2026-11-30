import LogoMark from "@/components/LogoMark";
import Reveal from "@/components/Reveal";
import { scrollToId } from "@/hooks/useHashRoute";

const CHAPTERS = [
  { id: "intro", no: "序", name: "开篇", desc: "宋诗引影 · 四数说千年" },
  { id: "video", no: "壹", name: "光影留声", desc: "一方亮子 · 留给你的戏" },
  { id: "history", no: "贰", name: "历史源流", desc: "灯火千年 · 影史长河" },
  { id: "craft", no: "叁", name: "雕镂成影", desc: "八道工序 · 刀尖上的功夫" },
  { id: "performance", no: "肆", name: "幕后乾坤", desc: "一嗓千古 · 十指翻飞" },
  { id: "roles", no: "伍", name: "行当百态", desc: "生旦净丑 · 一皮一性情" },
  { id: "schools", no: "陆", name: "流派纷呈", desc: "一方水土 · 一派光影" },
  { id: "legacy", no: "柒", name: "薪火相传", desc: "灯不灭 · 影不散" },
];

/** 卷目 —— 全书目录页 */
export default function Contents() {
  return (
    <section id="contents" className="paper-grain relative py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal className="mb-12 text-center">
          <div className="flex items-center justify-center gap-3">
            <LogoMark size={34} rounded />
            <span className="text-sm tracking-[0.5em] text-[#c8a25e]/90">全书卷目</span>
          </div>
          <h2 className="font-brush gold-text text-glow mt-5 text-4xl tracking-[0.2em] sm:text-5xl">
            卷 目
          </h2>
          <div className="mt-6 flex items-center justify-center gap-2" aria-hidden>
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#d4a24e]/70" />
            <span className="text-[#d4a24e]">❖</span>
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#d4a24e]/70" />
          </div>
        </Reveal>

        <div className="corner-frame rounded-sm border border-[#d4a24e]/25 bg-[#14100a]/70 backdrop-blur-sm">
          {CHAPTERS.map((c, i) => (
            <Reveal key={c.id} delay={i * 70}>
              <button
                onClick={() => scrollToId(c.id)}
                className={`group flex w-full items-center gap-5 px-6 py-5 text-left transition-all duration-400 hover:bg-[#d4a24e]/10 sm:gap-7 sm:px-9 ${
                  i > 0 ? "border-t border-[#d4a24e]/15" : ""
                }`}
              >
                {/* 卷次编号 */}
                <span
                  className={`font-brush w-12 shrink-0 text-center text-4xl leading-none transition-all duration-400 group-hover:scale-110 sm:text-5xl ${
                    c.no === "序"
                      ? "text-[#d4503a]"
                      : "gold-text"
                  }`}
                >
                  {c.no}
                </span>
                {/* 章节名与简介 */}
                <span className="min-w-0 flex-1">
                  <span className="block text-lg tracking-[0.28em] text-[#f0d9a8] transition-colors duration-300 group-hover:text-[#ffe9bd] sm:text-xl">
                    {c.name}
                  </span>
                  <span className="mt-1 block truncate text-xs tracking-[0.25em] text-[#a68d5f]/90 sm:text-sm">
                    {c.desc}
                  </span>
                </span>
                {/* 箭头 */}
                <span className="shrink-0 text-[#c8a25e]/60 transition-all duration-400 group-hover:translate-x-1.5 group-hover:text-[#f0c878]" aria-hidden>
                  →
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-8 text-center">
          <p className="text-xs tracking-[0.35em] text-[#8f7a55]">
            点 卷 即 达 · 亦 可 徐 徐 下 翻
          </p>
        </Reveal>
      </div>
    </section>
  );
}
