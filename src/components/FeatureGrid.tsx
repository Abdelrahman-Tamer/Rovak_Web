import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileCheck2,
  Mic,
  MicOff,
  Plus,
  Send,
} from 'lucide-react';
import {
  COVER_LETTER_TONES,
  MISSING_SKILLS,
  PIPELINE_STAGES,
  UI_COPY,
  VOICE_CUES,
  type Locale,
  type PdfTemplate,
} from '../data/content';
import { calculatePillarMatch } from '../utils/rovakLogic';
import {
  ArchitecturalHairline,
  EDITORIAL_EASE,
  EDITORIAL_SPRING,
  EditorialReveal,
  OdometerNumber,
  PaperSheenSurface,
} from './EditorialReveal';
import { VoiceWaveSvg } from './VoiceWaveSvg';

interface FeatureGridProps {
  locale: Locale;
  onJumpToStudio: () => void;
  onPreviewExport: (message: string) => void;
}

const BASE_PILLARS = {
  skills: 96,
  experience: 97,
  roleFit: 96,
};

function StreamingQuote({
  text,
  streamKey,
  prefersReduced,
}: {
  text: string;
  streamKey: string;
  prefersReduced: boolean | null;
}) {
  const words = text.split(' ');

  if (prefersReduced) {
    return (
      <blockquote className="font-display text-[19px] sm:text-[21px] leading-[1.4] text-[#11100F] dark:text-[#F5F2EB]">
        {text}
      </blockquote>
    );
  }

  return (
    <motion.blockquote
      key={streamKey}
      aria-label={text}
      className="font-display text-[19px] sm:text-[21px] leading-[1.4] text-[#11100F] dark:text-[#F5F2EB]"
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${streamKey}-${idx}`}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.24,
            delay: idx * 0.036,
            ease: EDITORIAL_EASE,
          }}
          className="inline-block me-[0.28em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.blockquote>
  );
}

function TiltPaperFolio({
  children,
  dir,
  className = '',
  prefersReduced,
}: {
  children: ReactNode;
  dir: 'ltr' | 'rtl';
  className?: string;
  prefersReduced: boolean | null;
}) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 300, damping: 28, mass: 0.7 });
  const rotateY = useSpring(rawY, { stiffness: 300, damping: 28, mass: 0.7 });

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(-py * 8); // max +-4deg
    rawY.set(px * 8); // max +-4deg
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      style={{ perspective: 900 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        layout
        dir={dir}
        data-testid="pdf-mini-preview"
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        transition={EDITORIAL_SPRING}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function FeatureGrid({
  locale,
  onJumpToStudio,
  onPreviewExport,
}: FeatureGridProps) {
  const copy = UI_COPY[locale].features;
  const isRtl = locale === 'ar';
  const prefersReduced = useReducedMotion();

  // Feature 01 state: verified missing skills chips
  const [addedSkills, setAddedSkills] = useState<string[]>(['graphql-fed', 'design-sys']);
  const pillarMatch = calculatePillarMatch(BASE_PILLARS, addedSkills, MISSING_SKILLS);

  // Feature 02 state: Playable Voice Refine cues, mic pulse & word-by-word stream
  const [activeCueId, setActiveCueId] = useState<string>(VOICE_CUES[0].id);
  const [isListening, setIsListening] = useState<boolean>(true);
  const [voicePulseNonce, setVoicePulseNonce] = useState<number>(1);
  const activeCue = VOICE_CUES.find((c) => c.id === activeCueId) ?? VOICE_CUES[0];

  // Feature 03 state: A4 PDF template, 7-tone cover letter, EN/AR doc preview, Export sweep
  const [pdfTemplate, setPdfTemplate] = useState<PdfTemplate>('swiss');
  const [toneId, setToneId] = useState<string>(COVER_LETTER_TONES[0].id);
  const [docLang, setDocLang] = useState<Locale>(locale);
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);
  const exportTimerRef = useRef<number | null>(null);
  const activeTone = COVER_LETTER_TONES.find((t) => t.id === toneId) ?? COVER_LETTER_TONES[0];

  useEffect(() => {
    setDocLang(locale);
  }, [locale]);

  useEffect(() => {
    return () => {
      if (exportTimerRef.current) {
        window.clearTimeout(exportTimerRef.current);
      }
    };
  }, []);

  // Feature 04 state: active pipeline stage
  const [activeStageId, setActiveStageId] = useState<string>('applied');
  const activeStageIndex = Math.max(
    0,
    PIPELINE_STAGES.findIndex((s) => s.id === activeStageId),
  );
  const activeStage = PIPELINE_STAGES[activeStageIndex] ?? PIPELINE_STAGES[1];
  const timelineProgress =
    PIPELINE_STAGES.length > 1
      ? activeStageIndex / (PIPELINE_STAGES.length - 1)
      : 0;

  const toggleSkill = (id: string) => {
    setAddedSkills((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleMicToggle = () => {
    setIsListening((prev) => {
      const next = !prev;
      if (next) {
        setVoicePulseNonce((n) => n + 1);
      }
      return next;
    });
  };

  const handleSelectCue = (cueId: string) => {
    setActiveCueId(cueId);
    setIsListening(true);
    setVoicePulseNonce((n) => n + 1);
  };

  const handlePreviewExportClick = () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    if (exportTimerRef.current) {
      window.clearTimeout(exportTimerRef.current);
    }
    exportTimerRef.current = window.setTimeout(() => {
      setIsExportingPdf(false);
      onPreviewExport(copy.f3.exportReady);
    }, 520);
  };

  const templates: { id: PdfTemplate; label: string }[] = [
    { id: 'swiss', label: copy.f3.templates.swiss },
    { id: 'executive', label: copy.f3.templates.executive },
    { id: 'modern', label: copy.f3.templates.modern },
  ];

  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section id="voice-pdf" className="scroll-mt-20 py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <EditorialReveal className="max-w-[640px] space-y-3 mb-12">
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
        </EditorialReveal>

        <ArchitecturalHairline isRtl={isRtl} />

        {/* Open Hairline Editorial 2x2 Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* 01 · Transparent 3-Pillar Match Intelligence */}
          <EditorialReveal className="py-9 lg:pe-10 border-b lg:border-e border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.10)] flex flex-col justify-between gap-7">
            <div className="space-y-3">
              <p className="text-[12.5px] font-semibold text-[#8C867E] tabular-nums">
                {copy.f1.index}
              </p>
              <h3 className="font-display font-semibold text-[23px] leading-snug text-[#11100F] dark:text-[#F5F2EB]">
                {copy.f1.title}
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-[#57534E] dark:text-[#A8A29E]">
                {copy.f1.desc}
              </p>
            </div>

            <div className="rounded-xl bg-[#FAF8F4] dark:bg-[#1A1816] border border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.10)] p-5 space-y-5">
              {/* Overall Header */}
              <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[rgba(17,16,15,0.08)] dark:border-[rgba(245,242,235,0.08)]">
                <span className="text-[13px] font-medium text-[#57534E] dark:text-[#A8A29E]">
                  {copy.f1.overall}
                </span>
                <span
                  data-testid="pillar-overall-score"
                  dir="ltr"
                  className="font-display font-semibold text-[28px] leading-none text-[#FF4D1C] tabular-nums"
                >
                  <OdometerNumber value={pillarMatch.overall} suffix="%" />
                </span>
              </div>

              {/* 3 Pillar Bars with GPU scaleX transitions */}
              <div className="space-y-3.5">
                {[
                  { label: copy.f1.skills, value: pillarMatch.skills },
                  { label: copy.f1.experience, value: pillarMatch.experience },
                  { label: copy.f1.roleFit, value: pillarMatch.roleFit },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="font-medium text-[#11100F] dark:text-[#F5F2EB]">
                        {bar.label}
                      </span>
                      <span
                        dir="ltr"
                        className="font-semibold text-[#11100F] dark:text-[#F5F2EB] tabular-nums"
                      >
                        <OdometerNumber value={bar.value} suffix="%" />
                      </span>
                    </div>
                    <div className="h-[5px] w-full rounded-full bg-[#ECE7DC] dark:bg-[#23201D] overflow-hidden">
                      <motion.div
                        className="h-full w-full rounded-full bg-[#161513] dark:bg-[#F5F2EB]"
                        initial={false}
                        animate={{ scaleX: bar.value / 100 }}
                        transition={EDITORIAL_SPRING}
                        style={{
                          transformOrigin: isRtl ? 'right center' : 'left center',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive + Add missing skill chips */}
              <div className="pt-2 border-t border-[rgba(17,16,15,0.08)] dark:border-[rgba(245,242,235,0.08)] space-y-2.5">
                <p className="text-[12px] font-medium text-[#57534E] dark:text-[#A8A29E]">
                  {copy.f1.missingPrompt}
                </p>
                <div className="flex flex-wrap gap-2">
                  {MISSING_SKILLS.map((skill) => {
                    const isAdded = addedSkills.includes(skill.id);
                    return (
                      <motion.button
                        key={skill.id}
                        type="button"
                        whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                        aria-pressed={isAdded}
                        onClick={() => toggleSkill(skill.id)}
                        className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-[12px] font-medium border transition-colors cursor-pointer ${
                          isAdded
                            ? 'bg-[#2D6A4F]/10 dark:bg-[#4EA67E]/15 border-[#2D6A4F]/35 dark:border-[#4EA67E]/40 text-[#2D6A4F] dark:text-[#4EA67E]'
                            : 'bg-[#F5F2EB] dark:bg-[#23201D] border-[rgba(17,16,15,0.12)] dark:border-[rgba(245,242,235,0.14)] text-[#11100F] dark:text-[#F5F2EB] hover:border-[#FF4D1C]'
                        }`}
                      >
                        {isAdded ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Plus className="w-3.5 h-3.5 text-[#FF4D1C]" />
                        )}
                        <span dir="ltr">{skill.label}</span>
                      </motion.button>
                    );
                  })}
                </div>
                <p className="text-[11.5px] text-[#8C867E]">{copy.f1.zeroFabNote}</p>
              </div>
            </div>
          </EditorialReveal>

          {/* 02 · Playable Thumb-Zone Voice Refine */}
          <EditorialReveal
            delay={0.06}
            className="py-9 lg:ps-10 border-b border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.10)] flex flex-col justify-between gap-7"
          >
            <div className="space-y-3">
              <p className="text-[12.5px] font-semibold text-[#8C867E] tabular-nums">
                {copy.f2.index}
              </p>
              <h3 className="font-display font-semibold text-[23px] leading-snug text-[#11100F] dark:text-[#F5F2EB]">
                {copy.f2.title}
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-[#57534E] dark:text-[#A8A29E]">
                {copy.f2.desc}
              </p>
            </div>

            <div className="rounded-xl bg-[#FAF8F4] dark:bg-[#1A1816] border border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.12)] p-5 space-y-4">
              {/* Live Listening Status + 56x56 Tactile Signal Orange Mic Button */}
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2">
                  {isListening && (
                    <motion.span
                      aria-hidden="true"
                      animate={
                        prefersReduced
                          ? { opacity: 1 }
                          : { opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }
                      }
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-2 h-2 rounded-full bg-[#FF4D1C]"
                    />
                  )}
                  <span
                    data-testid="voice-listening-status"
                    className={`text-[12.5px] font-semibold transition-colors ${
                      isListening ? 'text-[#FF4D1C]' : 'text-[#8C867E]'
                    }`}
                  >
                    {isListening ? copy.f2.listening : copy.f2.paused}
                  </span>
                </div>

                {/* 56x56 Signal Orange Mic Control */}
                <div className="relative inline-flex items-center justify-center">
                  {isListening && !prefersReduced && (
                    <>
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.32, 1], opacity: [0.42, 0, 0.42] }}
                        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute inset-0 rounded-full border border-[#FF4D1C]"
                      />
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.52, 1], opacity: [0.22, 0, 0.22] }}
                        transition={{
                          duration: 2.1,
                          delay: 0.55,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="absolute inset-0 rounded-full border border-[#FF4D1C]"
                      />
                    </>
                  )}
                  <motion.button
                    type="button"
                    data-testid="voice-mic-button"
                    whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                    transition={EDITORIAL_SPRING}
                    onClick={handleMicToggle}
                    aria-pressed={isListening}
                    aria-label={isListening ? copy.f2.paused : copy.f2.listening}
                    className={`relative z-10 h-14 w-14 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
                      isListening
                        ? 'bg-[#FF4D1C] text-[#FAF8F4]'
                        : 'bg-[#ECE7DC] dark:bg-[#23201D] text-[#11100F] dark:text-[#F5F2EB] border border-[rgba(17,16,15,0.12)] dark:border-[rgba(245,242,235,0.14)]'
                    }`}
                  >
                    {isListening ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                  </motion.button>
                </div>
              </div>

              {/* Word-by-Word Streaming Editorial Quote */}
              <div className="min-h-[88px]">
                <StreamingQuote
                  text={activeCue.quote[locale]}
                  streamKey={`${locale}-${activeCue.id}-${voicePulseNonce}`}
                  prefersReduced={prefersReduced}
                />
              </div>

              {/* Live Animated SVG Cubic Bézier Liquid Ink Wave */}
              <VoiceWaveSvg active={isListening} surgeKey={`${activeCue.id}-${voicePulseNonce}`} />

              {/* Playable Editorial Cues */}
              <div className="space-y-2">
                <p className="text-[11.5px] font-medium text-[#8C867E]">
                  {copy.f2.cuesLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {VOICE_CUES.map((cue) => {
                    const selected = cue.id === activeCue.id;
                    return (
                      <motion.button
                        key={cue.id}
                        type="button"
                        whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                        onClick={() => handleSelectCue(cue.id)}
                        className={`relative h-8 px-3 rounded-md text-[12px] font-medium border transition-colors cursor-pointer ${
                          selected
                            ? 'text-[#F5F2EB] dark:text-[#11100F] border-transparent'
                            : 'bg-[#F5F2EB] dark:bg-[#23201D] border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.12)] text-[#57534E] dark:text-[#A8A29E] hover:text-[#11100F] dark:hover:text-[#F5F2EB]'
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="voice-cue-pill"
                            transition={EDITORIAL_SPRING}
                            className="absolute inset-0 rounded-md bg-[#161513] dark:bg-[#F5F2EB]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{cue.label[locale]}</span>
                      </motion.button>
                    );
                  })}
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${locale}-${activeCue.id}`}
                    initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="pt-1 text-[12px] font-medium text-[#2D6A4F] dark:text-[#4EA67E]"
                  >
                    ✓ {activeCue.appliedNote[locale]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </EditorialReveal>

          {/* 03 · On-Device A4 ATS PDF Studio & 7-Tone Cover Letters with 3D Paper Tilt */}
          <EditorialReveal className="py-9 lg:pe-10 border-b lg:border-b-0 lg:border-e border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.10)] flex flex-col justify-between gap-7">
            <div className="space-y-3">
              <p className="text-[12.5px] font-semibold text-[#8C867E] tabular-nums">
                {copy.f3.index}
              </p>
              <h3 className="font-display font-semibold text-[23px] leading-snug text-[#11100F] dark:text-[#F5F2EB]">
                {copy.f3.title}
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-[#57534E] dark:text-[#A8A29E]">
                {copy.f3.desc}
              </p>
            </div>

            <div className="rounded-xl bg-[#FAF8F4] dark:bg-[#1A1816] border border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.10)] p-5 space-y-4">
              {/* Template Switcher + Doc EN/AR with Shared-Element Sliding Pills */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div
                  role="tablist"
                  aria-label="A4 PDF template"
                  className="inline-flex items-center p-1 rounded-lg bg-[#ECE7DC] dark:bg-[#11100F] gap-1"
                >
                  {templates.map((tpl) => {
                    const active = pdfTemplate === tpl.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setPdfTemplate(tpl.id)}
                        className={`relative px-2.5 py-1.5 rounded-md text-[11.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                          active
                            ? 'text-[#F5F2EB] dark:text-[#11100F]'
                            : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#11100F] dark:hover:text-[#F5F2EB]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="pdf-template-pill"
                            transition={EDITORIAL_SPRING}
                            className="absolute inset-0 rounded-md bg-[#161513] dark:bg-[#F5F2EB]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{tpl.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="inline-flex items-center p-0.5 rounded-md border border-[rgba(17,16,15,0.12)] dark:border-[rgba(245,242,235,0.14)] text-[11px] font-semibold">
                  {(['en', 'ar'] as const).map((langKey) => {
                    const active = docLang === langKey;
                    return (
                      <button
                        key={langKey}
                        type="button"
                        onClick={() => setDocLang(langKey)}
                        className={`relative px-2 py-1 rounded cursor-pointer transition-colors ${
                          active
                            ? 'text-[#F5F2EB] dark:text-[#11100F]'
                            : 'text-[#8C867E]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="pdf-lang-pill"
                            transition={EDITORIAL_SPRING}
                            className="absolute inset-0 rounded bg-[#161513] dark:bg-[#F5F2EB]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">
                          {langKey === 'en' ? 'EN' : 'عربي'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Miniature A4 Resume Sheet with Morphing Layout & Subtle ±4° 3D Paper Tilt */}
              <TiltPaperFolio
                dir={docLang === 'ar' ? 'rtl' : 'ltr'}
                prefersReduced={prefersReduced}
                className={`relative overflow-hidden rounded-lg bg-[#F5F2EB] dark:bg-[#11100F] border border-[rgba(17,16,15,0.14)] dark:border-[rgba(245,242,235,0.14)] p-4 space-y-3 transition-colors ${
                  pdfTemplate === 'executive'
                    ? 'font-display'
                    : pdfTemplate === 'modern'
                      ? 'font-body'
                      : ''
                }`}
              >
                {/* Live Export Progress Hairline Sweep */}
                <AnimatePresence>
                  {isExportingPdf && (
                    <motion.div
                      key="export-sweep"
                      aria-hidden="true"
                      initial={{ scaleX: 0, opacity: 1 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                      style={{ transformOrigin: docLang === 'ar' ? 'right center' : 'left center' }}
                      className="absolute inset-x-0 top-0 h-[2.5px] bg-[#FF4D1C] z-20"
                    />
                  )}
                </AnimatePresence>

                <motion.div
                  layout
                  transition={EDITORIAL_SPRING}
                  className={`pb-2.5 border-b ${
                    pdfTemplate === 'modern'
                      ? 'border-[#FF4D1C] border-b-[1.5px]'
                      : pdfTemplate === 'executive'
                        ? 'border-double border-b-[3px] border-[rgba(17,16,15,0.22)] dark:border-[rgba(245,242,235,0.22)]'
                        : 'border-[rgba(17,16,15,0.14)] dark:border-[rgba(245,242,235,0.14)]'
                  } ${
                    pdfTemplate === 'executive'
                      ? 'text-center'
                      : 'flex items-baseline justify-between gap-2'
                  }`}
                >
                  <motion.div layout transition={EDITORIAL_SPRING}>
                    <p
                      className={`text-[15.5px] font-semibold text-[#11100F] dark:text-[#F5F2EB] ${
                        pdfTemplate === 'swiss' || pdfTemplate === 'executive'
                          ? 'font-display'
                          : 'font-body tracking-[-0.015em]'
                      }`}
                    >
                      {docLang === 'en' ? 'Omar Mansour' : 'عمر منصور'}
                    </p>
                    <p className="text-[11px] text-[#57534E] dark:text-[#A8A29E]">
                      {docLang === 'en'
                        ? 'Senior Product Engineer · Cairo · Remote'
                        : 'مهندس برمجيات أول · القاهرة · عمل عن بعد'}
                    </p>
                    <p dir="ltr" className="text-[10.5px] text-[#8C867E] inline-block mt-0.5">
                      omar.mansour@example.com
                    </p>
                  </motion.div>

                  {pdfTemplate !== 'executive' && (
                    <motion.span
                      layout
                      dir="ltr"
                      className="inline-block text-[10.5px] font-semibold text-[#FF4D1C] tabular-nums shrink-0"
                    >
                      A4 · 96% ATS
                    </motion.span>
                  )}
                </motion.div>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${docLang}-${toneId}-${pdfTemplate}`}
                    initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className={`text-[12px] leading-[1.65] text-[#11100F]/90 dark:text-[#F5F2EB]/90 ${
                      pdfTemplate === 'modern'
                        ? 'ps-2.5 border-s border-[#FF4D1C]/50'
                        : ''
                    }`}
                  >
                    {docLang === 'en' ? activeTone.sampleEn : activeTone.sampleAr}
                  </motion.p>
                </AnimatePresence>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-[#8C867E] border-t border-[rgba(17,16,15,0.06)] dark:border-[rgba(245,242,235,0.06)]">
                  <span>
                    {pdfTemplate === 'swiss'
                      ? copy.f3.templates.swiss
                      : pdfTemplate === 'executive'
                        ? copy.f3.templates.executive
                        : copy.f3.templates.modern}
                  </span>
                  <div className="flex items-center gap-3">
                    <span dir="ltr">210 × 297 mm</span>
                    <motion.button
                      type="button"
                      data-testid="pdf-preview-export-btn"
                      whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                      onClick={handlePreviewExportClick}
                      className="inline-flex items-center gap-1 font-semibold text-[#11100F] dark:text-[#F5F2EB] underline decoration-[#FF4D1C] underline-offset-4 hover:text-[#FF4D1C] transition-colors cursor-pointer"
                    >
                      <FileCheck2 className="w-3 h-3 text-[#FF4D1C]" />
                      <span>{isExportingPdf ? copy.f3.exporting : copy.f3.previewExport}</span>
                    </motion.button>
                  </div>
                </div>
              </TiltPaperFolio>

              {/* 7-Tone Cover Letter Selector with Sliding Pill */}
              <div className="space-y-2">
                <p className="text-[11.5px] font-medium text-[#8C867E]">
                  {copy.f3.toneLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {COVER_LETTER_TONES.map((tone) => {
                    const active = toneId === tone.id;
                    return (
                      <motion.button
                        key={tone.id}
                        type="button"
                        whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                        onClick={() => setToneId(tone.id)}
                        className={`relative px-2.5 py-1 rounded text-[11.5px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'text-[#FAF8F4]'
                            : 'bg-[#F5F2EB] dark:bg-[#23201D] text-[#57534E] dark:text-[#A8A29E] hover:text-[#11100F] dark:hover:text-[#F5F2EB]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="pdf-tone-pill"
                            transition={EDITORIAL_SPRING}
                            className="absolute inset-0 rounded bg-[#FF4D1C]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">
                          {locale === 'en' ? tone.en : tone.ar}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </EditorialReveal>

          {/* 04 · Chronological Career Pipeline & Instant Telegram Alerts */}
          <EditorialReveal
            delay={0.06}
            className="py-9 lg:ps-10 flex flex-col justify-between gap-7"
          >
            <div className="space-y-3">
              <p className="text-[12.5px] font-semibold text-[#8C867E] tabular-nums">
                {copy.f4.index}
              </p>
              <h3 className="font-display font-semibold text-[23px] leading-snug text-[#11100F] dark:text-[#F5F2EB]">
                {copy.f4.title}
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-[#57534E] dark:text-[#A8A29E]">
                {copy.f4.desc}
              </p>
            </div>

            <div className="space-y-4">
              {/* 4-Stage Chronological Vertical Timeline with Animated Progress Hairline */}
              <div className="rounded-xl bg-[#FAF8F4] dark:bg-[#1A1816] border border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.10)] p-5">
                <div className="relative">
                  {/* Continuous Background Track + Animated Active Progress Hairline */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[20px] bottom-[26px] start-[14px] w-[1.5px] bg-[rgba(17,16,15,0.10)] dark:bg-[rgba(245,242,235,0.12)]"
                  >
                    <motion.div
                      data-testid="pipeline-progress-hairline"
                      initial={false}
                      animate={{ scaleY: timelineProgress }}
                      transition={EDITORIAL_SPRING}
                      style={{ transformOrigin: 'top center' }}
                      className={`h-full w-full transition-colors duration-300 ${
                        activeStage.id === 'offer'
                          ? 'bg-[#2D6A4F] dark:bg-[#4EA67E]'
                          : 'bg-[#FF4D1C]'
                      }`}
                    />
                  </div>

                  <ol className="space-y-1.5 relative z-10">
                    {PIPELINE_STAGES.map((stage, idx) => {
                      const isSelected = activeStageId === stage.id;
                      const isPassed = idx <= activeStageIndex;
                      return (
                        <li key={stage.id}>
                          <motion.button
                            type="button"
                            whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                            onClick={() => setActiveStageId(stage.id)}
                            aria-current={isSelected ? 'step' : undefined}
                            className={`relative w-full text-start p-2.5 rounded-lg transition-colors flex items-start gap-3 cursor-pointer ${
                              isSelected
                                ? 'text-[#11100F] dark:text-[#F5F2EB]'
                                : 'hover:bg-[#F5F2EB]/60 dark:hover:bg-[#23201D]/60'
                            }`}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="pipeline-active-bg"
                                transition={EDITORIAL_SPRING}
                                className="absolute inset-0 rounded-lg bg-[#F5F2EB] dark:bg-[#23201D]"
                                aria-hidden="true"
                              />
                            )}
                            <div className="relative z-10 flex flex-col items-center pt-1.5 shrink-0">
                              <motion.span
                                animate={{
                                  scale: isSelected ? 1.2 : 1,
                                }}
                                transition={EDITORIAL_SPRING}
                                className={`w-2.5 h-2.5 rounded-full border-2 transition-colors ${
                                  stage.id === 'offer' && isPassed
                                    ? 'border-[#2D6A4F] bg-[#2D6A4F] dark:border-[#4EA67E] dark:bg-[#4EA67E]'
                                    : isPassed
                                      ? 'border-[#FF4D1C] bg-[#FF4D1C]'
                                      : 'border-[#8C867E] bg-[#FAF8F4] dark:bg-[#1A1816]'
                                }`}
                              />
                            </div>
                            <div className="relative z-10 flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[12px] font-semibold text-[#11100F] dark:text-[#F5F2EB]">
                                  {stage.label[locale]}{' '}
                                  <span className="font-normal text-[#8C867E]">
                                    · <span dir="ltr" className="inline-block">{stage.company}</span>
                                  </span>
                                </span>
                                <span className="text-[11px] text-[#8C867E] tabular-nums shrink-0">
                                  {stage.timestamp[locale]}
                                </span>
                              </div>
                              <p className="text-[12.5px] text-[#57534E] dark:text-[#A8A29E] truncate mt-0.5">
                                {stage.role[locale]} — {stage.detail[locale]}
                              </p>
                            </div>
                          </motion.button>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>

              {/* Instant Telegram Alert Card Preview with RTL-Aware Spring Slide-In */}
              <div className="overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${locale}-${activeStage.id}`}
                    data-testid="telegram-alert-card"
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, x: isRtl ? -18 : 18 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReduced
                        ? undefined
                        : { opacity: 0, x: isRtl ? 14 : -14 }
                    }
                    transition={EDITORIAL_SPRING}
                  >
                    <PaperSheenSurface
                      radius={240}
                      className="rounded-xl bg-[#161513] text-[#F5F2EB] p-4 border border-[rgba(245,242,235,0.10)]"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-[12px]">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#F5F2EB]">
                            <Send className="w-3.5 h-3.5 text-[#FF4D1C]" />
                            <span>{copy.f4.telegramSender}</span>
                          </span>
                          <span dir="ltr" className="text-[11px] text-[#8C867E] tabular-nums">
                            {activeStage.telegramTime}
                          </span>
                        </div>
                        <p className="text-[11.5px] font-semibold text-[#FF4D1C] flex flex-wrap items-center gap-1.5">
                          {activeStage.telegramMatch && (
                            <>
                              <span dir="ltr" className="inline-block tabular-nums">
                                {activeStage.telegramMatch}%
                              </span>
                              <span>{copy.f4.telegramMatchWord}</span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <bdi>{activeStage.telegramContext[locale]}</bdi>
                        </p>
                        <p className="text-[13px] leading-relaxed text-[#F5F2EB]/90">
                          {activeStage.telegramBody[locale]}
                        </p>
                        <motion.button
                          type="button"
                          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                          onClick={onJumpToStudio}
                          className="group pt-1 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#F5F2EB] underline decoration-[#FF4D1C] underline-offset-4 hover:text-[#FF4D1C] transition-colors cursor-pointer"
                        >
                          <span>{copy.f4.telegramAction}</span>
                          <DirectionalArrow
                            className={`w-3.5 h-3.5 text-[#FF4D1C] transition-transform duration-200 ${
                              isRtl
                                ? 'group-hover:-translate-x-1'
                                : 'group-hover:translate-x-1'
                            }`}
                          />
                        </motion.button>
                      </div>
                    </PaperSheenSurface>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
