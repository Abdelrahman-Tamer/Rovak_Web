import { motion, useReducedMotion } from 'motion/react';
import { UI_COPY, type Locale } from '../data/content';
import {
  ArchitecturalHairline,
  EDITORIAL_EASE,
  EditorialReveal,
  PaperSheenSurface,
} from './EditorialReveal';

interface PrivacyManifestoProps {
  locale: Locale;
}

export function PrivacyManifesto({ locale }: PrivacyManifestoProps) {
  const copy = UI_COPY[locale].manifesto;
  const isRtl = locale === 'ar';
  const prefersReduced = useReducedMotion();

  return (
    <section id="privacy" className="scroll-mt-20">
      <PaperSheenSurface
        radius={460}
        className="bg-[#161513] text-[#F5F2EB] py-20 sm:py-24"
      >
        <ArchitecturalHairline tone="dark" isRtl={isRtl} className="absolute top-0 inset-x-0" />

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <EditorialReveal className="max-w-[700px] space-y-4 pb-12">
            <motion.div
              initial={prefersReduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.56, ease: EDITORIAL_EASE }}
              style={{ transformOrigin: isRtl ? 'right center' : 'left center' }}
              className="w-[28px] h-[2px] bg-[#FF4D1C]"
              aria-hidden="true"
            />
            <p className="text-[13px] font-semibold text-[#FF4D1C] tracking-[0.01em]">
              {copy.kicker}
            </p>
            <h2
              className="font-display font-medium text-[#F5F2EB] leading-[1.15] tracking-[0.01em]"
              style={{
                fontSize: 'clamp(1.9rem, 3.4vw, 2.95rem)',
                textWrap: 'balance',
              }}
            >
              {copy.title}
            </h2>
          </EditorialReveal>

          <ArchitecturalHairline tone="dark" isRtl={isRtl} delay={0.1} />

          <div className="grid grid-cols-1 md:grid-cols-3 pt-10 gap-8 md:gap-0">
            {copy.pillars.map((pillar, idx) => (
              <EditorialReveal
                key={pillar.index}
                delay={idx * 0.08}
                className={`space-y-3 ${
                  idx > 0
                    ? 'md:border-s md:border-[rgba(245,242,235,0.12)] md:ps-8'
                    : ''
                } ${idx < copy.pillars.length - 1 ? 'md:pe-8' : ''}`}
              >
                <p className="text-[12.5px] font-semibold text-[#FF4D1C] tabular-nums">
                  {pillar.index}
                </p>
                <h3 className="font-display font-semibold text-[22px] text-[#F5F2EB] tracking-[0.01em]">
                  {pillar.title}
                </h3>
                <p className="text-[14.5px] leading-[1.7] text-[#A8A29E]">
                  {pillar.body}
                </p>
              </EditorialReveal>
            ))}
          </div>
        </div>

        <ArchitecturalHairline tone="dark" isRtl={isRtl} className="absolute bottom-0 inset-x-0" />
      </PaperSheenSurface>
    </section>
  );
}
