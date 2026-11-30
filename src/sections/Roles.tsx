import LogoMark from "@/components/LogoMark";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { baiduUrl, useHashRoute } from "@/hooks/useHashRoute";

const ROLES = [
  {
    img: "./images/role-dan.png",
    slug: "dan",
    name: "旦",
    sub: "眉眼盈盈 · 水袖流云",
    text: "凤冠珠翠、云鬓花颜。旦角讲究「柳叶眉、杏核眼、樱桃小口一点点」，一颦一笑皆由签上送来。",
    tags: ["正旦", "花旦", "武旦"],
    baidu: "皮影戏旦角",
  },
  {
    img: "./images/role-warrior.png",
    slug: "wu",
    name: "武",
    sub: "靠旗猎猎 · 金戈铁马",
    text: "背扎靠旗、手执刀枪。武戏最见签手功力——翻打腾跃、人仰马翻，全在十指腾挪之间。",
    tags: ["长靠", "短打", "马上"],
    baidu: "皮影戏武戏",
  },
  {
    img: "./images/role-jing.png",
    slug: "jing",
    name: "净",
    sub: "脸谱斑斓 · 忠奸分明",
    text: "红忠、黑直、白奸、金神。净角头茬雕工最繁，翎子、盔头、髯口，一身上下半斤繁复。",
    tags: ["铜锤", "架子", "神怪"],
    baidu: "皮影戏脸谱",
  },
];

export default function Roles() {
  const { navigate } = useHashRoute();
  return (
    <section id="roles" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="伍" title="行当百态" sub="生 旦 净 丑 · 一 皮 一 性 情" />

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map((r, i) => (
            <Reveal key={r.name} delay={i * 150}>
              <article
                onClick={() => navigate(`detail/${r.slug}`)}
                className="role-card corner-frame group cursor-pointer overflow-hidden rounded-sm bg-[#14100a] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(212,162,78,0.16)]"
              >
                <div className="relative overflow-hidden">
                  <img src={r.img} alt={`皮影${r.name}角`} loading="lazy" decoding="async" className="role-img aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14100a] via-transparent to-transparent" />
                  <span className="absolute right-4 top-4">
                    <LogoMark size={40} rounded />
                  </span>
                  <span className="absolute bottom-3 left-5 text-xs tracking-[0.3em] text-[#f0c878]/0 transition-all duration-500 group-hover:text-[#f0c878]/95">
                    深入了解 →
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-brush text-xl tracking-[0.2em] text-[#f0d9a8]">{r.sub}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#bfa87f]/90">{r.text}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {r.tags.map((t) => (
                      <span key={t} className="rounded-sm border border-[#d4a24e]/30 px-2.5 py-0.5 text-xs tracking-[0.2em] text-[#c8a25e]">
                        {t}
                      </span>
                    ))}
                    <a
                      href={baiduUrl(r.baidu)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="ml-auto rounded-sm border border-[#d4a24e]/25 px-2.5 py-0.5 text-[11px] tracking-[0.15em] text-[#c8a25e]/80 transition-all duration-300 hover:border-[#f0c878]/60 hover:text-[#f0c878]"
                    >
                      百度搜索 ↗
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
