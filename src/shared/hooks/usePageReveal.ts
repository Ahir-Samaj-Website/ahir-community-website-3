import { type DependencyList, useEffect, useRef } from "react";

export function usePageReveal(dependencies: DependencyList = []) {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const elements = Array.from(
      page.querySelectorAll<HTMLElement>("section, article"),
    );
    if (reduceMotion) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    page.classList.add("page-motion-ready");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -45px" },
    );
    elements.forEach((element, index) => {
      element.classList.add("page-reveal");
      element.style.setProperty(
        "--page-delay",
        `${Math.min(index % 4, 3) * 70}ms`,
      );
      observer.observe(element);
    });
    return () => observer.disconnect();
    // The caller supplies only state that changes the rendered collection.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return pageRef;
}
