import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ShowcaseItem } from '../utils/i18n';

interface InfoDetailModalProps {
  showcaseItem: ShowcaseItem | null;
  linkDetail: { title: string; summary: string } | null;
  closeAria: string;
  onClose: () => void;
}

export function InfoDetailModal({
  showcaseItem,
  linkDetail,
  closeAria,
  onClose,
}: InfoDetailModalProps) {
  const isOpen = Boolean(showcaseItem || linkDetail);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#F0A24C]/30 bg-[#141210] shadow-[0_30px_90px_rgba(0,0,0,0.9)]">
        <button
          type="button"
          onClick={onClose}
          aria-label={closeAria}
          className="absolute top-4 end-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#0D0D0D]/80 text-[#ADADAD] backdrop-blur-md transition-colors hover:border-[#F0A24C]/50 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0A24C]"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {showcaseItem && (
          <div>
            <div className="aspect-[16/10] w-full bg-[#0D0D0D]">
              <img
                src={showcaseItem.image}
                alt={showcaseItem.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-4 p-6">
              <div>
                <p className="text-xs text-[#F0A24C]">{showcaseItem.subtitle}</p>
                <h2
                  id="detail-modal-title"
                  className="mt-1 text-xl font-medium text-white"
                >
                  {showcaseItem.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#ADADAD]">
                  {showcaseItem.caption}
                </p>
              </div>
              <pre
                dir="ltr"
                className="overflow-x-auto rounded-xl border border-white/10 bg-[#0D0D0D] p-4 font-mono-code text-xs leading-relaxed text-[#F3C58F]"
              >
                <code>{showcaseItem.codeSnippet}</code>
              </pre>
            </div>
          </div>
        )}

        {linkDetail && !showcaseItem && (
          <div className="p-6 sm:p-7 pe-14">
            <h2
              id="detail-modal-title"
              className="text-lg font-medium text-white"
            >
              {linkDetail.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#ADADAD]">
              {linkDetail.summary}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
