import React, { useState } from 'react';
import { MEDIA_URLS, type Language, type TranslationContent } from '../utils/i18n';
import { SparkleGlyph } from './SailMark';

interface CtaHeroBandProps {
  lang: Language;
  content: TranslationContent['cta'];
  remainingSpots: number;
  onOpenKickoff: () => void;
}

export function CtaHeroBand({
  lang,
  content,
  remainingSpots,
  onOpenKickoff,
}: CtaHeroBandProps) {
  const [editorLoadError, setEditorLoadError] = useState(false);
  const isRtl = lang === 'ar';

  return (
    <section
      id="cta-section"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 min-[900px]:pt-24 min-[900px]:pb-28"
    >
      {/* Subtle ambient amber radial glow behind the tilted editor */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 h-[520px] w-[620px] rounded-full opacity-40 blur-[120px] ${
          isRtl ? '-left-24' : '-right-24'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(240, 162, 76, 0.32), rgba(122, 88, 50, 0.12) 45%, transparent 75%)',
        }}
      />

      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 min-[900px]:grid-cols-12 min-[900px]:gap-8">
          {/* Left / Start CTA column */}
          <div className="relative z-10 min-[900px]:col-span-6 lg:col-span-5">
            <div className="anim-pill inline-flex items-center gap-2 rounded-full border border-[#F0A24C]/35 bg-[#1D1510] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#F3C58F] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <SparkleGlyph className="w-3.5 h-3.5 shrink-0" />
              <span>{content.pill}</span>
            </div>

            <h1 className="mt-6 text-[clamp(2.5rem,5.2vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.03em] text-white [text-wrap:balance]">
              <span className="anim-line-1 block">{content.headlineLine1}</span>
              <span className="anim-line-2 block text-[#F5EFEA]">
                {content.headlineLine2}
              </span>
            </h1>

            <p className="anim-copy mt-5 max-w-[44ch] text-base sm:text-[17px] leading-[1.65] text-[#ADADAD]">
              {content.description}
            </p>

            <div className="anim-cta mt-8 space-y-3">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenKickoff}
                  data-testid="primary-cta-button"
                  className="shipcraft-cta-btn inline-flex items-center justify-center rounded-xl px-7 py-3.5 text-sm sm:text-[15px] font-medium text-white whitespace-nowrap shrink-0 min-h-[46px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#F0A24C]"
                >
                  {content.button}
                </button>
              </div>
              <p
                data-testid="cta-offer-hint"
                className="flex flex-wrap items-center gap-2 text-xs text-[#ADADAD]"
              >
                <span className="font-medium text-[#F0A24C]">
                  {content.offerHint}
                </span>
                <span aria-hidden="true" className="text-[#717171]">
                  ·
                </span>
                <span className="tabular-nums text-[#7D7D7D]">
                  {remainingSpots} {content.spotsLeftLabel}
                </span>
              </p>
            </div>
          </div>

          {/* Right / End Tilted 3D Editor Panel */}
          <div className="relative min-[900px]:col-span-6 lg:col-span-7">
            <div
              className={`anim-editor relative mx-auto max-w-[780px] min-[900px]:max-w-none ${
                isRtl
                  ? 'min-[900px]:-ml-28 lg:-ml-40'
                  : 'min-[900px]:-mr-28 lg:-mr-40'
              }`}
            >
              {/* Soft amber top-edge bloom */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 left-1/4 right-1/4 h-24 rounded-full bg-[#F0A24C]/25 blur-3xl"
              />

              {!editorLoadError ? (
                <div className="relative select-none">
                  <img
                    src={MEDIA_URLS.editorPanel}
                    alt={content.editorAlt}
                    width={912}
                    height={700}
                    referrerPolicy="no-referrer"
                    onError={() => setEditorLoadError(true)}
                    className="w-full h-auto object-contain drop-shadow-[0_32px_64px_rgba(0,0,0,0.85)]"
                  />
                  {/* Gentle bottom-edge obsidian blend */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/55 to-transparent"
                  />
                </div>
              ) : (
                /* Fallback structured dark glass editor UI if external asset is unavailable */
                <div
                  className="rounded-2xl border border-[#F0A24C]/35 bg-[#151311]/95 p-5 shadow-[0_30px_70px_rgba(0,0,0,0.8)]"
                  style={{
                    transform: 'perspective(1200px) rotateY(-10deg) rotateX(6deg)',
                  }}
                >
                  <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2 text-xs text-[#ADADAD]">
                    <span>Widget Tree</span>
                    <span className="text-[#F0A24C]">Home Screen</span>
                  </div>
                  <div className="grid grid-cols-12 gap-4 text-xs font-mono-code">
                    <div className="col-span-4 space-y-1.5 text-[#ADADAD]">
                      <div className="rounded bg-[#F0A24C]/20 px-2 py-1 text-[#F0A24C]">
                        Home Screen
                      </div>
                      <div className="px-2 py-1">Hero Banner</div>
                      <div className="px-2 py-1">Action Dock</div>
                      <div className="px-2 py-1">Footer Canvas</div>
                    </div>
                    <div className="col-span-8 rounded-lg bg-[#0D0D0D] p-3 text-[#ADADAD]">
                      <p className="text-[#F0A24C]">export function HomeScreen() {'{'}</p>
                      <p className="pl-3 text-[#FAD199]">return &lt;Surface sync="all" /&gt;;</p>
                      <p className="text-[#F0A24C]">{'}'}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
