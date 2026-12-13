import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, FileDown, RotateCcw } from 'lucide-react';
import {
  STUDIO_BULLETS,
  UI_COPY,
  type BulletDecision,
  type Locale,
  type StudioMode,
} from '../data/content';
import { calculateStudioAtsScore } from '../utils/rovakLogic';
import {
  ArchitecturalHairline,
  EDITORIAL_EASE,
  EDITORIAL_SPRING,
  EditorialReveal,
  OdometerNumber,
} from './EditorialReveal';

interface CvStudioDeskProps {
  locale: Locale;
  onExportSample: () => void;
}

const BASE_ATS_SCORE = 82;

function EditorInkKeyword({
  text,
  variant,
  isRtl,
  animKey,
  prefersReduced,
}: {
  text: string;
  variant: 'pending' | 'accepted';
  isRtl: boolean;
  animKey: string;
  prefersReduced: boolean | null;
}) {
  const isAccepted = variant === 'accepted';
  return (
    <span
      className={`relative inline-block px-0.5 rounded-[2px] font-medium text-[#11100F] dark:text-[#F5F2EB] transition-colors duration-300 ${
        isAccepted
          ? 'bg-[#2D6A4F]/10 dark:bg-[#4EA67E]/15'
          : 'bg-[#FF4D1C]/10 dark:bg-[#FF4D1C]/18'
      }`}
    >
      <span>{text}</span>
      <motion.span
        key={animKey}
        aria-hidden="true"
        initial={prefersReduced ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.44, ease: EDITORIAL_EASE }}
        style={{ transformOrigin: isRtl ? 'right center' : 'left center' }}
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] ${
          isAccepted
            ? 'bg-[#2D6A4F] dark:bg-[#4EA67E]'
            : 'bg-[#FF4D1C]'
        }`}
      />
    </span>
  );
}

export function CvStudioDesk({ locale, onExportSample }: CvStudioDeskProps) {
  const copy = UI_COPY[locale].studio;
  const isRtl = locale === 'ar';
  const prefersReduced = useReducedMotion();
  const [mode, setMode] = useState<StudioMode>('balanced');
  const [decisions, setDecisions] = useState<Record<string, BulletDecision>>({
    nilepay: 'pending',
    qalam: 'pending',
  });

  const scoreInfo = calculateStudioAtsScore(
    BASE_ATS_SCORE,
    mode,
    decisions,
    STUDIO_BULLETS,
  );

  const allAccepted = scoreInfo.acceptedCount === scoreInfo.totalCount;
  const hasEdits = scoreInfo.acceptedCount > 0;

  const modes: { id: StudioMode; label: string }[] = [
    { id: 'fact-only', label: copy.modes['fact-only'] },
    { id: 'balanced', label: copy.modes.balanced },
    { id: 'ats-boost', label: copy.modes['ats-boost'] },
  ];

  const handleDecision = (id: string, next: BulletDecision) => {
    setDecisions((prev) => ({ ...prev, [id]: next }));
  };

  const handleAcceptAll = () => {
    const next: Record<string, BulletDecision> = {};
    for (const bullet of STUDIO_BULLETS) {
      next[bullet.id] = 'accepted';
    }
    setDecisions(next);
  };

  const handleReset = () => {
    const next: Record<string, BulletDecision> = {};
    for (const bullet of STUDIO_BULLETS) {
      next[bullet.id] = 'pending';
    }
    setDecisions(next);
  };

  const InlineArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="studio"
      className="scroll-mt-20 pt-16 sm:pt-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        {/* Section Header */}
        <EditorialReveal className="max-w-[680px] space-y-3">
          <p className="text-[13px] font-semibold text-[#FF4D1C]">{copy.kicker}</p>
          <h2
            className="font-display font-medium text-[#11100F] dark:text-[#F5F2EB] leading-[1.15]"
            style={{
              fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
              textWrap: 'balance',
            }}
          >
            {copy.title}
          </h2>
          <p className="text-[15.5px] leading-[1.65] text-[#57534E] dark:text-[#A8A29E]">
            {copy.subtitle}
          </p>
        </EditorialReveal>

        {/* Interactive Desk Surface */}
        <EditorialReveal delay={0.08}>
          <div
            data-testid="cv-studio-desk"
            className="mt-10 rounded-2xl bg-[#ECE7DC]/70 dark:bg-[#1A1816] border border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.12)] p-4 sm:p-6 lg:p-8"
          >
            {/* Desk Top Bar */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-5 border-b border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.10)]">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#FAF8F4] dark:bg-[#23201D] border border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.10)] inline-flex items-center justify-center shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4.5 14.5C4.5 11.2 6.8 8 9.2 8C10.9 8 12 9.4 13 11.3C14 9.4 15.1 8 16.8 8C19.2 8 21.5 11.2 21.5 14.5C21.5 16.7 20.1 18 18.4 18C16.7 18 15.5 16.7 13.7 13.7L12.3 11.4C10.9 13.9 9.7 18 7.6 18C5.9 18 4.5 16.7 4.5 14.5Z"
                      stroke="#1D84FF"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display font-semibold text-[19px] sm:text-[21px] text-[#11100F] dark:text-[#F5F2EB] leading-snug">
                    {copy.roleHeader}
                  </h3>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[13px] text-[#57534E] dark:text-[#A8A29E]">
                    <span dir="ltr" className="inline-block">{copy.companyHeader}</span>
                    <span aria-hidden="true">·</span>
                    <motion.span
                      key={`${scoreInfo.currentScore}-${scoreInfo.projectedScore}`}
                      initial={prefersReduced ? false : { scale: 1.06 }}
                      animate={{ scale: 1 }}
                      transition={EDITORIAL_SPRING}
                      data-testid="studio-ats-score"
                      dir="ltr"
                      className={`inline-flex items-center gap-1 font-semibold tabular-nums transition-colors duration-300 ${
                        allAccepted
                          ? 'text-[#2D6A4F] dark:text-[#4EA67E]'
                          : 'text-[#FF4D1C]'
                      }`}
                    >
                      <OdometerNumber value={scoreInfo.currentScore} suffix="%" />
                      <span aria-hidden="true">→</span>
                      <OdometerNumber value={scoreInfo.projectedScore} suffix="%" />
                      <span>{copy.atsLabel}</span>
                    </motion.span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <motion.button
                  type="button"
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  onClick={handleReset}
                  className="h-9 px-3 rounded-md text-[12.5px] font-medium text-[#57534E] dark:text-[#A8A29E] hover:text-[#11100F] dark:hover:text-[#F5F2EB] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{copy.resetDesk}</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={EDITORIAL_SPRING}
                  onClick={handleAcceptAll}
                  className="h-9 px-3.5 rounded-md border border-[#FF4D1C]/35 text-[12.5px] font-semibold text-[#FF4D1C] hover:bg-[#FF4D1C]/8 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copy.acceptAll}
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={EDITORIAL_SPRING}
                  onClick={onExportSample}
                  className="h-9 px-4 rounded-md bg-[#161513] dark:bg-[#F5F2EB] text-[#F5F2EB] dark:text-[#11100F] text-[12.5px] font-semibold hover:bg-[#2A2825] dark:hover:bg-[#ECE7DC] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>{copy.exportPdf}</span>
                </motion.button>
              </div>
            </div>

            {/* Segmented Mode Control + Mode Guidance */}
            <div className="py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div
                role="tablist"
                aria-label={locale === 'en' ? 'Tailoring intensity mode' : 'وضع تخصيص السيرة'}
                className="inline-grid grid-cols-3 p-1 rounded-xl bg-[#F5F2EB] dark:bg-[#11100F] border border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.12)] w-full sm:w-auto sm:min-w-[360px]"
              >
                {modes.map((item) => {
                  const active = mode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setMode(item.id)}
                      className={`relative h-9 px-4 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'text-[#F5F2EB] dark:text-[#11100F] font-semibold'
                          : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#11100F] dark:hover:text-[#F5F2EB]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="studio-mode-thumb"
                          transition={EDITORIAL_SPRING}
                          className="absolute inset-0 rounded-lg bg-[#161513] dark:bg-[#F5F2EB]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={`${locale}-${mode}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  className="text-[13px] text-[#57534E] dark:text-[#A8A29E]"
                >
                  {copy.modeHints[mode]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Warm Paper Manuscript Folio with Interactive Ink Border Elevation */}
            <div
              className={`rounded-xl bg-[#FAF8F4] dark:bg-[#23201D] border p-5 sm:p-8 lg:p-10 transition-colors duration-300 ${
                allAccepted
                  ? 'border-[#2D6A4F]/40 dark:border-[#4EA67E]/45'
                  : hasEdits
                    ? 'border-[#FF4D1C]/35 dark:border-[#FF4D1C]/40'
                    : 'border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.10)] hover:border-[rgba(17,16,15,0.22)] dark:hover:border-[rgba(245,242,235,0.22)]'
              }`}
            >
              {/* Folio Masthead */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-6 border-b border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.10)]">
                <div>
                  <h4 className="font-display font-semibold text-[28px] sm:text-[32px] leading-tight text-[#11100F] dark:text-[#F5F2EB]">
                    {copy.candidateName}
                  </h4>
                  <p className="mt-1 text-[14px] text-[#57534E] dark:text-[#A8A29E]">
                    {copy.candidateRole}
                  </p>
                </div>

                <div className="flex items-center gap-3 text-[13px] tabular-nums shrink-0">
                  <span className="text-[#57534E] dark:text-[#A8A29E]">
                    <span
                      dir="ltr"
                      data-testid="studio-accepted-count"
                      className={`inline-block font-semibold transition-colors ${
                        allAccepted
                          ? 'text-[#2D6A4F] dark:text-[#4EA67E]'
                          : 'text-[#FF4D1C]'
                      }`}
                    >
                      {scoreInfo.acceptedCount}/{scoreInfo.totalCount}
                    </span>{' '}
                    {copy.acceptedCounter}
                  </span>
                  <span className="text-[#8C867E]" aria-hidden="true">·</span>
                  <span
                    dir="ltr"
                    className={`font-semibold transition-colors ${
                      allAccepted
                        ? 'text-[#2D6A4F] dark:text-[#4EA67E]'
                        : 'text-[#11100F] dark:text-[#F5F2EB]'
                    }`}
                  >
                    <OdometerNumber value={scoreInfo.currentScore} suffix="%" /> {copy.atsLabel}
                  </span>
                </div>
              </div>

              {/* Experience Folio Section */}
              <div className="pt-6 space-y-8">
                <p className="text-[12px] font-semibold tracking-[0.08em] text-[#8C867E]">
                  {copy.experienceHeading}
                </p>

                {STUDIO_BULLETS.map((bullet, idx) => {
                  const variant = bullet.variants[mode];
                  const decision = decisions[bullet.id] ?? 'pending';

                  return (
                    <article
                      key={bullet.id}
                      className={`grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 ${
                        idx > 0
                          ? 'pt-8 border-t border-[rgba(17,16,15,0.08)] dark:border-[rgba(245,242,235,0.08)]'
                          : ''
                      }`}
                    >
                      {/* Manuscript Prose Column */}
                      <div className="lg:col-span-8 space-y-3">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h5 className="text-[15.5px] font-semibold text-[#11100F] dark:text-[#F5F2EB]">
                            {bullet.roleTitle[locale]}
                          </h5>
                          <span className="inline-block text-[12.5px] text-[#8C867E] tabular-nums">
                            {bullet.period[locale]}
                          </span>
                        </div>

                        <AnimatePresence mode="wait">
                          {decision === 'pending' && (
                            <motion.p
                              key={`pending-${bullet.id}-${mode}-${locale}`}
                              initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                              className="text-[15px] sm:text-[15.5px] leading-[1.75] text-[#11100F] dark:text-[#F5F2EB]"
                            >
                              <span className="line-through text-[#8C867E] dark:text-[#78716C] opacity-85">
                                {bullet.original[locale]}
                              </span>{' '}
                              <InlineArrow
                                className="inline w-4 h-4 text-[#FF4D1C] mx-1 -mt-0.5"
                                aria-hidden="true"
                              />{' '}
                              <span>
                                {variant.tailoredPrefix[locale]}
                                <EditorInkKeyword
                                  text={variant.highlightOne[locale]}
                                  variant="pending"
                                  isRtl={isRtl}
                                  animKey={`k1-p-${bullet.id}-${mode}-${locale}`}
                                  prefersReduced={prefersReduced}
                                />
                                {variant.tailoredMiddle[locale]}
                                <EditorInkKeyword
                                  text={variant.highlightTwo[locale]}
                                  variant="pending"
                                  isRtl={isRtl}
                                  animKey={`k2-p-${bullet.id}-${mode}-${locale}`}
                                  prefersReduced={prefersReduced}
                                />
                                {variant.tailoredSuffix[locale]}
                              </span>
                            </motion.p>
                          )}

                          {decision === 'accepted' && (
                            <motion.p
                              key={`accepted-${bullet.id}-${mode}-${locale}`}
                              initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                              className="text-[15px] sm:text-[15.5px] leading-[1.75] text-[#11100F] dark:text-[#F5F2EB]"
                            >
                              {variant.tailoredPrefix[locale]}
                              <EditorInkKeyword
                                text={variant.highlightOne[locale]}
                                variant="accepted"
                                isRtl={isRtl}
                                animKey={`k1-a-${bullet.id}-${mode}-${locale}`}
                                prefersReduced={prefersReduced}
                              />
                              {variant.tailoredMiddle[locale]}
                              <EditorInkKeyword
                                text={variant.highlightTwo[locale]}
                                variant="accepted"
                                isRtl={isRtl}
                                animKey={`k2-a-${bullet.id}-${mode}-${locale}`}
                                prefersReduced={prefersReduced}
                              />
                              {variant.tailoredSuffix[locale]}
                            </motion.p>
                          )}

                          {decision === 'kept' && (
                            <motion.p
                              key={`kept-${bullet.id}-${locale}`}
                              initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                              className="text-[15px] sm:text-[15.5px] leading-[1.75] text-[#57534E] dark:text-[#A8A29E]"
                            >
                              {bullet.original[locale]}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Margin Editorial Annotation Column with Morphing Action Badge */}
                      <motion.div
                        layout
                        transition={EDITORIAL_SPRING}
                        className={`lg:col-span-4 flex flex-col justify-between gap-3 rounded-xl border p-4 transition-colors duration-300 ${
                          decision === 'accepted'
                            ? 'bg-[#2D6A4F]/[0.06] dark:bg-[#4EA67E]/[0.08] border-[#2D6A4F]/25 dark:border-[#4EA67E]/30'
                            : 'bg-[#F5F2EB] dark:bg-[#1A1816] border-[rgba(17,16,15,0.08)] dark:border-[rgba(245,242,235,0.08)]'
                        }`}
                      >
                        <AnimatePresence mode="wait">
                          {decision === 'pending' && (
                            <motion.div
                              key="actions-pending"
                              initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                              className="flex flex-col justify-between gap-3 h-full"
                            >
                              <p className="text-[13px] leading-relaxed font-medium text-[#FF4D1C]">
                                <span dir="ltr" className="inline-block tabular-nums font-semibold">
                                  +{variant.matchDelta}%
                                </span>{' '}
                                <span>{copy.matchWord}</span>
                                <span aria-hidden="true"> · </span>
                                <span>{variant.annotationNote[locale]}</span>
                              </p>
                              <div className="flex flex-wrap items-center gap-2 pt-1">
                                <motion.button
                                  type="button"
                                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                                  onClick={() => handleDecision(bullet.id, 'kept')}
                                  className="h-9 px-3 rounded-md border border-[rgba(17,16,15,0.14)] dark:border-[rgba(245,242,235,0.16)] bg-[#FAF8F4] dark:bg-[#23201D] text-[12.5px] font-medium text-[#57534E] dark:text-[#A8A29E] hover:text-[#B9382C] dark:hover:text-[#E05A4E] transition-colors whitespace-nowrap cursor-pointer"
                                >
                                  {copy.keepOriginal}
                                </motion.button>
                                <motion.button
                                  type="button"
                                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                                  transition={EDITORIAL_SPRING}
                                  onClick={() => handleDecision(bullet.id, 'accepted')}
                                  aria-label={`${copy.accept} ${bullet.roleTitle[locale]}`}
                                  className="h-9 px-3.5 rounded-md bg-[#161513] dark:bg-[#F5F2EB] text-[#F5F2EB] dark:text-[#11100F] text-[12.5px] font-semibold hover:bg-[#2D6A4F] dark:hover:bg-[#4EA67E] dark:hover:text-[#11100F] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  <span>{copy.accept}</span>
                                </motion.button>
                              </div>
                            </motion.div>
                          )}

                          {decision === 'accepted' && (
                            <motion.div
                              key="actions-accepted"
                              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
                              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                              className="space-y-3"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#2D6A4F]/12 dark:bg-[#4EA67E]/18 text-[12.5px] font-semibold text-[#2D6A4F] dark:text-[#4EA67E]">
                                  <Check className="w-3.5 h-3.5" />
                                  <span>{copy.acceptedState}</span>
                                </span>
                                <motion.button
                                  type="button"
                                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                                  onClick={() => handleDecision(bullet.id, 'pending')}
                                  className="h-7 px-2.5 rounded-md border border-[rgba(17,16,15,0.14)] dark:border-[rgba(245,242,235,0.16)] text-[11.5px] font-medium text-[#57534E] dark:text-[#A8A29E] hover:text-[#11100F] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer"
                                >
                                  {copy.revert}
                                </motion.button>
                              </div>
                              <p className="text-[12.5px] text-[#57534E] dark:text-[#A8A29E]">
                                <span dir="ltr" className="inline-block tabular-nums font-medium">
                                  +{variant.matchDelta}%
                                </span>{' '}
                                <span>{copy.matchWord}</span>
                                <span aria-hidden="true"> · </span>
                                <span>{variant.annotationNote[locale]}</span>
                              </p>
                            </motion.div>
                          )}

                          {decision === 'kept' && (
                            <motion.div
                              key="actions-kept"
                              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
                              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                              className="space-y-3"
                            >
                              <p className="text-[13px] font-semibold text-[#B9382C] dark:text-[#E05A4E]">
                                {copy.keptState}
                              </p>
                              <p className="text-[12.5px] text-[#57534E] dark:text-[#A8A29E]">
                                {bullet.original[locale]}
                              </p>
                              <motion.button
                                type="button"
                                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                                onClick={() => handleDecision(bullet.id, 'pending')}
                                className="h-8 px-3 rounded-md border border-[rgba(17,16,15,0.14)] dark:border-[rgba(245,242,235,0.16)] text-[12px] font-medium text-[#11100F] dark:text-[#F5F2EB] hover:border-[#FF4D1C] transition-colors cursor-pointer"
                              >
                                {copy.restore}
                              </motion.button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>

      <ArchitecturalHairline isRtl={isRtl} />
    </section>
  );
}
