import LogoMark from "@/components/LogoMark";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { baiduUrl, useHashRoute } from "@/hooks/useHashRoute";

const STEPS = [
  { no: "一", name: "选皮", desc: "择取柔韧透光的牛皮驴皮，薄厚匀净者方为上料" },
  { no: "二", name: "制皮", desc: "浸泡刮薄、阴干定型，使皮料净亮如纸" },
  { no: "三", name: "画稿", desc: "世代相传的样谱描样，人物神态自此而生" },
  { no: "四", name: "过稿", desc: "钢针走线将图稿过于皮面，毫厘不爽" },
  { no: "五", name: "镂刻", desc: "十余种刻刀推拉凿剔，镂空出万千纹样" },
  { no: "六", name: "敷彩", desc: "以红绿黄黑白五色渲染，正反两面皆敷色" },
  { no: "七", name: "熨平", desc: "热熨脱水发汗，令色彩吃进皮质、平展定型" },
  { no: "八", name: "缀结", desc: "线缀关节、竹签作签，一具影人方能起舞" },
];

export default function Craft() {
  const { navigate } = useHashRoute();
  return (
    <section id="craft" className="paper-grain relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="叁" title="雕镂成影" sub="八 道 工 序 · 刀 尖 上 的 功 夫" />

        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          {/* 工艺图 */}
          <Reveal className="lg:sticky lg:top-24">
            <div
              onClick={() => navigate("detail/craft")}
              className="corner-frame group relative cursor-pointer overflow-hidden rounded-sm"
            >
              <img
                src="./images/craft.png"
                alt="匠人雕刻皮影"
                className="aspect-[3/2] w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a08]/85 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-5 right-5 text-sm leading-relaxed tracking-[0.12em] text-[#e8d5ac]/90">
                「刀口不见刀，线线见功夫」——镂刻讲究万字、鱼鳞、雪花、松针等十一种刀法纹样
              </p>
              <span className="absolute right-4 top-4 rounded-sm border border-[#d4a24e]/45 bg-[#0d0a08]/60 px-3 py-1 text-xs tracking-[0.2em] text-[#f0c878] opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
                工艺详解 →
              </span>
            </div>
            <div className="mt-4 flex justify-end">
              <a
                href={baiduUrl("皮影制作工艺")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm border border-[#d4a24e]/25 px-3 py-1.5 text-xs tracking-[0.15em] text-[#c8a25e]/80 transition-all duration-300 hover:border-[#f0c878]/60 hover:text-[#f0c878]"
              >
                百度搜索「皮影制作工艺」↗
              </a>
            </div>
          </Reveal>

          {/* 八道工序 */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {STEPS.map((s, i) => (
              <Reveal key={s.no} delay={i * 70}>
                <div className="process-cell flex h-full items-start gap-4 rounded-sm border border-[#d4a24e]/20 bg-[#14100a]/80 p-5">
                  <span className="mt-0.5 shrink-0">
                    <LogoMark size={34} rounded />
                  </span>
                  <div>
                    <h3 className="font-brush text-lg tracking-[0.25em] text-[#f0d9a8]">{s.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#bfa87f]/85">{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
