import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { UI_COPY, type Locale } from '../data/content';
import {
  formatReleaseDate,
  type LatestReleaseInfo,
} from '../utils/releaseClient';
import { BrandMark } from './BrandMark';
import { EDITORIAL_EASE } from './EditorialReveal';

interface EarlyAccessModalProps {
  open: boolean;
  locale: Locale;
  release: LatestReleaseInfo;
  onClose: () => void;
  onActionToast: (msg: string) => void;
}

export function EarlyAccessModal({
  open,
  locale,
  release,
  onClose,
  onActionToast,
}: EarlyAccessModalProps) {
  const copy = UI_COPY[locale];
  const [shaCopied, setShaCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const formattedDate = formatReleaseDate(release.publishedAt, locale);
  const isPublished = release.status === 'published' && release.arm64Url !== null;

  const handleCopySha = async () => {
    if (!release.sha256) return;
    try {
      await navigator.clipboard.writeText(release.sha256);
      setShaCopied(true);
      onActionToast(copy.modal.shaCopiedToast);
      window.setTimeout(() => setShaCopied(false), 2200);
    } catch {
      onActionToast(copy.modal.shaCopiedToast);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#11100F]/65 backdrop-blur-[2px] overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="w-full max-w-[510px] my-auto rounded-2xl bg-[#FAF8F4] dark:bg-[#1A1816] border border-[rgba(17,16,15,0.14)] dark:border-[rgba(245,242,235,0.14)] p-6 sm:p-7 space-y-5"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <BrandMark locale={locale} />
                <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-[#57534E] dark:text-[#A8A29E]">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ECE7DC] dark:bg-[#23201D] font-semibold text-[#11100F] dark:text-[#F5F2EB]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D1C]" aria-hidden="true" />
                    <span dir="ltr" className="tabular-nums">
                      {release.version}
                    </span>
                  </span>
                  {formattedDate && (
                    <span className="tabular-nums">
                      {copy.modal.publishedLabel} {formattedDate}
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={copy.modal.close}
                className="h-11 w-11 inline-flex items-center justify-center rounded-md border border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.12)] text-[#57534E] dark:text-[#A8A29E] hover:text-[#11100F] dark:hover:text-[#F5F2EB] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <h2
                id="download-modal-title"
                className="font-display font-semibold text-[26px] leading-tight text-[#11100F] dark:text-[#F5F2EB]"
              >
                {copy.modal.title}
              </h2>
              <p className="text-[14px] leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
                {copy.modal.subtitle}
              </p>
            </div>

            {isPublished && release.arm64Url ? (
              <div className="space-y-2.5">
                <a
                  href={release.arm64Url}
                  download
                  onClick={() => onActionToast(copy.toasts.downloadStarted)}
                  data-testid="modal-primary-apk-download"
                  className="w-full min-h-[54px] px-5 py-3 rounded-xl bg-[#161513] dark:bg-[#F5F2EB] text-[#F5F2EB] dark:text-[#11100F] hover:bg-[#2A2825] dark:hover:bg-[#ECE7DC] transition-colors flex items-center justify-between gap-3"
                >
                  <span className="inline-flex items-center gap-2.5 text-[14.5px] font-semibold">
                    <Download className="w-4 h-4 text-[#FF4D1C] shrink-0" />
                    <span>
                      {copy.modal.primaryCtaPrefix}{' '}
                      <span dir="ltr" className="inline-block tabular-nums">
                        {release.version}
                      </span>{' '}
                      <span dir="ltr" className="inline-block">
                        {copy.modal.primaryCtaSuffix}
                      </span>
                    </span>
                  </span>
                  <span
                    dir="ltr"
                    className="text-[11.5px] font-medium opacity-80 tabular-nums shrink-0"
                  >
                    ~{release.arm64SizeMb} · ARM64
                  </span>
                </a>

                <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[12px] text-[#57534E] dark:text-[#A8A29E]">
                  {release.fallbackUrl ? (
                    <a
                      href={release.fallbackUrl}
                      download
                      onClick={() => onActionToast(copy.toasts.downloadStarted)}
                      className="hover:text-[#11100F] dark:hover:text-[#F5F2EB] underline decoration-[rgba(17,16,15,0.25)] dark:decoration-[rgba(245,242,235,0.25)] underline-offset-4 transition-colors"
                    >
                      {copy.modal.fallbackLinkLabel}{' '}
                      <span dir="ltr" className="inline-block tabular-nums">
                        ({release.fallbackSizeMb})
                      </span>
                    </a>
                  ) : (
                    <span />
                  )}
                  <span dir="ltr" className="tabular-nums text-[#8C867E]">
                    {release.minAndroid} · {copy.modal.arm64Badge}
                  </span>
                </div>
              </div>
            ) : (
              <div
                data-testid="modal-preparing-release"
                className="rounded-xl bg-[#ECE7DC]/75 dark:bg-[#23201D] border border-[#FF4D1C]/35 p-4 space-y-2.5"
              >
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#FF4D1C] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-[13.5px] font-semibold text-[#11100F] dark:text-[#F5F2EB]">
                      {copy.modal.preparingTitle}
                    </p>
                    <p className="text-[12.5px] leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
                      {copy.modal.preparingBody}
                    </p>
                  </div>
                </div>
                <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={release.releasePageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#11100F] dark:text-[#F5F2EB] hover:text-[#FF4D1C] transition-colors"
                  >
                    <span>{copy.modal.releasesPageLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#FF4D1C]" />
                  </a>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF8F4] dark:bg-[#161513] border border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.12)] text-[11.5px] font-medium text-[#57534E] dark:text-[#A8A29E]">
                    <Smartphone className="w-3 h-3 text-[#8C867E]" />
                    <span>{copy.modal.iosBadge}</span>
                  </span>
                </div>
              </div>
            )}

            {/* 3-Step Android Install Micro-Guide */}
            <div className="rounded-xl bg-[#F5F2EB] dark:bg-[#11100F] border border-[rgba(17,16,15,0.08)] dark:border-[rgba(245,242,235,0.10)] p-4 space-y-2.5">
              <p className="text-[12px] font-semibold text-[#11100F] dark:text-[#F5F2EB]">
                {copy.modal.installTitle}
              </p>
              <ol className="space-y-2 text-[12.5px] leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
                {copy.modal.installSteps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span
                      dir="ltr"
                      className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#ECE7DC] dark:bg-[#23201D] text-[11px] font-semibold text-[#FF4D1C] tabular-nums shrink-0 mt-0.5"
                    >
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Checksum Verification + Trust Line */}
            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#ECE7DC]/60 dark:bg-[#23201D] px-3 py-2 text-[11.5px]">
                <span className="inline-flex items-center gap-1.5 text-[#2D6A4F] dark:text-[#4EA67E] font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{copy.modal.trustLine}</span>
                </span>

                <div className="flex items-center gap-3">
                  {release.sha256 && (
                    <button
                      type="button"
                      onClick={handleCopySha}
                      className="inline-flex items-center gap-1 font-medium text-[#11100F] dark:text-[#F5F2EB] hover:text-[#FF4D1C] transition-colors cursor-pointer"
                    >
                      {shaCopied ? (
                        <Check className="w-3 h-3 text-[#2D6A4F] dark:text-[#4EA67E]" />
                      ) : (
                        <Copy className="w-3 h-3 text-[#FF4D1C]" />
                      )}
                      <span>{copy.modal.copyShaLabel}</span>
                    </button>
                  )}
                  {release.checksumsUrl && (
                    <a
                      href={release.checksumsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#57534E] dark:text-[#A8A29E] hover:text-[#11100F] dark:hover:text-[#F5F2EB] transition-colors"
                    >
                      <span>{copy.modal.checksumsLinkLabel}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              {release.sha256 && (
                <p
                  dir="ltr"
                  className="text-[11px] text-[#8C867E] tabular-nums truncate px-1"
                  title={release.sha256}
                >
                  SHA-256 (ARM64): {release.sha256}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
