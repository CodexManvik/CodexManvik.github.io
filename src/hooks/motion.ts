import { useEffect } from "react";

export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const canHover = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;

/** Fades elements marked .rv in as they scroll into view. Content stays visible until this has run. */
export function useReveal(dep: string) {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(".rv")];
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.setAttribute("data-on", ""));
      return;
    }
    document.documentElement.classList.add("rv-ready");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-on", ""); /* attribute, not class: React rewrites className on re-render and would wipe it */
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

/** Changes the page colour as each themed section takes over the screen. */
export function useSectionTheme(dep: string) {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[data-theme]");
    if (!("IntersectionObserver" in window) || !sections.length) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) document.body.dataset.theme = (e.target as HTMLElement).dataset.theme;
        }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      document.body.dataset.theme = "night";
    };
  }, [dep]);
}
