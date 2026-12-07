"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));
    const header = document.querySelector<HTMLElement>(".header-row");
    let frame = 0;
    let lastScrollTop = window.scrollY;
    let direction: "up" | "down" | undefined;

    function update() {
      frame = 0;
      const page = document.documentElement;
      const viewportTop = header?.offsetHeight ?? 0;
      const viewportBottom = page.clientHeight;
      const scrollLimit = Math.max(0, page.scrollHeight - viewportBottom);
      const scrollTop = Math.max(0, Math.min(window.scrollY, scrollLimit));
      if (scrollTop !== lastScrollTop) {
        direction = scrollTop > lastScrollTop ? "down" : "up";
        lastScrollTop = scrollTop;
      }

      const exitDistance = Math.min(112, Math.max(0, viewportBottom - viewportTop) * 0.12);
      const topExit = viewportTop + (direction === "down" && scrollTop > 0 ? exitDistance : 0);
      const bottomExit = viewportBottom - (direction === "up" && scrollTop < scrollLimit ? exitDistance : 0);
      const visibility = elements.map((element) => {
        const { top, bottom, height } = element.getBoundingClientRect();
        const visibleHeight = Math.min(bottom, viewportBottom) - Math.max(top, viewportTop);
        const leaving = height === 0 || bottom <= topExit || top >= bottomExit;
        return { leaving, entering: !leaving && visibleHeight >= Math.min(40, height * 0.2) };
      });

      elements.forEach((element, index) => {
        const state = element.dataset.revealState;
        const { entering, leaving } = visibility[index];
        if (entering && state !== "enter") {
          element.dataset.revealState = "enter";
        } else if ((leaving && state === "enter") || !state) {
          element.dataset.revealState = state ? "exit" : "outside";
        }
      });
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    elements.forEach((element) => observer.observe(element));
    if (header) observer.observe(header);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      elements.forEach((element) => delete element.dataset.revealState);
    };
  }, []);

  return null;
}
