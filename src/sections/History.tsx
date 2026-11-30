import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { baiduUrl } from "@/hooks/useHashRoute";

const TIMELINE = [
  {
    era: "西汉",
    title: "弄影招魂 · 传说之始",
    text: "相传汉武帝思念李夫人，方士李少翁以棉帛裁成夫人身影，于灯烛帷幕间弄影招魂。这被后世视为皮影戏的滥觞。",
    baidu: "皮影戏的起源",
  },
  {
    era: "唐宋",
    title: "瓦舍勾栏 · 渐成大戏",
    text: "唐代寺院以影人演述经变故事；宋代汴京瓦舍之中，影戏已成热门伎艺，《东京梦华录》记载「影戏丁仪瘦吉等，弄乔影戏」。",
    baidu: "宋代皮影戏",
  },
  {
    era: "元代",
    title: "随军远播 · 走向海外",
    text: "皮影随军队与商旅西传，经波斯、阿拉伯远播至土耳其与欧洲，成为世界戏剧史上一段「光影丝路」。",
    baidu: "皮影戏的海外传播",
  },
  {
    era: "明清",
    title: "流派纷呈 · 鼎盛之时",
    text: "冀东滦州影、陕西碗碗腔、湖南纸影、四川灯影……各地影戏争奇斗艳，村村搭台、户户观灯，蔚为大观。",
    baidu: "明清皮影戏",
  },
  {
    era: "当代",
    title: "非遗新篇 · 薪火相传",
    text: "二〇一一年入选人类非遗代表作名录。老艺人坚守幕布之后，新世代以数字技术让千年光影再焕新生。",
    baidu: "中国皮影戏非物质文化遗产",
  },
];

export default function History() {
  return (
    <section id="history" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading index="贰" title="历史源流" sub="灯 火 千 年 · 影 史 长 河" />

        <div className="relative">
          {/* 中轴灯线 */}
          <div className="absolute left-[19px] top-0 h-full w-px bg-gradient-to-b from-transparent via-[#d4a24e]/50 to-transparent md:left-1/2" aria-hidden />

          <div className="space-y-14">
            {TIMELINE.map((item, i) => {
              const leftSide = i % 2 === 0;
              return (
                <Reveal key={item.era} delay={80}>
                  <div className={`relative flex md:items-center ${leftSide ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    {/* 节点灯 */}
                    <div className="absolute left-[13px] top-1.5 z-10 md:left-1/2 md:-translate-x-1/2" aria-hidden>
                      <span className="block h-3.5 w-3.5 rounded-full border border-[#f0c878] bg-[#b03a2a] shadow-[0_0_14px_rgba(240,200,120,0.8)]" />
                    </div>
                    <div className={`ml-12 md:ml-0 md:w-1/2 ${leftSide ? "md:pr-14 md:text-right" : "md:pl-14"}`}>
                      <div className={`inline-block ${leftSide ? "" : ""}`}>
                        <span className="font-brush gold-text text-2xl tracking-[0.2em]">{item.era}</span>
                        <h3 className="mt-2 text-lg tracking-[0.14em] text-[#ecd8ab]">{item.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#bfa87f]/85">{item.text}</p>
                        <a
                          href={baiduUrl(item.baidu)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`mt-3 inline-flex items-center gap-1.5 rounded-sm border border-[#d4a24e]/25 px-2.5 py-1 text-[11px] tracking-[0.15em] text-[#c8a25e]/80 transition-all duration-300 hover:border-[#f0c878]/60 hover:text-[#f0c878] ${leftSide ? "md:flex-row-reverse" : ""}`}
                        >
                          百度 · 深入了解 ↗
                        </a>
                      </div>
                    </div>
                    <div className="hidden md:block md:w-1/2" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
