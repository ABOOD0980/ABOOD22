import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Instagram, Linkedin, Youtube } from 'lucide-react';
import {
  DEVELOPER_PROFILE,
  MEDIA_URLS,
  type Language,
  type TranslationContent,
} from '../utils/i18n';
import { formatTelHref, validateNewsletterEmail } from '../utils/validation';
import { SailMark } from './SailMark';

interface ShipcraftFooterProps {
  lang: Language;
  content: TranslationContent['footer'];
  onOpenLinkDetail: (title: string, summary: string) => void;
  onClaimDiscount: () => void;
}

export function ShipcraftFooter({
  lang,
  content,
  onOpenLinkDetail,
  onClaimDiscount,
}: ShipcraftFooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [leftHandFailed, setLeftHandFailed] = useState(false);
  const [rightHandFailed, setRightHandFailed] = useState(false);

  const isRtl = lang === 'ar';

  const handleSubscribe = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validateNewsletterEmail(email, lang);
    if (!result.valid) {
      setError(result.error);
      setSubscribedEmail(null);
      return;
    }
    setError(null);
    setSubscribedEmail(email.trim());
    setEmail('');
    onClaimDiscount();
  };

  const columns = [
    content.columns.product,
    content.columns.resources,
    content.columns.company,
  ];

  return (
    <footer className="anim-footer relative overflow-hidden border-t border-white/[0.06] bg-[#0D0D0D] pt-16 sm:pt-20">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Four-part footer grid: Brand | Product + Resources + Company | Newsletter */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Part 1: Brand + Socials */}
          <div className="lg:col-span-3 space-y-4">
            <a
              href="#cta-section"
              className="inline-flex items-center gap-2.5 text-lg font-medium tracking-tight text-white focus-visible:outline-2 focus-visible:outline-[#F0A24C]"
            >
              <SailMark className="w-6 h-6" />
              <span>{content.brandName}</span>
            </a>

            <p className="text-sm leading-relaxed text-[#7D7D7D]">
              <span className="block">{content.brandBlurbLine1}</span>
              <span className="block">{content.brandBlurbLine2}</span>
            </p>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                aria-label="Shipcraft on LinkedIn"
                onClick={() =>
                  onOpenLinkDetail(
                    'LinkedIn — Shipcraft',
                    `${DEVELOPER_PROFILE.nameEn} (${DEVELOPER_PROFILE.nameAr}) · ${DEVELOPER_PROFILE.phone} · ${DEVELOPER_PROFILE.email}`
                  )
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-[#E0A165] transition-colors hover:border-[#F0A24C]/40 hover:bg-[#1D1510] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0A24C]"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Shipcraft on Instagram"
                onClick={() =>
                  onOpenLinkDetail(
                    'Instagram — Shipcraft',
                    `${DEVELOPER_PROFILE.nameEn} (${DEVELOPER_PROFILE.nameAr}) · ${DEVELOPER_PROFILE.phone} · ${DEVELOPER_PROFILE.email}`
                  )
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-[#E0A165] transition-colors hover:border-[#F0A24C]/40 hover:bg-[#1D1510] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0A24C]"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Shipcraft on YouTube"
                onClick={() =>
                  onOpenLinkDetail(
                    'YouTube — Shipcraft',
                    `${DEVELOPER_PROFILE.nameEn} (${DEVELOPER_PROFILE.nameAr}) · ${DEVELOPER_PROFILE.phone} · ${DEVELOPER_PROFILE.email}`
                  )
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-[#E0A165] transition-colors hover:border-[#F0A24C]/40 hover:bg-[#1D1510] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0A24C]"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Part 2 & 3: Three navigation link columns */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.heading} className="space-y-3">
                <h3 className="text-xs font-medium text-white">{col.heading}</h3>
                <ul className="space-y-2.5 text-sm text-[#7D7D7D]">
                  {col.links.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onOpenLinkDetail(item.label, item.summary)}
                        className="text-start transition-colors hover:text-[#F0A24C] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0A24C]"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Part 4: Newsletter glass input + warm metal arrow key */}
          <div className="lg:col-span-4 space-y-3">
            <label
              htmlFor="newsletter-email"
              className="block text-sm font-medium text-white"
            >
              {content.newsletter.title}
            </label>

            <form onSubmit={handleSubscribe} noValidate className="space-y-2">
              <div className="flex items-center rounded-xl border border-white/[0.12] bg-white/[0.04] p-1.5 backdrop-blur-md transition-colors focus-within:border-[#F0A24C]/65">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder={content.newsletter.placeholder}
                  dir="ltr"
                  className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white placeholder-[#717171] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label={content.newsletter.submitAria}
                  data-testid="newsletter-submit"
                  className="shipcraft-metal-key inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#1A1008] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0A24C]"
                >
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {error && (
                <p
                  role="alert"
                  data-testid="newsletter-error"
                  className="text-xs text-[#F59E0B]"
                >
                  {error}
                </p>
              )}

              {subscribedEmail && (
                <p
                  role="status"
                  data-testid="newsletter-success"
                  className="text-xs text-[#F3C58F]"
                >
                  {content.newsletter.successMessage}{' '}
                  <span className="font-medium text-white">{subscribedEmail}</span>
                </p>
              )}

              <p className="text-xs text-[#717171]">{content.newsletter.note}</p>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Marble Hands + Centred Copyright + Giant Shipcraft Wordmark */}
      <div className="relative mt-16 pt-12 sm:mt-20 sm:pt-16">
        {/* Warm amber glow behind the reaching hands */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 mx-auto h-48 max-w-2xl rounded-full bg-[#F0A24C]/12 blur-[90px]"
        />

        <div className="relative mx-auto flex max-w-[1440px] items-center justify-between gap-2">
          {/* Left Carrara marble hand */}
          <div className="pointer-events-none w-[24%] sm:w-[32%] max-w-[440px] shrink-0 select-none">
            {!leftHandFailed && (
              <img
                src={MEDIA_URLS.leftHand}
                alt={content.bottom.leftHandAlt}
                width={582}
                height={290}
                referrerPolicy="no-referrer"
                onError={() => setLeftHandFailed(true)}
                className="w-full h-auto object-contain opacity-95"
              />
            )}
          </div>

          {/* Centred Attribution between the reaching hands */}
          <div className="relative z-10 mx-auto flex flex-col items-center px-2 sm:px-4 text-center">
            <p className="text-[11px] sm:text-sm font-medium text-[#ADADAD] leading-snug">
              {content.bottom.copyright}
            </p>
            <p className="mt-1 text-xs sm:text-sm font-medium text-white">
              {content.bottom.brand}
            </p>
            <p className="mt-0.5 text-[11px] sm:text-xs text-[#7D7D7D]">
              {content.bottom.tagline}
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono-code text-[11px] sm:text-xs">
              <a
                href={formatTelHref(DEVELOPER_PROFILE.phone)}
                dir="ltr"
                className="text-[#E0A165] hover:text-[#F0A24C] transition-colors tabular-nums"
              >
                {DEVELOPER_PROFILE.phone}
              </a>
              <span aria-hidden="true" className="text-[#717171]">
                ·
              </span>
              <a
                href={`mailto:${DEVELOPER_PROFILE.email}`}
                dir="ltr"
                data-testid="footer-email-link"
                className="text-[#E0A165] hover:text-[#F0A24C] transition-colors"
              >
                {DEVELOPER_PROFILE.email}
              </a>
            </div>
          </div>

          {/* Right Carrara marble hand */}
          <div className="pointer-events-none w-[24%] sm:w-[32%] max-w-[440px] shrink-0 select-none">
            {!rightHandFailed && (
              <img
                src={MEDIA_URLS.rightHand}
                alt={content.bottom.rightHandAlt}
                width={558}
                height={328}
                referrerPolicy="no-referrer"
                onError={() => setRightHandFailed(true)}
                className="w-full h-auto object-contain opacity-95"
              />
            )}
          </div>
        </div>

        {/* Giant thin amber-brown Shipcraft wordmark sinking off the bottom edge */}
        <div
          aria-hidden="true"
          className="relative mt-4 sm:mt-6 flex justify-center overflow-hidden select-none"
        >
          <span
            className="block translate-y-[22%] text-center font-extralight leading-[0.78] tracking-[-0.04em] text-[#5A3418]"
            style={{ fontSize: 'clamp(4.25rem, 17.5vw, 15.5rem)' }}
          >
            {content.bottom.wordmark}
          </span>
        </div>
      </div>
    </footer>
  );
}
