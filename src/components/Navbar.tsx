import { useEffect, useState } from "react";
import { scrollToId, useHashRoute } from "@/hooks/useHashRoute";

const NAV = [
  { id: "contents", no: "目", label: "卷目" },
  { id: "intro", no: "序", label: "开篇" },
  { id: "video", no: "壹", label: "留声" },
  { id: "history", no: "贰", label: "历史" },
  { id: "craft", no: "叁", label: "工艺" },
  { id: "performance", no: "肆", label: "幕后" },
  { id: "roles", no: "伍", label: "行当" },
  { id: "schools", no: "陆", label: "流派" },
  { id: "legacy", no: "柒", label: "传承" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("");
  const { route, navigate } = useHashRoute();
  const onHome = route.page === "home";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 阅读位置指示（滚动到哪一卷，哪一卷亮）
  useEffect(() => {
    if (!onHome) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [onHome]);

  const goSection = (id: string) => {
    if (onHome) {
      scrollToId(id);
    } else {
      navigate("");
      // 等首页渲染后再滚动
      setTimeout(() => scrollToId(id), 120);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || !onHome
          ? "bg-[#0d0a08]/85 backdrop-blur-md shadow-[0_1px_0_rgba(212,162,78,0.25)]"
          : ""
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <button onClick={() => goSection("top")} className="flex shrink-0 items-center gap-2.5">
          <img src="./images/logo-a.png" alt="光影千年" className="h-9 w-9 object-contain drop-shadow-[0_0_8px_rgba(240,200,120,0.35)]" />
          <span className="font-brush gold-text text-xl tracking-[0.25em]">光影千年</span>
        </button>

        {/* 一行卷目 / 详情页返回 */}
        {onHome ? (
          <ul className="hidden items-center lg:flex">
            {NAV.map((n, i) => (
              <li key={n.id} className="flex items-center">
                {i > 0 && <span className="mx-1 text-[10px] text-[#d4a24e]/35" aria-hidden>·</span>}
                <button
                  onClick={() => goSection(n.id)}
                  className={`group flex items-baseline gap-1.5 px-2.5 py-1.5 transition-colors duration-300 ${
                    current === n.id ? "text-[#f0c878]" : "text-[#d9c49a]/75 hover:text-[#f0c878]"
                  }`}
                >
                  <span
                    className={`text-[10px] tracking-widest transition-colors ${
                      current === n.id ? "text-[#d4503a]" : "text-[#a68d5f]/80 group-hover:text-[#d4503a]"
                    }`}
                  >
                    {n.no}
                  </span>
                  <span className="text-sm tracking-[0.22em]">{n.label}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <button
            onClick={() => navigate("")}
            className="rounded-sm border border-[#d4a24e]/50 px-4 py-1.5 text-sm tracking-[0.3em] text-[#f0c878] transition-all hover:bg-[#d4a24e]/15"
          >
            ← 返回长卷
          </button>
        )}
      </nav>
    </header>
  );
}
