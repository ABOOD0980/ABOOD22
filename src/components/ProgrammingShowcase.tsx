import React, { useState } from 'react';
import { Check, Code2, Copy, Mail, Maximize2, Percent, Phone, UserCheck } from 'lucide-react';
import type { Language, ShowcaseItem, TranslationContent } from '../utils/i18n';
import { DISCOUNT_CODE } from '../utils/offer';
import { formatTelHref } from '../utils/validation';

interface ProgrammingShowcaseProps {
  lang: Language;
  showcase: TranslationContent['showcase'];
  offer: TranslationContent['offer'];
  developer: TranslationContent['developer'];
  remainingSpots: number;
  hasClaimedDiscount: boolean;
  onSelectItem: (item: ShowcaseItem) => void;
  onOpenKickoff: () => void;
}

export function ProgrammingShowcase({
  lang,
  showcase,
  offer,
  developer,
  remainingSpots,
  hasClaimedDiscount,
  onSelectItem,
  onOpenKickoff,
}: ProgrammingShowcaseProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    }
  };

  return (
    <section
      id="engineering-showcase"
      className="relative border-t border-white/[0.06] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-3 max-w-2xl">
          <p className="text-xs font-medium tracking-[0.06em] text-[#F0A24C]">
            {showcase.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-white [text-wrap:balance]">
            {showcase.heading}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#ADADAD]">
            {showcase.subheading}
          </p>
        </div>

        {/* 3 Professional Programming Images Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {showcase.items.map((item) => {
            const hasFailed = Boolean(failedImages[item.id]);
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141210] transition-colors duration-200 hover:border-[#F0A24C]/45"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181410]">
                  {!hasFailed ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1D1510] to-[#0D0D0D] p-6 text-center">
                      <Code2 className="w-8 h-8 text-[#F0A24C]" aria-hidden="true" />
                      <span className="text-xs text-[#ADADAD]">{item.title}</span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-transparent opacity-70"
                  />
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    aria-label={`${showcase.inspectLabel}: ${item.title}`}
                    className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0D0D0D]/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-[#F0A24C]/60 hover:text-[#FAD199] cursor-pointer min-h-[36px] focus-visible:outline-2 focus-visible:outline-[#F0A24C]"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#F0A24C]" aria-hidden="true" />
                    <span>{showcase.inspectLabel}</span>
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs text-[#7D7D7D]">{item.subtitle}</p>
                    <h3 className="mt-1.5 text-lg font-medium text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#ADADAD]">
                      {item.caption}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs text-[#7D7D7D]">
                    {item.stack}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Launch Discount Offer: 20% off for first 10 subscribers */}
        <div
          data-testid="launch-offer-card"
          className="mt-10 flex flex-col gap-5 rounded-2xl border border-[#F0A24C]/35 bg-gradient-to-r from-[#1D1510] via-[#15110E] to-[#12100E] p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#F0A24C]">
              <Percent className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">
                {remainingSpots} {offer.spotsRemainingText} {offer.spotsTotalText}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-medium text-white">
              {offer.title}
            </h3>
            <p className="max-w-2xl text-sm text-[#ADADAD]">{offer.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {hasClaimedDiscount && (
              <div className="rounded-xl border border-[#F0A24C]/30 bg-[#0D0D0D]/80 px-3.5 py-2 text-xs">
                <span className="text-[#7D7D7D]">{offer.codeLabel}: </span>
                <span className="font-mono-code font-medium text-[#FAD199]">
                  {DISCOUNT_CODE}
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={onOpenKickoff}
              data-testid="claim-discount-button"
              className="shipcraft-cta-btn inline-flex items-center justify-center rounded-xl px-5 py-3 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0A24C]"
            >
              {hasClaimedDiscount ? offer.claimedButton : offer.claimButton}
            </button>
          </div>
        </div>

        {/* Core Services: Professional Websites & Apps */}
        <div
          data-testid="services-grid"
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {showcase.services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#12100E] p-6 transition-colors hover:border-[#F0A24C]/40"
            >
              <div>
                <span className="font-mono-code text-xs font-medium text-[#F0A24C]">
                  {service.number}
                </span>
                <h3 className="mt-2 text-lg font-medium text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#ADADAD]">
                  {service.description}
                </p>
              </div>
              <p className="mt-5 border-t border-white/[0.06] pt-3 text-xs text-[#7D7D7D]">
                {service.deliverables}
              </p>
            </div>
          ))}
        </div>

        {/* Developer & Designer Attribution Block (Bilingual Arabic & English + Phone 0980496428) */}
        <div
          id="developer-credit"
          data-testid="developer-credit-card"
          className="mt-10 rounded-2xl border border-[#F0A24C]/25 bg-gradient-to-br from-[#1A1410] via-[#12100E] to-[#0D0D0D] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#F0A24C]">
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                <span>{developer.roleLabel}</span>
                <span aria-hidden="true" className="text-[#717171]">
                  ·
                </span>
                <span className="text-[#ADADAD]">
                  {lang === 'en' ? 'المطور والمصمم' : 'Developer & Designer'}
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-white">
                  {developer.primaryName}
                </h3>
                <span aria-hidden="true" className="text-[#717171]">
                  /
                </span>
                <span className="text-lg sm:text-xl font-normal text-[#F3C58F]">
                  {developer.secondaryName}
                </span>
              </div>

              <p className="max-w-2xl text-sm leading-relaxed text-[#ADADAD]">
                {developer.studioNote}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center shrink-0">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0D0D0D]/85 px-4 py-2.5">
                <div className="flex flex-col">
                  <span className="text-[11px] text-[#7D7D7D]">
                    {developer.phoneLabel}
                  </span>
                  <a
                    href={formatTelHref(developer.phone)}
                    dir="ltr"
                    data-testid="developer-phone-link"
                    className="mt-0.5 inline-flex items-center gap-2 font-mono-code text-sm sm:text-base font-medium tracking-wide text-white hover:text-[#F0A24C] transition-colors focus-visible:outline-2 focus-visible:outline-[#F0A24C]"
                  >
                    <Phone className="w-4 h-4 text-[#F0A24C] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{developer.phone}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(developer.phone, 'phone')}
                  data-testid="copy-phone-button"
                  aria-label={`${developer.copyPhone} ${developer.phone}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#F0A24C]/40 bg-[#1D1510] px-3 py-2 text-xs font-medium text-[#F5D3A8] transition-colors hover:border-[#F0A24C] hover:bg-[#2A1D14] min-h-[40px] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F0A24C]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F0A24C]" aria-hidden="true" />
                      <span>{developer.copiedPhone}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#F0A24C]" aria-hidden="true" />
                      <span>{developer.copyPhone}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0D0D0D]/85 px-4 py-2.5">
                <div className="flex flex-col min-w-0">
                  <span className="text-[11px] text-[#7D7D7D]">
                    {developer.emailLabel}
                  </span>
                  <a
                    href={`mailto:${developer.email}`}
                    dir="ltr"
                    data-testid="developer-email-link"
                    className="mt-0.5 inline-flex items-center gap-2 font-mono-code text-xs sm:text-sm font-medium text-white hover:text-[#F0A24C] transition-colors truncate focus-visible:outline-2 focus-visible:outline-[#F0A24C]"
                  >
                    <Mail className="w-4 h-4 text-[#F0A24C] shrink-0" aria-hidden="true" />
                    <span className="truncate">{developer.email}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(developer.email, 'email')}
                  data-testid="copy-email-button"
                  aria-label={`${developer.copyEmail} ${developer.email}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#F0A24C]/40 bg-[#1D1510] px-3 py-2 text-xs font-medium text-[#F5D3A8] transition-colors hover:border-[#F0A24C] hover:bg-[#2A1D14] min-h-[40px] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F0A24C]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F0A24C]" aria-hidden="true" />
                      <span>{developer.copiedEmail}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#F0A24C]" aria-hidden="true" />
                      <span>{developer.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
