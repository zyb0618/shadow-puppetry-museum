import LogoMark from "@/components/LogoMark";
import Reveal from "@/components/Reveal";
import { DETAILS } from "@/data/details";
import { baiduUrl, useHashRoute } from "@/hooks/useHashRoute";

/** 分网页：条目深入介绍 */
export default function Detail({ slug }: { slug: string }) {
  const { navigate } = useHashRoute();
  const entry = DETAILS[slug];

  if (!entry) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
        <p className="font-brush gold-text text-4xl tracking-[0.2em]">查无此卷</p>
        <button
          onClick={() => navigate("")}
          className="rounded-sm border border-[#d4a24e]/50 px-6 py-2.5 tracking-[0.3em] text-[#f0c878] transition-colors hover:bg-[#d4a24e]/15"
        >
          返回首页
        </button>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen pb-24">
      {/* 顶部大图 */}
      <div className="relative h-[46vh] min-h-[320px] overflow-hidden">
        <img
          src={entry.img}
          alt={entry.title}
          className="anim-ken-burns h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0a08]/70 via-[#0d0a08]/25 to-[#0d0a08]" />
        <button
          onClick={() => navigate("")}
          className="absolute left-5 top-20 z-10 flex items-center gap-2 rounded-sm border border-[#d4a24e]/50 bg-[#0d0a08]/60 px-4 py-2 text-sm tracking-[0.3em] text-[#f0c878] backdrop-blur-sm transition-all hover:bg-[#d4a24e]/20"
        >
          ← 返回长卷
        </button>
        <div className="absolute bottom-8 left-1/2 w-full max-w-4xl -translate-x-1/2 px-6">
          <div className="flex items-end gap-5">
            <span className="shrink-0">
              <LogoMark size={64} rounded />
            </span>
            <div>
              <p className="text-sm tracking-[0.4em] text-[#e6cf9f]/90">{entry.sub}</p>
              <h1 className="font-brush gold-text text-glow mt-1 text-4xl tracking-[0.12em] sm:text-6xl">
                {entry.title}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* 正文 */}
      <div className="paper-grain mx-auto max-w-3xl px-6 pt-14">
        {entry.paragraphs.map((p, i) => (
          <Reveal key={i} delay={i * 100}>
            <p className="mb-8 leading-loose tracking-[0.04em] text-[#d3c09a]/90 first-letter:font-brush first-letter:float-left first-letter:mr-3 first-letter:text-5xl first-letter:leading-none first-letter:text-[#f0c878]">
              {p}
            </p>
          </Reveal>
        ))}

        {/* 百度搜索 */}
        <Reveal delay={150}>
          <div className="corner-frame mt-4 flex flex-col items-center gap-4 rounded-sm border border-[#d4a24e]/30 bg-[#14100a]/85 p-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="font-brush text-xl tracking-[0.2em] text-[#f0d9a8]">意犹未尽？</p>
              <p className="mt-1.5 text-sm tracking-[0.15em] text-[#a68d5f]">
                去百度搜索「{entry.baidu}」，看更多图文与影像
              </p>
            </div>
            <a
              href={baiduUrl(entry.baidu)}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-sm border border-[#d4a24e]/60 bg-gradient-to-b from-[#d4a24e]/25 to-[#d4a24e]/5 px-7 py-3 tracking-[0.3em] text-[#f0d9a8] transition-all duration-400 hover:border-[#f0c878] hover:shadow-[0_0_26px_rgba(240,200,120,0.35)]"
            >
              百度搜索 →
            </a>
          </div>
        </Reveal>

        {/* 相关条目 */}
        <Reveal delay={200}>
          <div className="mt-12 border-t border-[#d4a24e]/20 pt-8">
            <p className="mb-5 text-center text-xs tracking-[0.45em] text-[#8f7a55]">—— 顺 道 一 观 ——</p>
            <div className="flex flex-wrap justify-center gap-3">
              {entry.related.map((r) => {
                const rel = DETAILS[r];
                if (!rel) return null;
                return (
                  <button
                    key={r}
                    onClick={() => navigate(`detail/${r}`)}
                    className="group flex items-center gap-2.5 rounded-sm border border-[#d4a24e]/30 bg-[#14100a]/70 px-5 py-2.5 transition-all duration-400 hover:-translate-y-0.5 hover:border-[#f0c878]/70"
                  >
                    <LogoMark size={28} rounded />
                    <span className="text-sm tracking-[0.2em] text-[#e0cda0] group-hover:text-[#ffe9bd]">
                      {rel.title.split(" · ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
