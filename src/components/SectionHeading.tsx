import LogoMark from "./LogoMark";
import Reveal from "./Reveal";

interface SectionHeadingProps {
  index: string;
  title: string;
  sub: string;
  align?: "center" | "left";
}

/** 卷首标题：印章 + 卷次 + 描金大字 */
export default function SectionHeading({ index, title, sub, align = "center" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal className={`mb-14 ${centered ? "text-center" : "text-left"}`}>
      <div className={`flex items-center gap-3 ${centered ? "justify-center" : "justify-start"}`}>
        <LogoMark size={34} rounded />
        <span className="tracking-[0.5em] text-[#c8a25e]/90 text-sm">第{index}卷</span>
      </div>
      <h2 className="font-brush gold-text text-glow mt-5 text-4xl sm:text-5xl lg:text-6xl tracking-[0.12em]">
        {title}
      </h2>
      <p className="mt-4 text-[#c9b48c]/80 tracking-[0.3em] text-sm sm:text-base">
        {sub}
      </p>
      <div className={`mt-6 flex items-center gap-2 ${centered ? "justify-center" : "justify-start"}`} aria-hidden>
        <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#d4a24e]/70" />
        <span className="text-[#d4a24e]">❖</span>
        <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#d4a24e]/70" />
      </div>
    </Reveal>
  );
}
