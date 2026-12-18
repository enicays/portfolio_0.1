"use client";

import BrandMark from "@/components/BrandMark";
import { useLanguage } from "@/context/LanguageContext";
import { BRAND } from "@/lib/site";

export default function Header() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="site-header">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-2 lg:gap-4">
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 min-h-[44px] min-w-[44px] shrink-0"
          aria-label={t.a11y.homeAria}
        >
          <BrandMark size={28} />
          <span className="font-display font-bold text-lg tracking-tight text-[#EDF1EB]">
            {BRAND}
          </span>
        </a>

        <nav
          className="hidden md:flex items-center gap-0.5 lg:gap-2"
          aria-label={t.a11y.primaryNavAria}
        >
          <a
            href="#work"
            className="nav-link px-2 lg:px-3 text-sm lg:text-[0.9375rem]"
          >
            {t.nav.work}
          </a>
          <a
            href="#pricing"
            className="nav-link px-2 lg:px-3 text-sm lg:text-[0.9375rem]"
          >
            {t.nav.pricing}
          </a>
          <a
            href="#process"
            className="nav-link px-2 lg:px-3 text-sm lg:text-[0.9375rem]"
          >
            {t.nav.process}
          </a>
          <a
            href="#quote"
            className="nav-link px-2 lg:px-3 text-sm lg:text-[0.9375rem]"
          >
            {t.nav.quote}
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:gap-2.5 shrink-0">
          <div
            className="lang-toggle"
            role="group"
            aria-label={t.a11y.langSwitcherAria}
          >
            <button
              type="button"
              className={`lang-btn ${language === "en" ? "active" : ""}`}
              aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${language === "fr" ? "active" : ""}`}
              aria-pressed={language === "fr"}
              onClick={() => setLanguage("fr")}
            >
              FR
            </button>
          </div>
          <a
            href="#quote"
            className="btn-outline hidden sm:inline-flex px-3.5 lg:px-[18px] whitespace-nowrap"
          >
            {t.nav.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
