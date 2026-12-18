"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectId, PROJECTS_META } from "@/i18n/dictionary";
import ProjectPreview from "@/components/ProjectPreview";

interface ProjectModalProps {
  projectId: ProjectId | null;
  onClose: () => void;
  onRequestSimilar: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({
  projectId,
  onClose,
  onRequestSimilar,
}: ProjectModalProps) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setActiveIndex(0);
  }, [projectId]);

  useEffect(() => {
    if (!projectId) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [projectId, onClose]);

  if (!projectId) return null;

  const meta = PROJECTS_META[projectId];
  const copy = t.work.projects[projectId];
  const safeIndex = activeIndex < meta.screenshots.length ? activeIndex : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(4,12,10,0.78)] backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="projectModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="glass-surface w-full max-w-2xl p-6 sm:p-7 relative my-auto"
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="font-mono-meta text-xs uppercase tracking-wider text-[#9AA9A2]">
              {copy.category}
            </p>
            <h3
              id="projectModalTitle"
              className="font-display font-bold text-2xl text-[#EDF1EB] mt-1"
            >
              {meta.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-[rgba(237,241,235,0.14)] text-[#EDF1EB] hover:bg-[rgba(237,241,235,0.08)] shrink-0"
            aria-label={t.a11y.closeModalAria}
          >
            ×
          </button>
        </div>

        <ProjectPreview
          url={meta.url}
          src={meta.screenshots[safeIndex]}
          alt={copy.screenLabels[safeIndex]}
          variant="modal"
          className="mb-3"
        />

        {meta.screenshots.length > 1 && (
          <div
            className="flex flex-wrap items-center gap-2 mb-4"
            role="group"
            aria-label={t.a11y.projectScreensAria}
          >
            {meta.screenshots.map((src, idx) => (
              <button
                key={src}
                type="button"
                aria-pressed={idx === safeIndex}
                aria-label={copy.screenLabels[idx]}
                onClick={() => setActiveIndex(idx)}
                className={`relative w-20 h-12 min-w-[44px] min-h-[44px] rounded-md overflow-hidden bg-[#0B211B] border transition-colors ${
                  idx === safeIndex
                    ? "border-[#91B8B5] ring-1 ring-[#91B8B5]"
                    : "border-[rgba(237,241,235,0.14)] hover:border-[rgba(237,241,235,0.35)]"
                }`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  unoptimized
                  sizes="80px"
                  className="object-cover object-top"
                />
              </button>
            ))}
          </div>
        )}

        <p className="font-mono-meta text-xs text-[#EDF1EB] mb-1">
          {copy.screenLabels[safeIndex]}
        </p>
        <p className="font-mono-meta text-xs text-[#9AA9A2] mb-1">
          {meta.stack}
        </p>
        <p className="text-xs text-[#9AA9A2] mb-4">{copy.highlight}</p>

        <p className="text-sm text-[#9AA9A2] leading-relaxed mb-5">
          {copy.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {copy.modalTags.map((tag) => (
            <span key={tag} className="project-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onRequestSimilar}
            className="btn-decision flex-1"
          >
            {t.work.modalCta}
          </button>
          <button type="button" onClick={onClose} className="btn-outline">
            {t.work.modalClose}
          </button>
        </div>
      </div>
    </div>
  );
}
