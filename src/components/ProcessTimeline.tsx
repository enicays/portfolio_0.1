"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function ProcessTimeline() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const updateTimeline = () => {
      rafId = 0;
      if (!sectionRef.current || !fillRef.current) return;

      if (motionQuery.matches) {
        fillRef.current.style.transform = "scaleX(1)";
        return;
      }

      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (vh * 0.78 - rect.top) / (rect.height * 0.75))
      );
      fillRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateTimeline);
    };

    updateTimeline();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    motionQuery.addEventListener("change", updateTimeline);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      motionQuery.removeEventListener("change", updateTimeline);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      data-bg="#091C16"
      className="py-16 md:py-28 border-t border-[rgba(237,241,235,0.06)] scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-12 reveal">
          <p className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[#9AA9A2] mb-2.5">
            {t.process.eyebrow}
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#EDF1EB] tracking-tight">
            {t.process.title}
          </h2>
        </div>

        <div className="timeline-track hidden md:block" aria-hidden="true">
          <div ref={fillRef} className="timeline-fill" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {t.process.steps.map((step) => (
            <div key={step.num} className="reveal">
              <div className="font-mono-meta text-sm text-[#9AA9A2] mb-2">
                {step.num}
              </div>
              <h3 className="font-display font-bold text-xl text-[#EDF1EB]">
                {step.title}
              </h3>
              <p className="text-sm text-[#9AA9A2] mt-2 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
