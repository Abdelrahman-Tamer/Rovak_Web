import type { MouseEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Clock, Download, ExternalLink, Smartphone } from 'lucide-react';
import { UI_COPY, type Locale } from '../data/content';
import type { LatestReleaseInfo } from '../utils/releaseClient';
import type { AppRoute } from '../utils/rovakLogic';
import { BrandMark } from './BrandMark';
import {
  ArchitecturalHairline,
  EDITORIAL_EASE,
  EDITORIAL_SPRING,
  EditorialReveal,
} from './EditorialReveal';

interface FinalCtaFooterProps {
  locale: Locale;
  release: LatestReleaseInfo;
  showCtaSection?: boolean;
  onOpenEarlyAccess: () => void;
  onToggleLocale: () => void;
  onFooterToast: (message: string) => void;
  onJumpToSection: (sectionId: string) => void;
  onNavigateRoute: (route: AppRoute) => void;
}

export function FinalCtaFooter({
  locale,
  release,
  showCtaSection = true,
  onOpenEarlyAccess,
  onToggleLocale,
  onFooterToast,
  onJumpToSection,
  onNavigateRoute,
}: FinalCtaFooterProps) {
  const copy = UI_COPY[locale];
  const isRtl = locale === 'ar';
  const prefersReduced = useReducedMotion();
  const isPublished = release.status === 'published' && release.arm64Url !== null;

  const handleRouteClick = (
    e: MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    e.preventDefault();
    onNavigateRoute(route);
  };

  return (
    <>
      {showCtaSection && (
        <section className="py-20 sm:py-24">
          <EditorialReveal className="max-w-[720px] mx-auto px-4 sm:px-6 text-center space-y-6">
            <div className="flex flex-col items-center gap-3">
              <motion.div
                initial={prefersReduced ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.56, ease: EDITORIAL_EASE }}
                className="w-[28px] h-[2px] bg-[#FF4D1C] mx-auto"
                aria-hidden="true"
              />
              <span
                data-testid="footer-release-pill"
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECE7DC]/80 dark:bg-[#1A1816] border border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.12)] text-[12px] font-medium text-[#57534E] dark:text-[#A8A29E]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D1C]" aria-hidden="true" />
                <span>{copy.cta.latestReleasePrefix}</span>
                <span dir="ltr" className="font-semibold text-[#11100F] dark:text-[#F5F2EB] tabular-nums">
                  {release.version}
                </span>
              </span>
            </div>

            <h2
              className="font-display font-medium text-[#11100F] dark:text-[#F5F2EB] leading-[1.12]"
              style={{
                fontSize: 'clamp(2.1rem, 4vw, 3.35rem)',
                textWrap: 'balance',
              }}
            >
              {copy.cta.title}
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#57534E] dark:text-[#A8A29E] max-w-[48ch] mx-auto">
              {copy.cta.subtitle}
            </p>

            {isPublished && release.arm64Url ? (
              <>
                <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <motion.a
                    href={release.arm64Url}
                    download
                    onClick={() => onFooterToast(copy.toasts.downloadStarted)}
                    whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                    transition={EDITORIAL_SPRING}
                    className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 rounded-md bg-[#161513] dark:bg-[#F5F2EB] text-[#F5F2EB] dark:text-[#11100F] text-[14px] font-semibold hover:bg-[#2A2825] dark:hover:bg-[#ECE7DC] transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4 text-[#FF4D1C]" />
                    <span>
                      {copy.cta.downloadPrimary}{' '}
                      <span dir="ltr" className="inline-block tabular-nums">
                        {release.version}
                      </span>{' '}
                      <span dir="ltr" className="inline-block">
                        (.apk)
                      </span>
                    </span>
                  </motion.a>

                  <motion.button
                    type="button"
                    whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                    onClick={onOpenEarlyAccess}
                    className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-md border border-[rgba(17,16,15,0.16)] dark:border-[rgba(245,242,235,0.18)] bg-[#FAF8F4] dark:bg-[#1A1816] text-[#11100F] dark:text-[#F5F2EB] text-[13.5px] font-medium hover:border-[#FF4D1C]/60 transition-colors cursor-pointer"
                  >
                    {copy.cta.downloadOptions}
                  </motion.button>
                </div>

                <p dir="ltr" className="text-[12px] text-[#8C867E] tabular-nums">
                  ~{release.arm64SizeMb} · {copy.cta.downloadMetaSuffix}
                </p>
              </>
            ) : (
              <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
                <motion.button
                  type="button"
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  onClick={onOpenEarlyAccess}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 rounded-md bg-[#161513] dark:bg-[#F5F2EB] text-[#F5F2EB] dark:text-[#11100F] text-[14px] font-semibold hover:bg-[#2A2825] dark:hover:bg-[#ECE7DC] transition-colors cursor-pointer"
                >
                  <Clock className="w-4 h-4 text-[#FF4D1C]" />
                  <span>{copy.cta.viewReleasesBtn}</span>
                </motion.button>
              </div>
            )}

            {/* Honest Platform Release Status Panel */}
            <div
              data-testid="platform-release-status-panel"
              className="max-w-[540px] mx-auto rounded-2xl bg-[#FAF8F4] dark:bg-[#1A1816] border border-[rgba(17,16,15,0.12)] dark:border-[rgba(245,242,235,0.12)] p-4 sm:p-5 text-start space-y-3"
            >
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#8C867E]">
                {copy.cta.releasePanelTitle}
              </p>
              <div className="divide-y divide-[rgba(17,16,15,0.08)] dark:divide-[rgba(245,242,235,0.08)]">
                <div className="pb-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#11100F] dark:text-[#F5F2EB]">
                      {copy.cta.androidLabel}{' '}
                      <span dir="ltr" className="text-[#FF4D1C] tabular-nums">
                        ({release.version})
                      </span>
                    </p>
                    <p className="text-[12.5px] text-[#57534E] dark:text-[#A8A29E]">
                      {isPublished ? copy.cta.androidReady : copy.cta.androidPreparing}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#ECE7DC] dark:bg-[#23201D] text-[#11100F] dark:text-[#F5F2EB] tabular-nums">
                    {release.minAndroid}
                  </span>
                </div>

                <div className="pt-3 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#11100F] dark:text-[#F5F2EB]">
                    <Smartphone className="w-4 h-4 text-[#8C867E]" />
                    <span>{copy.cta.iosLabel}</span>
                  </span>
                  <span className="text-[11.5px] font-semibold px-2.5 py-1 rounded-full border border-[rgba(17,16,15,0.12)] dark:border-[rgba(245,242,235,0.14)] text-[#57534E] dark:text-[#A8A29E]">
                    {copy.cta.iosComingSoon}
                  </span>
                </div>
              </div>
            </div>
          </EditorialReveal>
        </section>
      )}

      <ArchitecturalHairline isRtl={isRtl} />

      {/* Minimal Editorial Footer */}
      <footer className="py-10 bg-[#F5F2EB] dark:bg-[#11100F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1.5">
            <BrandMark locale={locale} />
            <p className="text-[13px] text-[#57534E] dark:text-[#A8A29E]">
              {copy.footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] font-medium text-[#57534E] dark:text-[#A8A29E]">
            <a
              href="/#studio"
              onClick={(e) => {
                e.preventDefault();
                onJumpToSection('studio');
              }}
              className="hover:text-[#11100F] dark:hover:text-[#F5F2EB] transition-colors"
            >
              {copy.footer.links.features}
            </a>
            <a
              href="/privacy"
              onClick={(e) => handleRouteClick(e, '/privacy')}
              className="hover:text-[#11100F] dark:hover:text-[#F5F2EB] transition-colors"
            >
              {copy.footer.links.privacy}
            </a>
            <a
              href="/delete-account"
              onClick={(e) => handleRouteClick(e, '/delete-account')}
              className="hover:text-[#11100F] dark:hover:text-[#F5F2EB] transition-colors"
            >
              {copy.footer.links.deleteAccount}
            </a>
            <a
              href={release.releasePageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#11100F] dark:hover:text-[#F5F2EB] transition-colors"
            >
              <span>{copy.footer.links.github}</span>
              <ExternalLink className="w-3 h-3 text-[#FF4D1C]" />
            </a>
            <button
              type="button"
              onClick={() => onFooterToast(copy.toasts.contactInfo)}
              className="hover:text-[#11100F] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer"
            >
              {copy.footer.links.contact}
            </button>
            <button
              type="button"
              onClick={onToggleLocale}
              className="text-[#11100F] dark:text-[#F5F2EB] underline decoration-[#FF4D1C] underline-offset-4 cursor-pointer"
            >
              {copy.footer.bilingualReminder} {locale === 'en' ? 'العربية' : 'English'}
            </button>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-[rgba(17,16,15,0.08)] dark:border-[rgba(245,242,235,0.08)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[12px] text-[#8C867E]">
          <span>{copy.footer.copyright}</span>
          <span>{copy.footer.cities}</span>
        </div>
      </footer>
    </>
  );
}
