import React from 'react';
import { Languages } from 'lucide-react';
import type { Language, TranslationContent } from '../utils/i18n';
import { SailMark } from './SailMark';

interface TopLanguageBarProps {
  lang: Language;
  content: TranslationContent;
  onToggleLanguage: () => void;
}

export function TopLanguageBar({
  lang,
  content,
  onToggleLanguage,
}: TopLanguageBarProps) {
  return (
    <header className="relative z-40 border-b border-white/[0.06] bg-[#0D0D0D]">
      <div className="mx-auto flex max-w-[1260px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a
          href="#cta-section"
          className="flex items-center gap-2.5 text-lg font-medium tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0A24C]"
        >
          <SailMark className="w-6 h-6" />
          <span>shipcraft</span>
        </a>

        <nav
          aria-label="Section navigation"
          className="hidden md:flex items-center gap-7 text-sm text-[#ADADAD]"
        >
          <a
            href="#cta-section"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0A24C]"
          >
            {content.navLinks.preview}
          </a>
          <a
            href="#engineering-showcase"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0A24C]"
          >
            {content.navLinks.showcase}
          </a>
          <a
            href="#developer-credit"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0A24C]"
          >
            {content.navLinks.creator}
          </a>
        </nav>

        <button
          type="button"
          onClick={onToggleLanguage}
          data-testid="language-toggle"
          aria-label={
            lang === 'en'
              ? 'Switch language to Arabic'
              : 'التبديل إلى اللغة الإنجليزية'
          }
          className="inline-flex items-center gap-2 rounded-lg border border-[#F0A24C]/35 bg-[#1D1510] px-3.5 py-2 text-xs font-medium text-[#F5D3A8] transition-colors hover:border-[#F0A24C]/70 hover:bg-[#2A1D14] whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0A24C]"
        >
          <Languages className="w-4 h-4 text-[#F0A24C]" aria-hidden="true" />
          <span>{content.switchToLabel}</span>
        </button>
      </div>
    </header>
  );
}
