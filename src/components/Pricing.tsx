"use client";

import { useLanguage } from "@/context/LanguageContext";
import { TIER_IDS, TierId } from "@/i18n/dictionary";

interface PricingProps {
  onSelectTier: (tier: TierId) => void;
}

export default function Pricing({ onSelectTier }: PricingProps) {
  const { t } = useLanguage();

  return (
    <section
      id="pricing"
      data-bg="#06130F"
      className="py-16 md:py-24 border-t border-[rgba(237,241,235,0.06)] scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-10 md:mb-12 reveal">
          <p className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[#9AA9A2] mb-2.5">
            {t.pricing.eyebrow}
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#EDF1EB] tracking-tight">
            {t.pricing.title}
          </h2>
          <p className="text-[#9AA9A2] mt-2.5">{t.pricing.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {TIER_IDS.map((tierId) => {
            const tier = t.pricing.tiers[tierId];
            const isPopular = tierId === "silver";

            return (
              <div
                key={tierId}
                className={`glass-surface p-6 flex flex-col reveal ${
                  isPopular ? "border-t-2 border-t-[#EDF1EB]" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`font-mono-meta text-xs uppercase tracking-wider ${
                      isPopular ? "text-[#EDF1EB]" : "text-[#9AA9A2]"
                    }`}
                  >
                    {tier.label}
                  </span>
                  {isPopular && (
                    <span className="font-mono-meta text-[11px] px-2.5 py-0.5 rounded-full bg-[rgba(237,241,235,0.12)] text-[#EDF1EB]">
                      {t.pricing.popularBadge}
                    </span>
                  )}
                </div>

                <div className="font-display font-bold text-3xl text-[#EDF1EB]">
                  {tier.price}
                </div>
                <p className="font-mono-meta text-xs text-[#9AA9A2] mt-1 mb-6">
                  {tier.delivery}
                </p>

                <ul
                  className={`space-y-3 text-sm flex-1 mb-8 ${
                    isPopular ? "text-[#EDF1EB]/90" : "text-[#9AA9A2]"
                  }`}
                >
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="text-[#EDF1EB]" aria-hidden="true">
                        ✓
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectTier(tierId)}
                  className={`${
                    isPopular ? "btn-decision" : "btn-outline"
                  } w-full`}
                >
                  {tier.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
