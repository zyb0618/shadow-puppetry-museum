import Reveal from "@/components/Reveal";
import { baiduUrl } from "@/hooks/useHashRoute";

const STATS = [
  { num: "两千余", unit: "年", label: "薪火相传" },
  { num: "二〇一一", unit: "年", label: "入选人类非遗" },
  { num: "八", unit: "道", label: "核心工序" },
  { num: "五", unit: "人", label: "一台大戏" },
];

export default function Intro() {
  return (
    <section id="intro" className="paper-grain relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="font-brush text-2xl leading-relaxed tracking-[0.14em] text-[#e8d5ac] sm:text-3xl sm:leading-relaxed">
            「 三尺生绡作戏台，全凭十指逞诙谐。
            <br />
            有时明月灯窗下，一笑还从掌握来。 」
          </p>
          <p className="mt-5 text-sm tracking-[0.3em] text-[#a68d5f]">—— 宋 · 释惠明 《手影戏》</p>
        </Reveal>

        <Reveal delay={150}>
          <p className="mx-auto mt-10 max-w-2xl leading-loose text-[#c4b088]/85">
            皮影戏，旧称「影子戏」「灯影戏」，是以兽皮镂刻人物、借灯光投影于白幕表演的古老戏剧。
            它融绘画、雕刻、文学、音乐、表演于一身，被誉为「电影的鼻祖」「最早的动画」。
            二〇一一年，中国皮影戏入选联合国教科文组织人类非物质文化遗产代表作名录。
          </p>
          <a
            href={baiduUrl("中国皮影戏")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 rounded-sm border border-[#d4a24e]/25 px-3 py-1.5 text-xs tracking-[0.15em] text-[#c8a25e]/80 transition-all duration-300 hover:border-[#f0c878]/60 hover:text-[#f0c878]"
          >
            百度搜索「中国皮影戏」↗
          </a>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-sm bg-[#d4a24e]/20 frame-double sm:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 120}>
              <div className="bg-[#14100a] px-4 py-8">
                <div className="font-brush gold-text text-3xl sm:text-4xl">
                  {s.num}
                  <span className="ml-1 text-lg">{s.unit}</span>
                </div>
                <div className="mt-2.5 text-xs tracking-[0.35em] text-[#b39a6d]">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
