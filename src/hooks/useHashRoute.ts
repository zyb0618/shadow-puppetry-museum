import { useCallback, useEffect, useState } from "react";

export type Route = { page: "home" } | { page: "detail"; slug: string };

function parse(): Route {
  const h = window.location.hash.replace(/^#\/?/, "");
  if (h.startsWith("detail/")) return { page: "detail", slug: h.slice(7) };
  return { page: "home" };
}

/** 基于 location.hash 的轻量路由（静态托管友好，子页无需服务器重写） */
export function useHashRoute() {
  const [route, setRoute] = useState<Route>(parse);

  useEffect(() => {
    const on = () => setRoute(parse());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  const navigate = useCallback((to: string) => {
    window.location.hash = to ? `/${to}` : "/";
  }, []);

  return { route, navigate };
}

/** 页内平滑滚动到指定板块 */
export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** 百度搜索直达链接 */
export const baiduUrl = (q: string) =>
  `https://www.baidu.com/s?wd=${encodeURIComponent(q)}`;
