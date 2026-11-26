import React, { useEffect, useState } from 'react';
import {
  getTranslation,
  toggleLanguage,
  type Language,
  type ShowcaseItem,
} from './utils/i18n';
import { claimDiscountSpot, MAX_DISCOUNT_SPOTS } from './utils/offer';
import { TopLanguageBar } from './components/TopLanguageBar';
import { CtaHeroBand } from './components/CtaHeroBand';
import { ProgrammingShowcase } from './components/ProgrammingShowcase';
import { ShipcraftFooter } from './components/ShipcraftFooter';
import { ProjectKickoffModal } from './components/ProjectKickoffModal';
import { InfoDetailModal } from './components/InfoDetailModal';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [kickoffOpen, setKickoffOpen] = useState(false);
  const [remainingSpots, setRemainingSpots] = useState<number>(MAX_DISCOUNT_SPOTS);
  const [hasClaimedDiscount, setHasClaimedDiscount] = useState(false);
  const [selectedShowcase, setSelectedShowcase] = useState<ShowcaseItem | null>(
    null
  );
  const [linkDetail, setLinkDetail] = useState<{
    title: string;
    summary: string;
  } | null>(null);

  const content = getTranslation(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = content.dir;
  }, [lang, content.dir]);

  const handleToggleLanguage = () => {
    setLang((prev) => toggleLanguage(prev));
  };

  const handleClaimDiscount = () => {
    const result = claimDiscountSpot(remainingSpots, hasClaimedDiscount);
    setRemainingSpots(result.nextRemaining);
    if (result.claimed) {
      setHasClaimedDiscount(true);
    }
  };

  return (
    <div
      dir={content.dir}
      className="shipcraft-artboard min-h-screen bg-[#0D0D0D] text-white flex flex-col"
    >
      <TopLanguageBar
        lang={lang}
        content={content}
        onToggleLanguage={handleToggleLanguage}
      />

      <main className="flex-1">
        <CtaHeroBand
          lang={lang}
          content={content.cta}
          remainingSpots={remainingSpots}
          onOpenKickoff={() => setKickoffOpen(true)}
        />

        <ProgrammingShowcase
          lang={lang}
          showcase={content.showcase}
          offer={content.offer}
          developer={content.developer}
          remainingSpots={remainingSpots}
          hasClaimedDiscount={hasClaimedDiscount}
          onSelectItem={(item) => setSelectedShowcase(item)}
          onOpenKickoff={() => setKickoffOpen(true)}
        />
      </main>

      <ShipcraftFooter
        lang={lang}
        content={content.footer}
        onOpenLinkDetail={(title, summary) => setLinkDetail({ title, summary })}
        onClaimDiscount={handleClaimDiscount}
      />

      <ProjectKickoffModal
        open={kickoffOpen}
        lang={lang}
        content={content.modal}
        onClose={() => setKickoffOpen(false)}
        onClaimDiscount={handleClaimDiscount}
      />

      <InfoDetailModal
        showcaseItem={selectedShowcase}
        linkDetail={linkDetail}
        closeAria={content.modal.closeAria}
        onClose={() => {
          setSelectedShowcase(null);
          setLinkDetail(null);
        }}
      />
    </div>
  );
}
