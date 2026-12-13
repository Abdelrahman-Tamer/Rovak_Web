import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  FilePenLine,
  GitBranch,
  Radar,
  User,
} from 'lucide-react';
import {
  RADAR_JOBS,
  UI_COPY,
  type Locale,
  type RadarFilter,
  type RadarJob,
} from '../data/content';
import { filterRadarJobs, getTopSignalJob } from '../utils/rovakLogic';
import { BrandMark } from './BrandMark';
import {
  EDITORIAL_EASE,
  EDITORIAL_SPRING,
  PaperSheenSurface,
} from './EditorialReveal';

interface RadarPhonePreviewProps {
  locale: Locale;
  onJumpToSection: (sectionId: string) => void;
}

function CompanyMark({ mark }: { mark: RadarJob['logoMark'] }) {
  switch (mark) {
    case 'meta':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4.5 14.5C4.5 11.2 6.8 8 9.2 8C10.9 8 12 9.4 13 11.3C14 9.4 15.1 8 16.8 8C19.2 8 21.5 11.2 21.5 14.5C21.5 16.7 20.1 18 18.4 18C16.7 18 15.5 16.7 13.7 13.7L12.3 11.4C10.9 13.9 9.7 18 7.6 18C5.9 18 4.5 16.7 4.5 14.5Z"
            stroke="#1D84FF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'google':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M21 12.2C21 11.5 20.9 10.9 20.8 10.3H12V13.9H17.1C16.9 15 16.2 16 15.2 16.6V19H18.2C20 17.3 21 15 21 12.2Z" fill="#4285F4" />
          <path d="M12 21.4C14.5 21.4 16.7 20.5 18.2 19L15.2 16.6C14.4 17.2 13.3 17.5 12 17.5C9.5 17.5 7.4 15.9 6.7 13.7H3.6V16.1C5.1 19.2 8.3 21.4 12 21.4Z" fill="#34A853" />
          <path d="M6.7 13.7C6.5 13.1 6.4 12.6 6.4 12C6.4 11.4 6.5 10.9 6.7 10.3V7.9H3.6C2.9 9.2 2.6 10.5 2.6 12C2.6 13.5 2.9 14.8 3.6 16.1L6.7 13.7Z" fill="#FBBC05" />
          <path d="M12 6.5C13.4 6.5 14.6 7 15.6 7.9L18.3 5.2C16.7 3.7 14.5 2.8 12 2.8C8.3 2.8 5.1 4.9 3.6 7.9L6.7 10.3C7.4 8.1 9.5 6.5 12 6.5Z" fill="#EA4335" />
        </svg>
      );
    case 'microsoft':
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="7.2" height="7.2" fill="#F25022" />
          <rect x="10.8" y="2" width="7.2" height="7.2" fill="#7FBA00" />
          <rect x="2" y="10.8" width="7.2" height="7.2" fill="#00A4EF" />
          <rect x="10.8" y="10.8" width="7.2" height="7.2" fill="#FFB900" />
        </svg>
      );
    case 'linear':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" className="fill-[#11100F] dark:fill-[#F5F2EB]" />
          <path d="M6.5 14.5L14.5 6.5M9 17.5L17.5 9" className="stroke-[#F5F2EB] dark:stroke-[#11100F]" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'paymob':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="7" height="12" rx="1.8" fill="#0066F5" />
          <rect x="13" y="6" width="7" height="12" rx="1.8" fill="#00B8D9" />
        </svg>
      );
    case 'careem':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="#2D6A4F" />
          <path d="M8.5 13C9.4 14.6 10.6 15.3 12 15.3C13.4 15.3 14.6 14.6 15.5 13" stroke="#FAF8F4" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
  }
}

export function RadarPhonePreview({ locale, onJumpToSection }: RadarPhonePreviewProps) {
  const copy = UI_COPY[locale].hero;
  const isRtl = locale === 'ar';
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<RadarFilter>('all');
  const [viewMode, setViewMode] = useState<'list' | 'deck'>('list');
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    RADAR_JOBS.filter((j) => j.defaultSaved).map((j) => j.id),
  );

  const topSignal = getTopSignalJob(RADAR_JOBS, activeFilter);
  const filteredJobs = filterRadarJobs(RADAR_JOBS, activeFilter).filter(
    (job) => job.id !== topSignal?.id,
  );

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const filterButtons: { id: RadarFilter; label: string }[] = [
    { id: 'all', label: copy.filters.all },
    { id: 'high-match', label: copy.filters['high-match'] },
    { id: 'remote', label: copy.filters.remote },
    { id: 'mena', label: copy.filters.mena },
  ];

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div
      data-testid="radar-phone-preview"
      className="w-full max-w-[392px] mx-auto lg:ms-auto lg:me-0 rounded-[32px] p-[8px] bg-[#161513] dark:bg-[#23201D] border border-[rgba(17,16,15,0.16)] dark:border-[rgba(245,242,235,0.14)]"
    >
      <div className="rounded-[24px] bg-[#F5F2EB] dark:bg-[#11100F] overflow-hidden border border-[rgba(17,16,15,0.08)] dark:border-[rgba(245,242,235,0.08)]">
        {/* Android Status Chrome */}
        <div
          className="px-5 pt-3 pb-1.5 flex items-center justify-between text-[11px] font-medium text-[#57534E] dark:text-[#A8A29E] tabular-nums"
          dir="ltr"
        >
          <span>09:41</span>
          <span className="w-12 h-1 rounded-full bg-[#11100F]/15 dark:bg-[#F5F2EB]/15" aria-hidden="true" />
          <span className="flex items-center gap-1.5">
            <span>5G</span>
            <span className="inline-block w-4 h-2 rounded-[2px] border border-current p-[1px]">
              <span className="block w-full h-full bg-current" />
            </span>
          </span>
        </div>

        {/* App Top Header */}
        <div className="px-4 pt-2 pb-3 flex items-center justify-between gap-2">
          <BrandMark locale={locale} compact subtitle={UI_COPY[locale].brandSubtitle} />
          <span className="text-[11px] font-medium text-[#57534E] dark:text-[#A8A29E] px-2.5 py-1 rounded-full border border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.12)] bg-[#FAF8F4] dark:bg-[#1A1816] whitespace-nowrap">
            {copy.sourcesCount}
          </span>
        </div>

        {/* Greeting & Meta */}
        <div className="px-4 pb-3">
          <p className="font-display text-[22px] leading-tight text-[#11100F] dark:text-[#F5F2EB]">
            <span className="font-normal">{copy.radarGreetingPrefix} </span>
            <span className="font-semibold">{copy.radarUser}</span>
          </p>
          <p className="mt-1 text-[12px] text-[#57534E] dark:text-[#A8A29E] tabular-nums">
            <span className="font-semibold text-[#11100F] dark:text-[#F5F2EB]">
              {filteredJobs.length + (topSignal ? 1 : 0)}
            </span>{' '}
            {copy.radarMeta}
          </p>
        </div>

        {/* Interactive Filter Bar with Shared-Element Sliding Pill */}
        <div
          role="tablist"
          aria-label={locale === 'en' ? 'Filter radar opportunities' : 'تصفية فرص الرادار'}
          className="px-4 pb-3.5 flex items-center gap-1.5 overflow-x-auto"
        >
          {filterButtons.map((btn) => {
            const active = activeFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(btn.id)}
                className={`relative px-3 py-1.5 rounded-lg text-[11.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#F5F2EB] dark:text-[#11100F]'
                    : 'bg-[#ECE7DC] dark:bg-[#1A1816] text-[#57534E] dark:text-[#A8A29E] hover:text-[#11100F] dark:hover:text-[#F5F2EB]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="radar-filter-pill"
                    transition={EDITORIAL_SPRING}
                    className="absolute inset-0 rounded-lg bg-[#161513] dark:bg-[#F5F2EB]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{btn.label}</span>
              </button>
            );
          })}
        </div>

        {/* High-Contrast #161513 Top Signal Card with Matte Paper-Light Pointer Sheen */}
        <AnimatePresence mode="wait">
          {topSignal && (
            <motion.div
              key={`${locale}-${topSignal.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="px-4 pb-3.5"
            >
              <PaperSheenSurface
                radius={240}
                className="rounded-[20px] bg-[#161513] dark:bg-[#1B1917] text-[#F5F2EB] p-4 border border-[rgba(245,242,235,0.08)] dark:border-[#FF4D1C]/35"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#FF4D1C]">
                      <span>{copy.topSignal}</span>
                    </div>
                    <h3 className="mt-1.5 font-display font-semibold text-[18px] leading-snug text-[#F5F2EB]">
                      {topSignal.title[locale]}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11.5px] text-[#A8A29E]">
                      <span className="inline-flex items-center">
                        <CompanyMark mark={topSignal.logoMark} />
                      </span>
                      <span dir="ltr" className="inline-block text-[#F5F2EB]/90 font-medium">
                        {topSignal.company}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{topSignal.location[locale]}</span>
                      <span aria-hidden="true">·</span>
                      <span dir="ltr" className="inline-block tabular-nums font-medium text-[#F5F2EB]/90">
                        {topSignal.salary}
                      </span>
                    </div>
                  </div>

                  <div className="text-end shrink-0">
                    <p className="text-[10px] text-[#8C867E] whitespace-nowrap">
                      <span>{copy.viaPrefix}</span>{' '}
                      <span dir="ltr" className="inline-block">
                        {topSignal.source}
                      </span>
                    </p>
                    <p
                      dir="ltr"
                      className="mt-1 font-display font-semibold text-[28px] leading-none text-[#F5F2EB] inline-block tabular-nums"
                    >
                      {topSignal.match}%
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-[#A8A29E]">{copy.matchLabel}</p>
                    <div className="mt-1.5 h-[2px] w-full bg-[#FF4D1C]" />
                  </div>
                </div>

                <div className="mt-3.5 pt-3 border-t border-[rgba(245,242,235,0.10)] flex items-center justify-between gap-2">
                  <motion.button
                    type="button"
                    whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                    transition={EDITORIAL_SPRING}
                    onClick={() => onJumpToSection('studio')}
                    className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF8F4] text-[#11100F] text-[12px] font-semibold hover:bg-[#ECE7DC] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>{copy.tailorCv}</span>
                    <ArrowIcon
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isRtl
                          ? 'group-hover:-translate-x-0.5'
                          : 'group-hover:translate-x-0.5'
                      }`}
                    />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                    onClick={() => toggleSave(topSignal.id)}
                    aria-pressed={savedIds.includes(topSignal.id)}
                    className={`inline-flex items-center gap-1 text-[12px] font-medium px-2 py-1 rounded-md transition-colors cursor-pointer ${
                      savedIds.includes(topSignal.id)
                        ? 'text-[#FF4D1C]'
                        : 'text-[#A8A29E] hover:text-[#F5F2EB]'
                    }`}
                  >
                    {savedIds.includes(topSignal.id) ? (
                      <BookmarkCheck className="w-3.5 h-3.5" />
                    ) : (
                      <Bookmark className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {savedIds.includes(topSignal.id) ? copy.savedLabel : copy.saveLabel}
                    </span>
                  </motion.button>
                </div>
              </PaperSheenSurface>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Latest Opportunities Header + List/Deck Switcher with Shared-Element Pill */}
        <div className="px-4 pb-2 flex items-center justify-between gap-2">
          <p className="font-display font-semibold text-[15px] text-[#11100F] dark:text-[#F5F2EB] tabular-nums">
            {copy.latestOpportunities}{' '}
            <span className="font-body text-[12px] font-normal text-[#8C867E]">
              ({filteredJobs.length})
            </span>
          </p>

          <div className="inline-flex items-center p-0.5 rounded-lg bg-[#ECE7DC] dark:bg-[#1A1816] border border-[rgba(17,16,15,0.08)] dark:border-[rgba(245,242,235,0.08)]">
            {(['list', 'deck'] as const).map((modeKey) => {
              const active = viewMode === modeKey;
              return (
                <button
                  key={modeKey}
                  type="button"
                  onClick={() => setViewMode(modeKey)}
                  className={`relative px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-[#F5F2EB] dark:text-[#11100F]'
                      : 'text-[#57534E] dark:text-[#A8A29E]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="radar-view-pill"
                      transition={EDITORIAL_SPRING}
                      className="absolute inset-0 rounded-md bg-[#161513] dark:bg-[#F5F2EB]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {modeKey === 'list' ? copy.listMode : copy.deckMode}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Job Rows / Deck with AnimatePresence + Staggered Layout */}
        <div className="px-4 pb-2 min-h-[214px]">
          {filteredJobs.length === 0 ? (
            <p className="py-10 text-center text-[12.5px] text-[#8C867E]">{copy.emptyFilter}</p>
          ) : viewMode === 'list' ? (
            <motion.ul
              layout
              className="divide-y divide-[rgba(17,16,15,0.08)] dark:divide-[rgba(245,242,235,0.08)]"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredJobs.slice(0, 3).map((job, idx) => {
                  const isSaved = savedIds.includes(job.id);
                  const isHigh = job.match >= 90;
                  return (
                    <motion.li
                      key={job.id}
                      layout
                      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                      transition={{
                        duration: 0.24,
                        delay: idx * 0.04,
                        ease: EDITORIAL_EASE,
                      }}
                      className="py-2.5 flex items-start justify-between gap-2.5"
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="mt-0.5 w-8 h-8 rounded-lg bg-[#FAF8F4] dark:bg-[#1A1816] border border-[rgba(17,16,15,0.08)] dark:border-[rgba(245,242,235,0.10)] inline-flex items-center justify-center shrink-0">
                          <CompanyMark mark={job.logoMark} />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display font-semibold text-[14px] leading-snug text-[#11100F] dark:text-[#F5F2EB] truncate">
                            {job.title[locale]}
                          </p>
                          <p className="text-[11px] text-[#57534E] dark:text-[#A8A29E] truncate">
                            <span dir="ltr" className="inline-block">{job.company}</span> · {job.location[locale]}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#57534E] dark:text-[#A8A29E] flex items-center gap-1.5">
                            <span
                              dir="ltr"
                              className="inline-block font-semibold text-[#11100F] dark:text-[#F5F2EB] tabular-nums"
                            >
                              {job.salary}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span dir="ltr" className="inline-block">{job.source}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end shrink-0 gap-1">
                        <span
                          dir="ltr"
                          className={`inline-block text-[14px] font-bold tabular-nums leading-none ${
                            isHigh
                              ? 'text-[#FF4D1C]'
                              : 'text-[#11100F] dark:text-[#F5F2EB]'
                          }`}
                        >
                          {job.match}%
                        </span>
                        <span className="text-[9.5px] text-[#8C867E] leading-none">
                          {copy.matchLabel}
                        </span>
                        <motion.button
                          type="button"
                          whileTap={prefersReduced ? undefined : { scale: 0.9 }}
                          onClick={() => toggleSave(job.id)}
                          aria-label={`${isSaved ? copy.savedLabel : copy.saveLabel} ${job.company}`}
                          className={`mt-0.5 p-1 rounded transition-colors cursor-pointer ${
                            isSaved
                              ? 'text-[#FF4D1C]'
                              : 'text-[#8C867E] hover:text-[#11100F] dark:hover:text-[#F5F2EB]'
                          }`}
                        >
                          {isSaved ? (
                            <BookmarkCheck className="w-3.5 h-3.5" />
                          ) : (
                            <Bookmark className="w-3.5 h-3.5" />
                          )}
                        </motion.button>
                      </div>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </motion.ul>
          ) : (
            <motion.div layout className="pt-1 pb-2 space-y-2.5">
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredJobs.slice(0, 2).map((job, idx) => {
                  const isHigh = job.match >= 90;
                  return (
                    <motion.div
                      key={job.id}
                      layout
                      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                      transition={{
                        duration: 0.24,
                        delay: idx * 0.05,
                        ease: EDITORIAL_EASE,
                      }}
                      className="p-3 rounded-xl bg-[#FAF8F4] dark:bg-[#1A1816] border border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.10)] flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#8C867E] flex items-center gap-1.5">
                          <span dir="ltr" className="inline-block">{job.company}</span>
                          <span aria-hidden="true">·</span>
                          <span dir="ltr" className="inline-block">{job.source}</span>
                        </p>
                        <p className="font-display font-semibold text-[14.5px] text-[#11100F] dark:text-[#F5F2EB] truncate">
                          {job.title[locale]}
                        </p>
                        <p className="mt-1 text-[11px] text-[#57534E] dark:text-[#A8A29E] flex items-center gap-1.5">
                          <span dir="ltr" className="font-semibold text-[#11100F] dark:text-[#F5F2EB] tabular-nums">
                            {job.salary}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{job.location[locale]}</span>
                        </p>
                      </div>
                      <div className="text-end shrink-0">
                        <p
                          dir="ltr"
                          className={`font-display font-semibold text-[20px] tabular-nums leading-none ${
                            isHigh ? 'text-[#FF4D1C]' : 'text-[#11100F] dark:text-[#F5F2EB]'
                          }`}
                        >
                          {job.match}%
                        </p>
                        <button
                          type="button"
                          onClick={() => onJumpToSection('studio')}
                          className="mt-1.5 text-[11px] font-semibold text-[#11100F] dark:text-[#F5F2EB] underline decoration-[#FF4D1C] underline-offset-4 cursor-pointer"
                        >
                          {copy.tailorCv}
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>

        {/* Bottom App Navigation Bar with 2.5px Signal Orange top indicator rule */}
        <div className="grid grid-cols-4 border-t border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.12)] bg-[#FAF8F4] dark:bg-[#1A1816] px-2">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className="relative flex flex-col items-center gap-0.5 py-2 text-[#FF4D1C] text-[10px] font-semibold cursor-pointer"
          >
            <span className="absolute top-0 inset-x-4 h-[2.5px] bg-[#FF4D1C] rounded-b-full" aria-hidden="true" />
            <Radar className="w-4 h-4" />
            <span>{copy.bottomNav.radar}</span>
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('studio')}
            className="flex flex-col items-center gap-0.5 py-2 text-[#57534E] dark:text-[#A8A29E] hover:text-[#11100F] dark:hover:text-[#F5F2EB] text-[10px] font-medium cursor-pointer"
          >
            <FilePenLine className="w-4 h-4" />
            <span>{copy.bottomNav.studio}</span>
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('voice-pdf')}
            className="flex flex-col items-center gap-0.5 py-2 text-[#57534E] dark:text-[#A8A29E] hover:text-[#11100F] dark:hover:text-[#F5F2EB] text-[10px] font-medium cursor-pointer"
          >
            <GitBranch className="w-4 h-4" />
            <span>{copy.bottomNav.pipeline}</span>
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('privacy')}
            className="flex flex-col items-center gap-0.5 py-2 text-[#57534E] dark:text-[#A8A29E] hover:text-[#11100F] dark:hover:text-[#F5F2EB] text-[10px] font-medium cursor-pointer"
          >
            <User className="w-4 h-4" />
            <span>{copy.bottomNav.profile}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
