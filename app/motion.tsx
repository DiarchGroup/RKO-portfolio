"use client";

import { useEffect } from "react";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

function countUp(element: HTMLElement) {
  const target = Number(element.dataset.count);
  const { prefix = "", suffix = "" } = element.dataset;
  const start = performance.now();
  const tick = (now: number) => {
    const t = clamp((now - start) / 1600);
    element.textContent = prefix + Math.round(target * (1 - Math.pow(1 - t, 4))) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export default function Motion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    const hero = document.querySelector<HTMLElement>(".hero");
    const pin = document.querySelector<HTMLElement>(".pin");
    const track = document.querySelector<HTMLElement>(".track");
    let dispose = () => {};
    const setup = () => {
      dispose();
      if (preference.matches) return;
      root.classList.add("motion-ready");
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          entry.target.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.15 });
      document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
      let frame = 0;
      const render = () => {
        frame = 0;
        const height = window.innerHeight;
        root.style.setProperty("--page", String(clamp(window.scrollY / (document.body.scrollHeight - height))));
        if (hero) hero.style.setProperty("--hp", String(clamp(window.scrollY / height)));
        if (pin && track) {
          const rect = pin.getBoundingClientRect();
          const progress = clamp(-rect.top / (rect.height - height));
          track.style.transform = `translate3d(${-progress * (track.scrollWidth - window.innerWidth)}px, 0, 0)`;
          pin.style.setProperty("--tp", String(progress));
        }
      };
      const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      render();
      dispose = () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        root.classList.remove("motion-ready");
        track?.style.removeProperty("transform");
      };
    };
    setup();
    preference.addEventListener("change", setup);
    return () => { dispose(); preference.removeEventListener("change", setup); };
  }, []);
  return null;
}
