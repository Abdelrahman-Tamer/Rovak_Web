import { useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { UI_COPY, type Locale, type ThemeMode } from '../data/content';
import type { AppRoute } from '../utils/rovakLogic';
import { BrandMark } from './BrandMark';
import { EDITORIAL_EASE, EDITORIAL_SPRING } from './EditorialReveal';

interface HeaderProps {
  locale: Locale;
  theme: ThemeMode;
  activeSection: string;
  currentRoute: AppRoute;
  onJumpToSection: (sectionId: string) => void;
  onNavigateRoute: (route: AppRoute) => void;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
  onOpenEarlyAccess: () => void;
}

export function Header({
  locale,
  theme,
  activeSection,
  currentRoute,
  onJumpToSection,
  onNavigateRoute,
  onToggleLocale,
  onToggleTheme,
  onOpenEarlyAccess,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = UI_COPY[locale];
  const isRtl = locale === 'ar';
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 36,
    restDelta: 0.001,
  });

  const navLinks = [
    { id: 'radar', href: '#radar', label: copy.nav.radar },
    { id: 'studio', href: '#studio', label: copy.nav.studio },
    { id: 'voice-pdf', href: '#voice-pdf', label: copy.nav.voicePdf },
    { id: 'privacy', href: '#privacy', label: copy.nav.privacy },
  ];

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === 'privacy' && currentRoute !== '/') {
      onNavigateRoute('/privacy');
      return;
    }
    if (currentRoute !== '/') {
      onNavigateRoute('/');
      window.setTimeout(() => onJumpToSection(id), 80);
      return;
    }
    onJumpToSection(id);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#F5F2EB]/92 dark:bg-[#11100F]/92 backdrop-blur-md border-b border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.12)] transition-colors">
      <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateRoute('/');
          }}
          aria-label={locale === 'ar' ? 'روفاك الرئيسية' : 'Rovak Home'}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2"
        >
          <BrandMark locale={locale} />
        </a>

        {/* Zone 2: Editorial Text Navigation with Smooth Active Indicator */}
        <nav
          aria-label={locale === 'en' ? 'Primary navigation' : 'التنقل الرئيسي'}
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#57534E] dark:text-[#A8A29E]"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#11100F] dark:text-[#F5F2EB]'
                    : 'hover:text-[#11100F] dark:hover:text-[#F5F2EB]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="header-nav-underline"
                    transition={EDITORIAL_SPRING}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#FF4D1C]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Segmented Pill, Theme Segmented Pill & Tactile Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Shared-Element Segmented Language Toggle (EN / عربي) */}
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={copy.header.switchLang}
            className="relative h-9 p-0.5 rounded-md border border-[rgba(17,16,15,0.12)] dark:border-[rgba(245,242,235,0.14)] bg-[#ECE7DC]/75 dark:bg-[#1A1816] inline-flex items-center text-[11.5px] font-semibold hover:border-[#FF4D1C]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="relative px-2 py-1 rounded-[5px]">
              {locale === 'en' && (
                <motion.span
                  layoutId="header-locale-pill"
                  transition={EDITORIAL_SPRING}
                  className="absolute inset-0 rounded-[5px] bg-[#FAF8F4] dark:bg-[#23201D] border border-[rgba(17,16,15,0.08)] dark:border-[rgba(245,242,235,0.10)]"
                  aria-hidden="true"
                />
              )}
              <span
                className={`relative z-10 transition-colors ${
                  locale === 'en' ? 'text-[#FF4D1C]' : 'text-[#8C867E]'
                }`}
              >
                EN
              </span>
            </span>
            <span className="relative px-2 py-1 rounded-[5px]">
              {locale === 'ar' && (
                <motion.span
                  layoutId="header-locale-pill"
                  transition={EDITORIAL_SPRING}
                  className="absolute inset-0 rounded-[5px] bg-[#FAF8F4] dark:bg-[#23201D] border border-[rgba(17,16,15,0.08)] dark:border-[rgba(245,242,235,0.10)]"
                  aria-hidden="true"
                />
              )}
              <span
                className={`relative z-10 transition-colors ${
                  locale === 'ar' ? 'text-[#FF4D1C]' : 'text-[#8C867E]'
                }`}
              >
                عربي
              </span>
            </span>
          </button>

          {/* Shared-Element Segmented Theme Surface Toggle (Warm Ivory / Warm Charcoal) */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'light' ? copy.header.switchThemeLight : copy.header.switchThemeDark
            }
            title={theme === 'light' ? copy.header.switchThemeLight : copy.header.switchThemeDark}
            className="relative h-9 p-0.5 rounded-md border border-[rgba(17,16,15,0.12)] dark:border-[rgba(245,242,235,0.14)] bg-[#ECE7DC]/75 dark:bg-[#1A1816] inline-flex items-center hover:border-[#FF4D1C]/50 transition-colors shrink-0 cursor-pointer"
          >
            <span className="relative h-7 w-7 inline-flex items-center justify-center rounded-[5px]">
              {theme === 'light' && (
                <motion.span
                  layoutId="header-theme-pill"
                  transition={EDITORIAL_SPRING}
                  className="absolute inset-0 rounded-[5px] bg-[#FAF8F4] border border-[rgba(17,16,15,0.08)]"
                  aria-hidden="true"
                />
              )}
              <Sun
                className={`relative z-10 w-3.5 h-3.5 transition-colors ${
                  theme === 'light' ? 'text-[#11100F]' : 'text-[#8C867E]'
                }`}
              />
            </span>
            <span className="relative h-7 w-7 inline-flex items-center justify-center rounded-[5px]">
              {theme === 'dark' && (
                <motion.span
                  layoutId="header-theme-pill"
                  transition={EDITORIAL_SPRING}
                  className="absolute inset-0 rounded-[5px] bg-[#23201D] border border-[rgba(245,242,235,0.10)]"
                  aria-hidden="true"
                />
              )}
              <Moon
                className={`relative z-10 w-3.5 h-3.5 transition-colors ${
                  theme === 'dark' ? 'text-[#F5F2EB]' : 'text-[#8C867E]'
                }`}
              />
            </span>
          </button>

          <motion.button
            type="button"
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            transition={EDITORIAL_SPRING}
            onClick={onOpenEarlyAccess}
            className="hidden sm:inline-flex items-center justify-center h-10 px-4 rounded-md bg-[#161513] dark:bg-[#F5F2EB] text-[#F5F2EB] dark:text-[#11100F] text-[13px] font-semibold hover:bg-[#2A2825] dark:hover:bg-[#ECE7DC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.header.downloadAndroid}
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? copy.header.menuClose : copy.header.menuOpen}
            className="md:hidden h-11 w-11 inline-flex items-center justify-center rounded-md border border-[rgba(17,16,15,0.12)] dark:border-[rgba(245,242,235,0.14)] bg-[#FAF8F4] dark:bg-[#1A1816] text-[#11100F] dark:text-[#F5F2EB] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Razor-Thin 2px Signal Orange Reading Progress Hairline */}
      <motion.div
        aria-hidden="true"
        data-testid="reading-progress-bar"
        style={{
          scaleX: prefersReduced ? scrollYProgress : smoothProgress,
          transformOrigin: isRtl ? 'right center' : 'left center',
        }}
        className="pointer-events-none absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#FF4D1C]"
      />

      {/* Smooth Compact Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="md:hidden border-b border-[rgba(17,16,15,0.10)] dark:border-[rgba(245,242,235,0.12)] bg-[#FAF8F4] dark:bg-[#1A1816] px-4 py-4 space-y-3"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    onJumpToSection(link.id);
                  }}
                  className={`py-2 text-[15px] font-medium border-b border-[rgba(17,16,15,0.06)] dark:border-[rgba(245,242,235,0.06)] ${
                    activeSection === link.id
                      ? 'text-[#FF4D1C]'
                      : 'text-[#11100F] dark:text-[#F5F2EB]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEarlyAccess();
              }}
              className="w-full h-11 rounded-md bg-[#161513] dark:bg-[#F5F2EB] text-[#F5F2EB] dark:text-[#11100F] text-[14px] font-semibold cursor-pointer"
            >
              {copy.header.downloadAndroid}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
