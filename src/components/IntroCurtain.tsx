import { useEffect, useState } from "react";

/**
 * 开屏幕布：
 * 真实红丝绒大幕合拢 → 朱印落下 → 「光影千年」金粉浮现 → 大幕向左右徐徐拉开，
 * 露出戏台首屏。仅首次加载播放一次。
 */
export default function IntroCurtain() {
  const [phase, setPhase] = useState<"show" | "lift" | "gone">("show");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("lift"), 2900);
    const t2 = setTimeout(() => setPhase("gone"), 4900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "gone") return null;
  const lifting = phase === "lift";

  const curtainPanel = (side: "left" | "right") => (
    <div
      className={`absolute inset-y-0 ${side === "left" ? "left-0" : "right-0"} w-1/2 overflow-hidden`}
      style={{
        transform: lifting
          ? `translateX(${side === "left" ? "-102%" : "102%"})`
          : "translateX(0)",
        transition: "transform 1.85s cubic-bezier(0.7, 0, 0.2, 1)",
      }}
    >
      <img
        src={side === "left" ? "./images/curtain-left.jpg" : "./images/curtain-right.jpg"}
        alt=""
        draggable={false}
        className={`absolute inset-y-0 h-full w-[200%] max-w-none object-cover ${
          side === "left" ? "left-0" : "right-0"
        }`}
        style={{
          filter: "brightness(0.82) saturate(1.05)",
          objectPosition: side === "left" ? "left center" : "right center",
        }}
      />
      {/* 幕布内侧的金色收边光 */}
      <div
        className="absolute inset-y-0 w-16"
        style={{
          [side === "left" ? "right" : "left"]: 0,
          background:
            side === "left"
              ? "linear-gradient(90deg, transparent, rgba(255,205,110,0.22))"
              : "linear-gradient(270deg, transparent, rgba(255,205,110,0.22))",
        }}
      />
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-[90] overflow-hidden bg-[#070504]"
      style={{
        pointerEvents: lifting ? "none" : "auto",
        opacity: lifting ? 0 : 1,
        transition: "opacity 0.9s ease 1.15s",
      }}
      aria-hidden
    >
      {curtainPanel("left")}
      {curtainPanel("right")}

      {/* 中央揭幕内容 */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{
          opacity: lifting ? 0 : 1,
          transform: lifting ? "scale(0.97)" : "scale(1)",
          transition: "opacity 0.55s ease, transform 0.55s ease",
        }}
      >
        <img
          src="./images/logo-a.png"
          alt=""
          className="anim-rise h-20 w-20 object-contain drop-shadow-[0_0_22px_rgba(240,200,120,0.5)]"
          style={{ animationDelay: "0.4s" }}
        />
        <div className="mt-9 flex items-baseline">
          {["光", "影", "千", "年"].map((c, i) => (
            <span
              key={i}
              className="font-brush gold-text text-glow text-6xl sm:text-7xl"
              style={{
                animation: "rise-in 0.8s cubic-bezier(0.22,1,0.36,1) both",
                animationDelay: `${1.15 + i * 0.16}s`,
              }}
            >
              {c}
            </span>
          ))}
        </div>
        <p
          className="anim-rise mt-7 text-xs tracking-[0.6em] text-[#e8cf9e] sm:text-sm"
          style={{ animationDelay: "2s", textShadow: "0 2px 12px rgba(0,0,0,0.7)" }}
        >
          大幕徐启 · 好戏开锣
        </p>
      </div>
    </div>
  );
}
