"use client";

import BrandMark from "@/components/BrandMark";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      data-bg="#081914"
      className="bg-[#081914] border-t border-[rgba(237,241,235,0.1)] py-6"
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#9AA9A2]">
        <div className="flex items-center gap-2.5">
          <BrandMark size={22} />
          <span>{t.footer.copyright}</span>
        </div>

        <nav
          className="flex flex-wrap items-center justify-center gap-x-1 gap-y-0 text-xs font-mono-meta"
          aria-label={t.a11y.footerNavAria}
        >
          <a
            href="#work"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-2 hover:text-[#EDF1EB] transition-colors"
          >
            {t.footer.work}
          </a>
          <a
            href="#pricing"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-2 hover:text-[#EDF1EB] transition-colors"
          >
            {t.footer.pricing}
          </a>
          <a
            href="#process"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-2 hover:text-[#EDF1EB] transition-colors"
          >
            {t.footer.process}
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-2 hover:text-[#EDF1EB] transition-colors"
          >
            GitHub
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-2 hover:text-[#EDF1EB] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-2 hover:text-[#EDF1EB] transition-colors"
          >
            WhatsApp
          </a>
        </nav>
      </div>
    </footer>
  );
}
