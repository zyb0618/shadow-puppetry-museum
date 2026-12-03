import LogoMark from "@/components/LogoMark";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function Legacy() {
  return (
    <section id="legacy" className="relative overflow-hidden py-24 sm:py-32">
      {/* 底部暖光 */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px]"
        style={{ background: "radial-gradient(ellipse 70% 100% at 50% 115%, rgba(255,170,80,0.16), transparent 70%)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <SectionHeading index="柒" title="薪火相传" sub="灯 不 灭 · 影 不 散" />

        <Reveal>
          <p className="leading-loose tracking-[0.06em] text-[#d8c49c]/90">
            幕布会旧，皮影会老，但只要那盏灯还亮着，
            千年的故事就有人讲、有人听、有人接得住。
            从乡间戏台到世界舞台，从老艺人的指尖到数字时代的屏幕——
            光影的传奇，仍在继续。
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-12 inline-block">
            <div className="corner-frame rounded-sm border border-[#d4a24e]/35 bg-[#14100a]/85 px-10 py-8">
              <p className="font-brush gold-text text-glow text-2xl leading-relaxed tracking-[0.2em] sm:text-3xl">
                一口道尽千古事
                <br />
                双手对舞百万兵
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* 页脚 */}
      <footer className="relative mt-24 border-t border-[#d4a24e]/20">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-center">
          <div className="flex items-center gap-3">
            <LogoMark size={40} rounded />
            <span className="font-brush gold-text text-xl tracking-[0.35em]">光影千年</span>
          </div>
          <p className="text-xs leading-relaxed tracking-[0.25em] text-[#8f7a55]">
            致敬幕布之后的每一位守艺人
          </p>
          <p className="text-[10px] tracking-[0.2em] text-[#6b5a3d]/90">
            本页影像均由人工智能绘制 · 仅作文化展示之用
          </p>
          <p className="text-xs tracking-[0.18em] text-[#a68d5f]/90">
            主创：赵艺博（南传 · 澳科大） ·{" "}
            <a
              href="https://github.com/zyb0618"
              target="_blank"
              rel="me noopener noreferrer"
              className="underline decoration-[#d4a24e]/50 underline-offset-4 hover:text-[#f0c878]"
            >
              GitHub @zyb0618
            </a>{" "}
            ·{" "}
            <a
              href="https://zyb0618.github.io/zuopinji/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#d4a24e]/50 underline-offset-4 hover:text-[#f0c878]"
            >
              个人简历与作品集
            </a>
          </p>
        </div>
      </footer>
    </section>
  );
}
