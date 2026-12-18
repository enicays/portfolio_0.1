"use client";

import { useLanguage } from "@/context/LanguageContext";
import { PROJECT_IDS, ProjectId, PROJECTS_META } from "@/i18n/dictionary";
import ProjectPreview from "@/components/ProjectPreview";

interface SelectedWorkProps {
  onOpenProject: (id: ProjectId, triggerEl: HTMLElement) => void;
}

export default function SelectedWork({ onOpenProject }: SelectedWorkProps) {
  const { t } = useLanguage();

  return (
    <section
      id="work"
      data-bg="#081914"
      className="py-16 md:py-24 border-t border-[rgba(237,241,235,0.06)] relative overflow-x-clip scroll-mt-16"
    >
      <div
        className="glass-wash w-[520px] h-[520px] top-1/3 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-10 md:mb-12 reveal">
          <p className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[#91B8B5] mb-2.5">
            {t.work.eyebrow}
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#EDF1EB] tracking-tight">
            {t.work.title}
          </h2>
          <p className="text-[#9AA9A2] mt-2.5">{t.work.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECT_IDS.map((projectId) => {
            const meta = PROJECTS_META[projectId];
            const copy = t.work.projects[projectId];

            return (
              <article
                key={projectId}
                tabIndex={0}
                role="button"
                aria-label={copy.ariaLabel}
                onClick={(e) => onOpenProject(projectId, e.currentTarget)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenProject(projectId, e.currentTarget);
                  }
                }}
                className="glass-surface work-card p-5 reveal text-left"
              >
                <ProjectPreview
                  url={meta.url}
                  src={meta.screenshots[0]}
                  alt={copy.screenLabels[0]}
                  variant="card"
                  className="mb-5"
                />

                <div className="flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-xl text-[#EDF1EB]">
                    {meta.title}
                  </h3>
                  <p className="text-[15px] text-[#9AA9A2] mt-2 mb-5 leading-relaxed">
                    {copy.cardDesc}
                  </p>
                  <div className="flex items-center justify-between gap-3 flex-wrap mt-auto pt-4 border-t border-[rgba(237,241,235,0.07)]">
                    <div className="flex flex-wrap gap-2">
                      {copy.cardTags.map((tag) => (
                        <span key={tag} className="project-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="view-details-link">
                      <span>{t.work.viewDetails}</span>
                      <span className="arrow-icon" aria-hidden="true">
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
