import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

/**
 * 预留视频位：
 * 把你的视频文件重命名为 my-video.mp4，放入项目的 public/videos/ 文件夹，
 * 这里就会自动放映。
 */
const VIDEO_SRC = "./videos/my-video.mp4";

export default function VideoShowcase() {
  const [ready, setReady] = useState(false);
  const [exists, setExists] = useState(false);

  useEffect(() => {
    fetch(VIDEO_SRC, { method: "HEAD" })
      .then((r) => setExists(r.ok))
      .catch(() => setExists(false))
      .finally(() => setReady(true));
  }, []);

  return (
    <section id="video" className="paper-grain relative py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading index="壹" title="光影留声" sub="一 方 亮 子 · 留 给 你 的 戏" />

        <Reveal>
          <div className="corner-frame overflow-hidden rounded-sm bg-[#0d0a08]">
            {ready && exists ? (
              <video
                controls
                playsInline
                preload="metadata"
                poster="./images/performance.png"
                className="aspect-video w-full bg-black"
              >
                <source src={VIDEO_SRC} type="video/mp4" />
                您的浏览器不支持视频播放。
              </video>
            ) : (
              /* 虚位以待 —— 待放映 */
              <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden">
                <div
                  className="anim-flicker absolute inset-0 bg-cover bg-center opacity-15"
                  style={{ backgroundImage: "url(./images/performance.png)" }}
                />
                <div className="absolute inset-0 bg-[#0d0a08]/55" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0d0a08]/70 via-transparent to-[#0d0a08]/70" />
                <div className="relative z-10 px-6 text-center">
                  <span className="anim-float inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#d4a24e]/50 bg-[#0d0a08]/60">
                    <span className="ml-1 inline-block h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-[#f0c878]" />
                  </span>
                  <p className="font-brush gold-text mt-6 text-2xl tracking-[0.25em] sm:text-3xl">
                    虚位以待
                  </p>
                  <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed tracking-[0.1em] text-[#c4b088]/90">
                    把你的视频重命名为
                    <span className="mx-1.5 rounded-sm border border-[#d4a24e]/40 bg-[#14100a] px-2 py-0.5 font-mono text-[#f0c878]">
                      my-video.mp4
                    </span>
                    ，放入项目的
                    <span className="mx-1.5 rounded-sm border border-[#d4a24e]/40 bg-[#14100a] px-2 py-0.5 font-mono text-[#f0c878]">
                      public/videos/
                    </span>
                    文件夹，这方亮子便为你开演。
                  </p>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
