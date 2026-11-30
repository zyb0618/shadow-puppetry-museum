import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import IntroCurtain from "@/components/IntroCurtain";
import Spotlight from "@/components/Spotlight";
import EmberCanvas from "@/components/EmberCanvas";
import CloudDivider from "@/components/CloudDivider";
import Hero from "@/sections/Hero";
import Contents from "@/sections/Contents";
import Intro from "@/sections/Intro";
import VideoShowcase from "@/sections/VideoShowcase";
import History from "@/sections/History";
import Craft from "@/sections/Craft";
import Performance from "@/sections/Performance";
import Roles from "@/sections/Roles";
import Schools from "@/sections/Schools";
import Legacy from "@/sections/Legacy";
import Detail from "@/pages/Detail";
import { useHashRoute } from "@/hooks/useHashRoute";

export default function App() {
  const { route } = useHashRoute();

  // 切换页面时回到顶部
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [route]);

  return (
    <div className="relative min-h-screen bg-[#0d0a08]">
      {route.page === "home" && <IntroCurtain />}
      <Navbar />
      <Spotlight />
      <EmberCanvas />

      {route.page === "detail" ? (
        <Detail slug={route.slug} />
      ) : (
        <main>
          <Hero />
          <Contents />
          <CloudDivider />
          <Intro />
          <VideoShowcase />
          <CloudDivider flip />
          <History />
          <Craft />
          <Performance />
          <Roles />
          <CloudDivider />
          <Schools />
          <Legacy />
        </main>
      )}
    </div>
  );
}
