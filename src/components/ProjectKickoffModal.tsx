import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { DEVELOPER_PROFILE, type Language, type TranslationContent } from '../utils/i18n';
import { DISCOUNT_CODE } from '../utils/offer';
import { formatTelHref, validateProjectBrief } from '../utils/validation';

interface ProjectKickoffModalProps {
  open: boolean;
  lang: Language;
  content: TranslationContent['modal'];
  onClose: () => void;
  onClaimDiscount: () => void;
}

export function ProjectKickoffModal({
  open,
  lang,
  content,
  onClose,
  onClaimDiscount,
}: ProjectKickoffModalProps) {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['Web App']);
  const [idea, setIdea] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setSelectedPlatforms([content.platforms[0]]);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, content.platforms, onClose]);

  if (!open) return null;

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((item) => item !== platform)
        : [...prev, platform]
    );
    if (error) setError(null);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateProjectBrief(idea, email, selectedPlatforms, lang);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }
    setError(null);
    setSubmittedEmail(email.trim());
    onClaimDiscount();
  };

  const handleReset = () => {
    setSubmittedEmail(null);
    setIdea('');
    setEmail('');
    setError(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="kickoff-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-[#F0A24C]/30 bg-[#141210] p-6 sm:p-7 shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
        <button
          type="button"
          onClick={onClose}
          aria-label={content.closeAria}
          className="absolute top-4 end-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#ADADAD] transition-colors hover:border-[#F0A24C]/50 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0A24C]"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {!submittedEmail ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="pe-10">
              <h2
                id="kickoff-modal-title"
                className="text-xl font-medium text-white"
              >
                {content.title}
              </h2>
              <p className="mt-1.5 text-sm text-[#ADADAD]">{content.subtitle}</p>
            </div>

            <div>
              <span className="block text-xs font-medium text-[#ADADAD]">
                {content.platformLabel}
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {content.platforms.map((platform) => {
                  const active = selectedPlatforms.includes(platform);
                  return (
                    <button
                      key={platform}
                      type="button"
                      onClick={() => togglePlatform(platform)}
                      aria-pressed={active}
                      className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors min-h-[40px] cursor-pointer ${
                        active
                          ? 'border-[#F0A24C] bg-[#1D1510] text-[#FAD199]'
                          : 'border-white/10 bg-white/[0.03] text-[#ADADAD] hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {platform}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="kickoff-idea"
                className="block text-xs font-medium text-[#ADADAD]"
              >
                {content.ideaLabel}
              </label>
              <textarea
                id="kickoff-idea"
                rows={3}
                value={idea}
                onChange={(e) => {
                  setIdea(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={content.ideaPlaceholder}
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-white placeholder-[#717171] focus:border-[#F0A24C]/65 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="kickoff-email"
                className="block text-xs font-medium text-[#ADADAD]"
              >
                {content.emailLabel}
              </label>
              <input
                id="kickoff-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={content.emailPlaceholder}
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-white placeholder-[#717171] focus:border-[#F0A24C]/65 focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-[#F59E0B]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="shipcraft-cta-btn w-full rounded-xl px-5 py-3 text-sm font-medium text-white min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0A24C]"
            >
              {content.launchButton}
            </button>
          </form>
        ) : (
          <div className="space-y-4 py-3 text-center">
            <CheckCircle2
              className="mx-auto h-10 w-10 text-[#F0A24C]"
              aria-hidden="true"
            />
            <h2
              id="kickoff-modal-title"
              className="text-xl font-medium text-white"
            >
              {content.launchedTitle}
            </h2>
            <p className="text-sm text-[#ADADAD]">
              {content.launchedBody}{' '}
              <span className="font-medium text-white">{submittedEmail}</span>
            </p>
            <p className="font-mono-code text-xs text-[#F0A24C]">
              {DISCOUNT_CODE} · 20% OFF
            </p>
            <div className="rounded-xl border border-white/10 bg-[#0D0D0D] p-3.5 text-xs text-[#ADADAD]">
              <p className="font-medium text-[#F3C58F]">
                {DEVELOPER_PROFILE.nameEn} · {DEVELOPER_PROFILE.nameAr}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono-code">
                <a
                  href={formatTelHref(DEVELOPER_PROFILE.phone)}
                  dir="ltr"
                  className="text-white hover:text-[#F0A24C]"
                >
                  {DEVELOPER_PROFILE.phone}
                </a>
                <span aria-hidden="true" className="text-[#717171]">
                  ·
                </span>
                <a
                  href={`mailto:${DEVELOPER_PROFILE.email}`}
                  dir="ltr"
                  className="text-white hover:text-[#F0A24C]"
                >
                  {DEVELOPER_PROFILE.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center rounded-xl border border-[#F0A24C]/40 bg-[#1D1510] px-5 py-2.5 text-xs font-medium text-[#FAD199] hover:border-[#F0A24C] min-h-[40px] cursor-pointer"
            >
              {content.resetButton}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
