import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { baiduUrl, useHashRoute } from "@/hooks/useHashRoute";

const MARQUEE = [
  "唐山皮影", "陕西华县皮影", "湖北沔阳皮影", "湖南纸影", "四川灯影",
  "北京皮影", "东北皮影", "广东陆丰皮影", "山西孝义皮影", "青海灯影",
];

const SCHOOLS = [
  { slug: "tangshan", name: "唐山皮影", region: "冀东 · 滦州", text: "又称「滦州影」，唱腔婉转清丽，影人小巧玲珑，雕工以「刀刀见线」著称。" },
  { slug: "shaanxi", name: "陕西皮影", region: "关中 · 华县", text: "造型古拙大气，配以碗碗腔、华阴老腔，黄土地上的声腔苍凉激越。" },
  { slug: "hubei", name: "湖北皮影", region: "江汉 · 沔阳", text: "影人高大、近乎真人比例，脸谱自成「门神谱系」，风格粗犷豪放。" },
  { slug: "sichuan", name: "四川皮影", region: "成都 · 川北", text: "受川剧滋养，脸谱繁复华丽，雕镂细密如锦，有「灯影儿」之昵称。" },
];

export default function Schools() {
  const { navigate } = useHashRoute();
  return (
    <section id="schools" className="paper-grain relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="陆" title="流派纷呈" sub="一 方 水 土 · 一 派 光 影" />
      </div>

      {/* 流派走马灯 */}
      <Reveal className="border-y border-[#d4a24e]/25 bg-[#14100a]/70 py-5">
        <div className="overflow-hidden">
          <div className="marquee-track">
            {[...MARQUEE, ...MARQUEE].map((name, i) => (
              <span key={i} className="flex shrink-0 items-center">
                <span className="px-7 font-brush text-xl tracking-[0.25em] text-[#e2cda2]/90">{name}</span>
                <span className="text-[#d4a24e]/70">❖</span>
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mx-auto mt-14 grid max-w-6xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {SCHOOLS.map((s, i) => (
          <Reveal key={s.name} delay={i * 120}>
            <div
              onClick={() => navigate(`detail/${s.slug}`)}
              className="process-cell group flex h-full cursor-pointer flex-col rounded-sm border border-[#d4a24e]/20 bg-[#14100a]/80 p-6"
            >
              <p className="text-xs tracking-[0.3em] text-[#b39a6d]">{s.region}</p>
              <h3 className="font-brush mt-2.5 text-xl tracking-[0.18em] text-[#f0d9a8]">{s.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#bfa87f]/85">{s.text}</p>
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs tracking-[0.2em] text-[#f0c878]/85 transition-all duration-300 group-hover:translate-x-1">
                  深入了解 <span aria-hidden>→</span>
                </span>
                <a
                  href={baiduUrl(s.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="rounded-sm border border-[#d4a24e]/25 px-2.5 py-1 text-[11px] tracking-[0.15em] text-[#c8a25e]/80 transition-all duration-300 hover:border-[#f0c878]/60 hover:text-[#f0c878]"
                >
                  百度搜索 ↗
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
