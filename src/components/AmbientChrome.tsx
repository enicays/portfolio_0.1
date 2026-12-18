"use client";

import { useEffect, useRef } from "react";

export default function AmbientChrome() {
  const progressRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    const activeBgTargets = new Set<Element>();

    const applySectionBackground = () => {
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      if (maxScroll > 0 && scrollTop >= maxScroll - 24) {
        document.body.style.backgroundColor = "#081914";
        return;
      }

      if (activeBgTargets.size > 0) {
        const latest = Array.from(activeBgTargets).pop();
        const targetBg = latest?.getAttribute("data-bg");
        if (targetBg) {
          document.body.style.backgroundColor = targetBg;
        }
      }
    };

    const updateScrollEffects = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${pct})`;
      }

      if (gridRef.current) {
        gridRef.current.style.transform = motionQuery.matches
          ? "none"
          : `translate3d(0, ${Math.round(scrollTop * 0.12)}px, 0)`;
      }

      applySectionBackground();
    };

    const scheduleScrollUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateScrollEffects);
    };

    const bgSections = document.querySelectorAll("section[data-bg], footer[data-bg]");
    const bgObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeBgTargets.add(entry.target);
          } else {
            activeBgTargets.delete(entry.target);
          }
        });
        applySectionBackground();
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: 0 }
    );
    bgSections.forEach((el) => bgObserver.observe(el));

    const revealElements = document.querySelectorAll(".reveal");
    let revealObserver: IntersectionObserver | null = null;

    const applyReveal = () => {
      if (motionQuery.matches) {
        revealElements.forEach((el) => el.classList.add("in-view"));
        revealObserver?.disconnect();
        revealObserver = null;
        return;
      }

      if (!revealObserver) {
        revealObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
                revealObserver?.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12 }
        );
        revealElements.forEach((el) => {
          if (!el.classList.contains("in-view")) {
            revealObserver?.observe(el);
          }
        });
      }
    };

    const handleMotionChange = () => {
      applyReveal();
      updateScrollEffects();
    };

    applyReveal();
    updateScrollEffects();

    window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleScrollUpdate);
      motionQuery.removeEventListener("change", handleMotionChange);
      bgObserver.disconnect();
      revealObserver?.disconnect();
      document.body.style.backgroundColor = "";
    };
  }, []);

  return (
    <>
      <div
        ref={progressRef}
        className="scroll-progress-bar"
        aria-hidden="true"
      />
      <div ref={gridRef} className="bg-grid-layer" aria-hidden="true" />
      <div className="bg-grain-layer" aria-hidden="true" />
    </>
  );
}
