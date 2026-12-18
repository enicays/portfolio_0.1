"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  BudgetValue,
  PROJECT_TYPE_IDS,
  ProjectTypeId,
  TierId,
} from "@/i18n/dictionary";
import { buildWhatsAppUrl } from "@/lib/site";

interface QuoteWizardProps {
  projectType: ProjectTypeId;
  onProjectTypeChange: (value: ProjectTypeId) => void;
  budget: BudgetValue;
  onBudgetChange: (value: BudgetValue) => void;
  selectedTier: TierId | null;
  onDismissTier: () => void;
  handoffSeq: number;
}

interface SubmittedSnapshot {
  projectType: ProjectTypeId;
  budget: BudgetValue;
  name: string;
  email: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function QuoteWizard({
  projectType,
  onProjectTypeChange,
  budget,
  onBudgetChange,
  selectedTier,
  onDismissTier,
  handoffSeq,
}: QuoteWizardProps) {
  const { t } = useLanguage();

  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{ name?: boolean; email?: boolean }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSnapshot, setSubmittedSnapshot] =
    useState<SubmittedSnapshot | null>(null);
  const [liveMessage, setLiveMessage] = useState("");

  const containerRef = useRef<HTMLDivElement | null>(null);
  const radioRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastHandledSeqRef = useRef(0);
  const stepCounterFnRef = useRef(t.quote.stepCounter);
  stepCounterFnRef.current = t.quote.stepCounter;

  useEffect(() => {
    if (handoffSeq === 0 || handoffSeq === lastHandledSeqRef.current) return;
    lastHandledSeqRef.current = handoffSeq;

    setStep(1);
    setSubmittedSnapshot(null);
    setErrors({});
    setSubmitError(null);
    setLiveMessage(stepCounterFnRef.current(1));

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    containerRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "center",
    });
  }, [handoffSeq]);

  const goToStep = (nextStep: 1 | 2) => {
    setStep(nextStep);
    setSubmitError(null);
    setLiveMessage(t.quote.stepCounter(nextStep));
  };

  const handleRadioKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const nextIndex = (index + 1) % PROJECT_TYPE_IDS.length;
      onProjectTypeChange(PROJECT_TYPE_IDS[nextIndex]);
      radioRefs.current[nextIndex]?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIndex =
        (index - 1 + PROJECT_TYPE_IDS.length) % PROJECT_TYPE_IDS.length;
      onProjectTypeChange(PROJECT_TYPE_IDS[prevIndex]);
      radioRefs.current[prevIndex]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const nextErrors = {
      name: cleanName.length === 0,
      email: !EMAIL_REGEX.test(cleanEmail),
    };

    if (nextErrors.name || nextErrors.email) {
      setErrors(nextErrors);
      setSubmitError(null);
      setLiveMessage(t.quote.validationErrorAnnouncement);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: phone.trim(),
          projectType: t.quote.projectTypes[projectType].title,
          budget: t.quote.budgetOptions[budget],
          notes: notes.trim(),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: unknown };

      if (!res.ok) {
        const message =
          typeof data.error === "string" && data.error.trim().length > 0
            ? data.error
            : t.quote.submitErrorFallback;
        setSubmitError(message);
        setLiveMessage(message);
        return;
      }

      setSubmittedSnapshot({
        projectType,
        budget,
        name: cleanName,
        email: cleanEmail,
      });
      setLiveMessage(t.quote.confTitle);
    } catch {
      setSubmitError(t.quote.submitErrorFallback);
      setLiveMessage(t.quote.submitErrorFallback);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitting(false);
    setName("");
    setEmail("");
    setPhone("");
    setNotes("");
    setErrors({});
    setSubmitError(null);
    setSubmittedSnapshot(null);
    onDismissTier();
    goToStep(1);
  };

  const recapWhatsAppHref = submittedSnapshot
    ? buildWhatsAppUrl(
        [
          t.quote.whatsappRecapIntro,
          `${t.quote.recapLabels.project} ${
            t.quote.projectTypes[submittedSnapshot.projectType].title
          }`,
          `${t.quote.recapLabels.budget} ${
            t.quote.budgetOptions[submittedSnapshot.budget]
          }`,
          `${t.quote.recapLabels.contact} ${submittedSnapshot.name} (${submittedSnapshot.email})`,
        ].join("\n")
      )
    : buildWhatsAppUrl();

  return (
    <div
      ref={containerRef}
      id="quote"
      className="lg:col-span-6 order-2 relative scroll-mt-24"
    >
      <div
        className="glass-wash w-[420px] h-[420px] -top-16 -right-12"
        aria-hidden="true"
      />

      <div className="glass-surface p-6 sm:p-7">
        {selectedTier && !submittedSnapshot && (
          <div className="mb-4 px-3 py-2 rounded-lg bg-[rgba(145,184,181,0.12)] border border-[#91B8B5] flex items-center justify-between gap-2 text-xs font-medium text-[#EDF1EB]">
            <span>{t.quote.tierBadges[selectedTier]}</span>
            <button
              type="button"
              onClick={onDismissTier}
              className="min-w-[44px] min-h-[44px] -my-2 -mr-2 inline-flex items-center justify-center rounded-lg hover:bg-[rgba(237,241,235,0.1)] text-[#EDF1EB] text-base shrink-0"
              aria-label={t.a11y.dismissTierAria}
            >
              ×
            </button>
          </div>
        )}

        {!submittedSnapshot && (
          <div className="mb-6">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="font-display font-bold text-base sm:text-lg text-[#EDF1EB]">
                {t.quote.formTitle}
              </h2>
              <span className="font-mono-meta text-[11px] sm:text-xs text-[#9AA9A2] whitespace-nowrap shrink-0">
                {t.quote.stepCounter(step)}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[rgba(8,25,20,0.7)] overflow-hidden">
              <div
                className="h-full w-full bg-[#91B8B5] rounded-full origin-left transition-transform duration-300"
                style={{ transform: `scaleX(${step / 2})` }}
              />
            </div>
          </div>
        )}

        <div className="sr-only" aria-live="polite">
          {liveMessage}
        </div>

        {!submittedSnapshot ? (
          <form onSubmit={handleSubmit} noValidate>
            {step === 1 && (
              <div className="space-y-4">
                <p className="text-sm font-medium text-[#EDF1EB]">
                  {t.quote.step1Prompt}
                </p>

                <div
                  className="space-y-2.5"
                  role="radiogroup"
                  aria-label={t.a11y.projectTypeGroupAria}
                >
                  {PROJECT_TYPE_IDS.map((id, index) => {
                    const isSelected = projectType === id;
                    const item = t.quote.projectTypes[id];
                    return (
                      <button
                        key={id}
                        ref={(el) => {
                          radioRefs.current[index] = el;
                        }}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => onProjectTypeChange(id)}
                        onKeyDown={(e) => handleRadioKeyDown(e, index)}
                        className={`select-card ${isSelected ? "selected" : ""}`}
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#EDF1EB]">
                            {item.title}
                          </div>
                          <div className="text-xs text-[#9AA9A2]">
                            {item.desc}
                          </div>
                        </div>
                        <span className="select-indicator" aria-hidden="true">
                          {isSelected ? "✓" : ""}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => goToStep(2)}
                    className="btn-decision w-full"
                  >
                    {t.quote.btnNextStep2}
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="clientName"
                      className="block text-xs font-medium text-[#EDF1EB] mb-1.5"
                    >
                      {t.quote.lblName}
                    </label>
                    <input
                      type="text"
                      id="clientName"
                      name="name"
                      value={name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setName(val);
                        if (submitError) setSubmitError(null);
                        if (errors.name && val.trim().length > 0) {
                          setErrors((prev) => ({ ...prev, name: false }));
                        }
                      }}
                      className={`field-input ${
                        errors.name ? "has-error" : ""
                      }`}
                      placeholder={t.quote.placeholders.name}
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "errName" : undefined}
                      required
                    />
                    <div
                      id="errName"
                      className={`error-banner ${
                        errors.name ? "visible" : ""
                      }`}
                    >
                      <span aria-hidden="true">⚠</span>
                      <span>{t.quote.errNameText}</span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="clientEmail"
                      className="block text-xs font-medium text-[#EDF1EB] mb-1.5"
                    >
                      {t.quote.lblEmail}
                    </label>
                    <input
                      type="email"
                      id="clientEmail"
                      name="email"
                      value={email}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEmail(val);
                        if (submitError) setSubmitError(null);
                        if (errors.email && EMAIL_REGEX.test(val.trim())) {
                          setErrors((prev) => ({ ...prev, email: false }));
                        }
                      }}
                      className={`field-input ${
                        errors.email ? "has-error" : ""
                      }`}
                      placeholder={t.quote.placeholders.email}
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "errEmail" : undefined}
                      required
                    />
                    <div
                      id="errEmail"
                      className={`error-banner ${
                        errors.email ? "visible" : ""
                      }`}
                    >
                      <span aria-hidden="true">⚠</span>
                      <span>{t.quote.errEmailText}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="clientPhone"
                      className="block text-xs font-medium text-[#EDF1EB] mb-1.5"
                    >
                      {t.quote.lblPhone}
                    </label>
                    <input
                      type="tel"
                      id="clientPhone"
                      name="phone"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (submitError) setSubmitError(null);
                      }}
                      className="field-input"
                      placeholder={t.quote.placeholders.phone}
                      autoComplete="tel"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="clientBudget"
                      className="block text-xs font-medium text-[#EDF1EB] mb-1.5"
                    >
                      {t.quote.lblBudget}
                    </label>
                    <select
                      id="clientBudget"
                      name="budget"
                      value={budget}
                      onChange={(e) => {
                        onBudgetChange(e.target.value as BudgetValue);
                        if (submitError) setSubmitError(null);
                      }}
                      className="field-select"
                    >
                      <option value="unsure">
                        {t.quote.budgetOptions.unsure}
                      </option>
                      <option value="bronze">
                        {t.quote.budgetOptions.bronze}
                      </option>
                      <option value="silver">
                        {t.quote.budgetOptions.silver}
                      </option>
                      <option value="gold">{t.quote.budgetOptions.gold}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="clientNotes"
                    className="block text-xs font-medium text-[#EDF1EB] mb-1.5"
                  >
                    {t.quote.lblNotes}
                  </label>
                  <textarea
                    id="clientNotes"
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      if (submitError) setSubmitError(null);
                    }}
                    className="field-textarea"
                    placeholder={t.quote.placeholders.notes}
                  />
                </div>

                {submitError && (
                  <div className="error-banner visible" role="alert">
                    <span aria-hidden="true">⚠</span>
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => goToStep(1)}
                    className="btn-outline"
                  >
                    {t.quote.btnBack}
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-decision flex-1"
                  >
                    <span>{t.quote.btnSubmit}</span>
                    {isSubmitting && (
                      <span className="spinner" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            )}

            <p className="text-center text-xs text-[#9AA9A2] mt-4">
              {t.quote.formFootnote}
            </p>
          </form>
        ) : (
          <div className="py-4 space-y-5">
            <div
              className="w-11 h-11 rounded-full bg-[rgba(145,184,181,0.16)] border border-[#91B8B5] flex items-center justify-center text-[#91B8B5] text-xl font-bold"
              aria-hidden="true"
            >
              ✓
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display font-bold text-xl text-[#EDF1EB]">
                {t.quote.confTitle}
              </h3>
              <p className="text-sm text-[#9AA9A2]">{t.quote.confSub}</p>
            </div>

            <div className="p-4 rounded-lg bg-[rgba(11,33,27,0.85)] border border-[rgba(237,241,235,0.08)] text-xs space-y-1.5 text-[#9AA9A2] font-mono-meta">
              <div>
                <span className="text-[#EDF1EB]">
                  {t.quote.recapLabels.project}
                </span>{" "}
                {t.quote.projectTypes[submittedSnapshot.projectType].title}
              </div>
              <div>
                <span className="text-[#EDF1EB]">
                  {t.quote.recapLabels.budget}
                </span>{" "}
                {t.quote.budgetOptions[submittedSnapshot.budget]}
              </div>
              <div>
                <span className="text-[#EDF1EB]">
                  {t.quote.recapLabels.contact}
                </span>{" "}
                {submittedSnapshot.name} ({submittedSnapshot.email})
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={recapWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-decision flex-1"
              >
                {t.quote.confWa}
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="btn-outline"
              >
                {t.quote.confReset}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
