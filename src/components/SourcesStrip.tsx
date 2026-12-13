import { JOB_SOURCES, UI_COPY, type Locale } from '../data/content';
import { ArchitecturalHairline, EditorialReveal } from './EditorialReveal';

interface SourcesStripProps {
  locale: Locale;
}

export function SourcesStrip({ locale }: SourcesStripProps) {
  const copy = UI_COPY[locale].sources;
  const isRtl = locale === 'ar';

  const renderTrackItems = (duplicate: boolean) => (
    <ul
      aria-hidden={duplicate || undefined}
      className="flex items-center shrink-0"
    >
      {JOB_SOURCES.map((source) => (
        <li
          key={`${duplicate ? 'dup-' : ''}${source.name}`}
          className="inline-flex items-center shrink-0"
        >
          <span className="px-5 sm:px-6 inline-flex items-center gap-2 whitespace-nowrap">
            <span
              dir="ltr"
              className={`text-[13.5px] sm:text-[14px] font-medium tracking-[0.01em] transition-colors ${
                source.status === 'live'
                  ? 'text-[#11100F]/90 dark:text-[#F5F2EB]/90 hover:text-[#FF4D1C]'
                  : 'text-[#57534E] dark:text-[#A8A29E]'
              }`}
            >
              {source.name}
            </span>
            <span
              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                source.status === 'live'
                  ? 'bg-[#FF4D1C]/12 text-[#FF4D1C]'
                  : 'bg-[rgba(17,16,15,0.06)] dark:bg-[rgba(245,242,235,0.08)] text-[#8C867E]'
              }`}
            >
              {source.status === 'live' ? copy.liveBadge : copy.plannedBadge}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="text-[#8C867E]/65 select-none text-[13px]"
          >
            ·
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label={copy.kicker}
      className="relative bg-[#ECE7DC]/55 dark:bg-[#1A1816]/65"
    >
      <ArchitecturalHairline isRtl={isRtl} />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-6 sm:pt-8 sm:pb-7">
        <EditorialReveal y={10}>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 pb-5">
            <p className="text-[12.5px] font-semibold text-[#11100F] dark:text-[#F5F2EB]">
              {copy.kicker}
            </p>
            <p className="text-[13px] text-[#57534E] dark:text-[#A8A29E]">
              {copy.caption}
            </p>
          </div>
        </EditorialReveal>

        <ArchitecturalHairline isRtl={isRtl} delay={0.08} />

        {/* Continuous Dual-Track Marquee with Soft Edge Fade Masks & Hover Pause */}
        <div
          data-testid="sources-marquee"
          className="rovak-marquee-viewport rovak-marquee-mask overflow-hidden pt-5"
        >
          <div className="rovak-marquee-track">
            {renderTrackItems(false)}
            {renderTrackItems(true)}
          </div>
        </div>
      </div>

      <ArchitecturalHairline isRtl={isRtl} delay={0.12} />
    </section>
  );
}
