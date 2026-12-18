"use client";

import { useCallback, useRef, useState } from "react";
import AmbientChrome from "@/components/AmbientChrome";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import ProcessTimeline from "@/components/ProcessTimeline";
import ProjectModal from "@/components/ProjectModal";
import SelectedWork from "@/components/SelectedWork";
import {
  BudgetValue,
  ProjectId,
  ProjectTypeId,
  TIER_TO_PROJECT_TYPE,
  TierId,
} from "@/i18n/dictionary";

export default function PortfolioClient() {
  const [projectType, setProjectType] = useState<ProjectTypeId>("showcase");
  const [budget, setBudget] = useState<BudgetValue>("unsure");
  const [selectedTier, setSelectedTier] = useState<TierId | null>(null);
  const [handoffSeq, setHandoffSeq] = useState(0);
  const [activeProjectId, setActiveProjectId] = useState<ProjectId | null>(null);

  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const handleSelectTier = useCallback((tier: TierId) => {
    setSelectedTier(tier);
    setProjectType(TIER_TO_PROJECT_TYPE[tier]);
    setBudget(tier);
    setHandoffSeq((prev) => prev + 1);
  }, []);

  const handleDismissTier = useCallback(() => {
    setSelectedTier(null);
  }, []);

  const handleOpenProject = useCallback(
    (id: ProjectId, triggerEl: HTMLElement) => {
      lastTriggerRef.current = triggerEl;
      setActiveProjectId(id);
    },
    []
  );

  const handleCloseProject = useCallback(() => {
    setActiveProjectId(null);
    const trigger = lastTriggerRef.current;
    window.requestAnimationFrame(() => {
      trigger?.focus();
    });
  }, []);

  const handleRequestSimilar = useCallback(() => {
    setActiveProjectId(null);
    window.requestAnimationFrame(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      document.getElementById("quote")?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "center",
      });
    });
  }, []);

  return (
    <>
      <AmbientChrome />

      <div className="site-shell">
        <Header />

        <main>
          <Hero
            projectType={projectType}
            onProjectTypeChange={setProjectType}
            budget={budget}
            onBudgetChange={setBudget}
            selectedTier={selectedTier}
            onDismissTier={handleDismissTier}
            handoffSeq={handoffSeq}
          />
          <SelectedWork onOpenProject={handleOpenProject} />
          <Pricing onSelectTier={handleSelectTier} />
          <ProcessTimeline />
        </main>

        <Footer />
      </div>

      <ProjectModal
        projectId={activeProjectId}
        onClose={handleCloseProject}
        onRequestSimilar={handleRequestSimilar}
      />
    </>
  );
}
