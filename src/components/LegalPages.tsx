import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, Trash2 } from 'lucide-react';
import { UI_COPY, type Locale } from '../data/content';
import type { AppRoute } from '../utils/rovakLogic';
import { ArchitecturalHairline, EditorialReveal } from './EditorialReveal';

interface LegalPageProps {
  route: '/privacy' | '/delete-account';
  locale: Locale;
  onNavigate: (route: AppRoute) => void;
}

export function LegalPage({ route, locale, onNavigate }: LegalPageProps) {
  const isRtl = locale === 'ar';
  const copy = UI_COPY[locale].legal;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    target: AppRoute,
  ) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <article className="py-12 sm:py-16">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#57534E] dark:text-[#A8A29E] hover:text-[#11100F] dark:hover:text-[#F5F2EB] transition-colors"
          >
            <BackArrow className="w-4 h-4 text-[#FF4D1C]" />
            <span>{copy.backHome}</span>
          </a>

          <span className="text-[12px] text-[#8C867E] tabular-nums">
            {copy.effectiveDate}
          </span>
        </div>

        <ArchitecturalHairline isRtl={isRtl} />

        {route === '/privacy' ? (
          <EditorialReveal className="space-y-8">
            <header className="space-y-3">
              <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#FF4D1C]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{copy.privacy.kicker}</span>
              </p>
              <h1
                className="font-display font-medium text-[#11100F] dark:text-[#F5F2EB] leading-[1.12]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)' }}
              >
                {copy.privacy.title}
              </h1>
              <p className="text-[15.5px] leading-[1.7] text-[#57534E] dark:text-[#A8A29E]">
                {copy.privacy.intro}
              </p>
            </header>

            <ArchitecturalHairline isRtl={isRtl} />

            <div className="divide-y divide-[rgba(17,16,15,0.10)] dark:divide-[rgba(245,242,235,0.12)]">
              {copy.privacy.sections.map((section) => (
                <section key={section.heading} className="py-6 space-y-2.5">
                  <h2 className="font-display font-semibold text-[20px] text-[#11100F] dark:text-[#F5F2EB]">
                    {section.heading}
                  </h2>
                  <p className="text-[14.5px] leading-[1.75] text-[#57534E] dark:text-[#A8A29E]">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>

            <div className="rounded-xl bg-[#FAF8F4] dark:bg-[#1A1816] border border-[rgba(17,16,15,0.12)] dark:border-[rgba(245,242,235,0.12)] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-[14px] text-[#57534E] dark:text-[#A8A29E]">
                hello@rovak.app
              </p>
              <a
                href="/delete-account"
                onClick={(e) => handleNavClick(e, '/delete-account')}
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-md bg-[#161513] dark:bg-[#F5F2EB] text-[#F5F2EB] dark:text-[#11100F] text-[13px] font-semibold hover:bg-[#2A2825] dark:hover:bg-[#ECE7DC] transition-colors"
              >
                {copy.privacy.deleteLinkLabel}
              </a>
            </div>
          </EditorialReveal>
        ) : (
          <EditorialReveal className="space-y-8">
            <header className="space-y-3">
              <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#B9382C] dark:text-[#E05A4E]">
                <Trash2 className="w-4 h-4 shrink-0" />
                <span>{copy.deleteAccount.kicker}</span>
              </p>
              <h1
                className="font-display font-medium text-[#11100F] dark:text-[#F5F2EB] leading-[1.12]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)' }}
              >
                {copy.deleteAccount.title}
              </h1>
              <p className="text-[15.5px] leading-[1.7] text-[#57534E] dark:text-[#A8A29E]">
                {copy.deleteAccount.intro}
              </p>
            </header>

            <ArchitecturalHairline isRtl={isRtl} />

            <section className="rounded-2xl bg-[#FAF8F4] dark:bg-[#1A1816] border border-[rgba(17,16,15,0.12)] dark:border-[rgba(245,242,235,0.12)] p-6 space-y-4">
              <h2 className="font-display font-semibold text-[21px] text-[#11100F] dark:text-[#F5F2EB]">
                {copy.deleteAccount.inAppTitle}
              </h2>
              <ol className="space-y-3 text-[14.5px] leading-[1.7] text-[#57534E] dark:text-[#A8A29E]">
                {copy.deleteAccount.inAppSteps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3">
                    <span
                      dir="ltr"
                      className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#ECE7DC] dark:bg-[#23201D] text-[12px] font-semibold text-[#FF4D1C] tabular-nums shrink-0 mt-0.5"
                    >
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-3 py-2">
              <h2 className="font-display font-semibold text-[20px] text-[#11100F] dark:text-[#F5F2EB]">
                {copy.deleteAccount.webFallbackTitle}
              </h2>
              <p className="text-[14.5px] leading-[1.75] text-[#57534E] dark:text-[#A8A29E]">
                {copy.deleteAccount.webFallbackBody}
              </p>
            </section>

            <ArchitecturalHairline isRtl={isRtl} />

            <section className="space-y-4">
              <h2 className="font-display font-semibold text-[20px] text-[#11100F] dark:text-[#F5F2EB]">
                {copy.deleteAccount.dataScopeTitle}
              </h2>
              <ul className="space-y-2 text-[14.5px] leading-[1.7] text-[#57534E] dark:text-[#A8A29E]">
                {copy.deleteAccount.deletedItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF4D1C] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="rounded-xl bg-[#ECE7DC]/70 dark:bg-[#1A1816] border border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.12)] p-4 text-[13.5px] font-medium text-[#11100F] dark:text-[#F5F2EB]">
                {copy.deleteAccount.retentionNote}
              </p>
            </section>

            <div className="pt-2">
              <a
                href="/privacy"
                onClick={(e) => handleNavClick(e, '/privacy')}
                className="text-[13.5px] font-medium text-[#11100F] dark:text-[#F5F2EB] underline decoration-[#FF4D1C] underline-offset-4"
              >
                {copy.deleteAccount.privacyLinkLabel}
              </a>
            </div>
          </EditorialReveal>
        )}
      </div>
    </article>
  );
}
