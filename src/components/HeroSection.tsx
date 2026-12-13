import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { UI_COPY, type Locale } from '../data/content';
import type { LatestReleaseInfo } from '../utils/releaseClient';
import { EDITORIAL_EASE, EDITORIAL_SPRING } from './EditorialReveal';
import { RadarPhonePreview } from './RadarPhonePreview';

interface HeroSectionProps {
  locale: Locale;
  release: LatestReleaseInfo;
  onOpenEarlyAccess: () => void;
  onJumpToSection: (sectionId: string) => void;
}

function EditorialRadarBackdrop({ prefersReduced }: { prefersReduced: boolean | null }) {
  const blips = [
    { cx: 112, cy: 132, label: '98%', delay: 0 },
    { cx: 382, cy: 158, label: '95%', delay: 1.4 },
    { cx: 138, cy: 368, label: '94%', delay: 2.7 },
  ];

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      data-testid="hero-radar-backdrop"
      className="pointer-events-none absolute -inset-x-10 -inset-y-8 sm:-inset-12 flex items-center justify-center overflow-visible select-none"
    >
      <svg
        viewBox="0 0 500 500"
        fill="none"
        className="w-[460px] h-[460px] sm:w-[540px] sm:h-[540px] max-w-none opacity-85 dark:opacity-75"
      >
        <defs>
          <radialGradient id="rovak-sweep-fade" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF4D1C" stopOpacity="0.14" />
            <stop offset="65%" stopColor="#FF4D1C" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FF4D1C" stopOpacity="0.0" />
          </radialGradient>
        </defs>

        {/* Concentric editorial hairline rings */}
        <circle
          cx="250"
          cy="250"
          r="228"
          className="stroke-[#11100F]/[0.07] dark:stroke-[#F5F2EB]/[0.08]"
          strokeWidth="1"
        />
        <circle
          cx="250"
          cy="250"
          r="174"
          className="stroke-[#11100F]/[0.08] dark:stroke-[#F5F2EB]/[0.09]"
          strokeWidth="1"
        />
        <circle
          cx="250"
          cy="250"
          r="120"
          className="stroke-[#11100F]/[0.08] dark:stroke-[#F5F2EB]/[0.09]"
          strokeWidth="1"
        />
        <circle
          cx="250"
          cy="250"
          r="66"
          className="stroke-[#11100F]/[0.06] dark:stroke-[#F5F2EB]/[0.07]"
          strokeWidth="1"
        />

        {/* Quiet architectural crosshair axes */}
        <line
          x1="250"
          y1="14"
          x2="250"
          y2="486"
          className="stroke-[#11100F]/[0.05] dark:stroke-[#F5F2EB]/[0.06]"
          strokeWidth="1"
        />
        <line
          x1="14"
          y1="250"
          x2="486"
          y2="250"
          className="stroke-[#11100F]/[0.05] dark:stroke-[#F5F2EB]/[0.06]"
          strokeWidth="1"
        />

        {/* Rotating 60-degree Signal Orange sweep wedge at ~6% opacity */}
        <motion.g
          style={{ transformOrigin: '250px 250px' }}
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        >
          <path
            d="M 250 250 L 250 22 A 228 228 0 0 1 447.45 136 Z"
            fill="url(#rovak-sweep-fade)"
          />
          <line
            x1="250"
            y1="250"
            x2="250"
            y2="22"
            stroke="#FF4D1C"
            strokeOpacity="0.34"
            strokeWidth="1.2"
          />
        </motion.g>

        {/* Three subtle blinking match blips (98%, 95%, 94%) */}
        {blips.map((blip) => (
          <g key={blip.label}>
            <motion.circle
              cx={blip.cx}
              cy={blip.cy}
              r="7.5"
              stroke="#FF4D1C"
              strokeWidth="1"
              fill="none"
              animate={
                prefersReduced
                  ? { opacity: 0.25 }
                  : { opacity: [0.1, 0.45, 0.1], scale: [0.85, 1.35, 0.85] }
              }
              style={{ transformOrigin: `${blip.cx}px ${blip.cy}px` }}
              transition={{
                duration: 3.8,
                delay: blip.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <circle cx={blip.cx} cy={blip.cy} r="2.6" fill="#FF4D1C" fillOpacity="0.82" />
            <text
              x={blip.cx + 10}
              y={blip.cy + 3.5}
              className="fill-[#57534E]/80 dark:fill-[#A8A29E]/80 tabular-nums"
              fontSize="10"
              fontWeight="600"
            >
              {blip.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function HeroSection({
  locale,
  release,
  onOpenEarlyAccess,
  onJumpToSection,
}: HeroSectionProps) {
  const copy = UI_COPY[locale].hero;
  const isRtl = locale === 'ar';
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const phoneParallaxY = useTransform(scrollYProgress, [0, 1], [0, 34]);
  const phoneParallaxRotate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, isRtl ? 1.15 : -1.15],
  );

  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      ref={sectionRef}
      id="radar"
      className="scroll-mt-20 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Live Release Pill + Editorial Rule */}
            <div className="flex flex-wrap items-center gap-3">
              <motion.div
                key={`rule-${locale}`}
                initial={prefersReduced ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.56, ease: EDITORIAL_EASE }}
                style={{ transformOrigin: isRtl ? 'right center' : 'left center' }}
                className="w-[28px] h-[2px] bg-[#FF4D1C]"
                aria-hidden="true"
              />
              <button
                type="button"
                data-testid="hero-release-pill"
                onClick={onOpenEarlyAccess}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECE7DC]/80 dark:bg-[#1A1816] border border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.12)] text-[12px] font-medium text-[#57534E] dark:text-[#A8A29E] hover:border-[#FF4D1C]/50 hover:text-[#11100F] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D1C]" aria-hidden="true" />
                <span>{copy.latestReleasePrefix}</span>
                <span dir="ltr" className="font-semibold text-[#11100F] dark:text-[#F5F2EB] tabular-nums">
                  {release.version}
                </span>
              </button>
            </div>

            {/* Masked Line-by-Line Headline Reveal */}
            <h1 className="font-display font-medium text-[#11100F] dark:text-[#F5F2EB] hero-headline max-w-[16ch] sm:max-w-[18ch]">
              {copy.headlineLines.map((line, index) => (
                <span key={`${locale}-${line}`} className="block overflow-hidden pb-1.5">
                  <motion.span
                    className="block"
                    initial={
                      prefersReduced
                        ? false
                        : {
                            clipPath: 'inset(0% 0% 100% 0%)',
                            y: 16,
                            opacity: 0.01,
                          }
                    }
                    animate={{
                      clipPath: 'inset(0% 0% 0% 0%)',
                      y: 0,
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.62,
                      delay: 0.1 + index * 0.11,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              key={`sub-${locale}`}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.28, ease: EDITORIAL_EASE }}
              className="text-[16px] sm:text-[17.5px] leading-[1.65] text-[#57534E] dark:text-[#A8A29E] max-w-[56ch]"
            >
              {copy.subcopy}
            </motion.p>

            {/* Primary & Secondary Tactile Actions */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: EDITORIAL_EASE }}
              className="pt-2 flex flex-wrap items-center gap-3.5"
            >
              <motion.button
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                transition={EDITORIAL_SPRING}
                onClick={onOpenEarlyAccess}
                className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 rounded-md bg-[#161513] dark:bg-[#F5F2EB] text-[#F5F2EB] dark:text-[#11100F] text-[14px] font-semibold hover:bg-[#2A2825] dark:hover:bg-[#ECE7DC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#FF4D1C] transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>{copy.primaryCta}</span>
                <span
                  dir="ltr"
                  className="text-[11.5px] font-medium opacity-75 tabular-nums border-s border-current/20 ps-2"
                >
                  {release.version}
                </span>
              </motion.button>

              <motion.a
                href="#studio"
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                transition={EDITORIAL_SPRING}
                onClick={(e) => {
                  e.preventDefault();
                  onJumpToSection('studio');
                }}
                className="group inline-flex items-center justify-center gap-2 h-12 px-5 rounded-md border border-[rgba(17,16,15,0.16)] dark:border-[rgba(245,242,235,0.18)] bg-[#FAF8F4] dark:bg-[#1A1816] text-[#11100F] dark:text-[#F5F2EB] text-[14px] font-medium hover:border-[#FF4D1C]/60 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{copy.secondaryCta}</span>
                <DirectionalArrow
                  className={`w-4 h-4 text-[#FF4D1C] transition-transform duration-200 ${
                    isRtl
                      ? 'group-hover:-translate-x-1'
                      : 'group-hover:translate-x-1'
                  }`}
                />
              </motion.a>
            </motion.div>

            {/* Quiet Unboxed Editorial Trust Strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.48, delay: 0.45, ease: EDITORIAL_EASE }}
              className="pt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#57534E] dark:text-[#A8A29E]"
            >
              {copy.trustItems.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3">
                  {idx > 0 && (
                    <span className="text-[#8C867E]" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Framed Mobile Preview Column with Concentric Radar & Scroll Parallax */}
          <div className="lg:col-span-5 relative">
            <EditorialRadarBackdrop prefersReduced={prefersReduced} />
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.14, ease: EDITORIAL_EASE }}
              style={
                prefersReduced
                  ? undefined
                  : {
                      y: phoneParallaxY,
                      rotate: phoneParallaxRotate,
                    }
              }
              className="relative z-10 will-change-transform"
            >
              <RadarPhonePreview locale={locale} onJumpToSection={onJumpToSection} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
