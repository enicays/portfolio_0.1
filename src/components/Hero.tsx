"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { BudgetValue, ProjectTypeId, TierId } from "@/i18n/dictionary";
import { buildWhatsAppUrl, EMAIL, TECH_STACK } from "@/lib/site";
import QuoteWizard from "@/components/QuoteWizard";

interface HeroProps {
  projectType: ProjectTypeId;
  onProjectTypeChange: (value: ProjectTypeId) => void;
  budget: BudgetValue;
  onBudgetChange: (value: BudgetValue) => void;
  selectedTier: TierId | null;
  onDismissTier: () => void;
  handoffSeq: number;
}

interface HeroTrustProps {
  className: string;
  copied: boolean;
  onCopyEmail: () => void;
}

function HeroTrust({ className, copied, onCopyEmail }: HeroTrustProps) {
  const { t } = useLanguage();

  return (
    <div className={className}>
      {/* 3 Borderless Inline KPIs */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 border-y border-[rgba(237,241,235,0.09)] py-4 sm:py-5">
        {t.hero.kpis.map((kpi, idx) => (
          <div
            key={kpi.label}
            className={
              idx > 0
                ? "border-l border-[rgba(237,241,235,0.09)] pl-3 sm:pl-4"
                : ""
            }
          >
            <div className="font-display font-bold text-xl sm:text-2xl text-[#EDF1EB]">
              {kpi.value}
            </div>
            <div className="text-xs text-[#9AA9A2] mt-0.5">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Borderless "What happens next" 3-step list */}
      <div className="space-y-2.5">
        <p className="text-xs font-mono-meta uppercase tracking-wider text-[#9AA9A2]">
          {t.hero.nextTitle}
        </p>
        <ol className="space-y-1.5 text-sm text-[#EDF1EB]">
          {t.hero.nextSteps.map((stepText, idx) => (
            <li key={stepText} className="flex items-center gap-2.5">
              <span className="font-mono-meta text-xs text-[#9AA9A2]">
                0{idx + 1}
              </span>
              <span>{stepText}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Live Availability + Direct WhatsApp / Copy Email */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(18,48,39,0.65)] border border-[rgba(237,241,235,0.1)]">
          <span className="status-dot" aria-hidden="true" />
          <span className="text-xs font-medium text-[#EDF1EB]">
            {t.hero.statusAvailable}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <a
            href={buildWhatsAppUrl(t.hero.whatsappGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <span>{t.hero.whatsapp}</span>
            <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            onClick={onCopyEmail}
            className="btn-outline flex-wrap justify-center gap-x-2 gap-y-0.5 py-2 max-w-full"
          >
            <span>{copied ? t.hero.copied : t.hero.copyEmail}</span>
            <span className="font-mono-meta text-[11px] sm:text-xs text-[#9AA9A2] break-all">
              {EMAIL}
            </span>
          </button>
        </div>
      </div>

      {/* Honest Production Tech Stack */}
      <div className="pt-1">
        <p className="font-mono-meta text-xs tracking-wider uppercase text-[#9AA9A2]">
          {TECH_STACK}
        </p>
      </div>
    </div>
  );
}

export default function Hero({
  projectType,
  onProjectTypeChange,
  budget,
  onBudgetChange,
  selectedTier,
  onDismissTier,
  handoffSeq,
}: HeroProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let didCopy = false;

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(EMAIL);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy) {
      const textarea = document.createElement("textarea");
      textarea.value = EMAIL;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } catch {
        // Fallback silent in restricted contexts
      }
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  return (
    <section
      id="hero"
      data-bg="#081914"
      className="py-10 md:py-16 relative overflow-x-clip scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column Top (Headline & Subheading) */}
          <div className="lg:col-span-6 flex flex-col gap-6 order-1">
            <div className="space-y-4">
              <h1 className="font-display font-bold uppercase tracking-tight leading-[1.08] text-[2.1rem] sm:text-[2.85rem] lg:text-[3.2rem] text-[#EDF1EB]">
                <span>{t.hero.line1}</span>
                <br />
                <span className="opacity-80 font-semibold">{t.hero.line2}</span>
              </h1>
              <div className="space-y-1.5 pt-1">
                <p className="font-display font-semibold tracking-wide text-sm uppercase text-[#EDF1EB]">
                  {t.hero.subTitle}
                </p>
                <p className="text-[#9AA9A2] text-base max-w-lg">
                  {t.hero.subCopy}
                </p>
              </div>
            </div>

            <HeroTrust
              className="hidden lg:flex flex-col gap-7 pt-2"
              copied={copied}
              onCopyEmail={handleCopyEmail}
            />
          </div>

          {/* Right Column: 2-Step Quote Form */}
          <QuoteWizard
            projectType={projectType}
            onProjectTypeChange={onProjectTypeChange}
            budget={budget}
            onBudgetChange={onBudgetChange}
            selectedTier={selectedTier}
            onDismissTier={onDismissTier}
            handoffSeq={handoffSeq}
          />

          {/* Mobile Trust & Contact Block (Directly below Quote Form on <1024px) */}
          <HeroTrust
            className="flex lg:hidden order-3 flex-col gap-6 pt-2"
            copied={copied}
            onCopyEmail={handleCopyEmail}
          />
        </div>
      </div>
    </section>
  );
}
