import { useEffect } from "react";

export default function PageTransitions() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    root.classList.add("page-entered");

    const onPageShow = () => {
      root.classList.remove("page-leaving");
      root.classList.add("page-entered");
    };
    const onClick = (event: MouseEvent) => {
      if (reduced.matches || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as Element | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      event.preventDefault();
      root.classList.remove("page-entered");
      root.classList.add("page-leaving");
      window.setTimeout(() => window.location.assign(url.href), 180);
    };

    window.addEventListener("pageshow", onPageShow);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return (
    <div className="page-transition-veil" aria-hidden="true">
      <span>OxygenAI</span>
    </div>
  );
}
